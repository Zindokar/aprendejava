# Aprende Java: deja el servidor web como tarea de arranque con una cuenta sin
# privilegios, y cierra los permisos de la carpeta.
#
#   powershell -ExecutionPolicy Bypass -File <proyecto>\deploy\windows\instalar-servicio.ps1
#   ... -Deshacer     quita la tarea (los permisos no se tocan)
#
# PowerShell COMO ADMINISTRADOR. Idempotente. NO arranca el runner: en este
# servidor no hay aislamiento para ejecutar Java de alumnos (ver
# docs/PLAYGROUND-SEGURIDAD.md).
#
# Que hace:
#  1. Permisos NTFS. La carpeta hereda lectura para NT SERVICE\Apache2.4 (esta
#     dentro del DocumentRoot del lector), asi que un fallo en cualquier PHP de
#     ese Apache podria leer .env y la base de datos. Se corta la herencia:
#       - Apache: solo listar la carpeta y leer .htaccess (lo necesita para
#         entregar las peticiones a Node).
#       - LOCAL SERVICE (la cuenta de Node): lectura del proyecto, escritura
#         solo en data\.
#  2. Tarea programada "AprendeJava - servidor": al arrancar Windows, como
#     NT AUTHORITY\LOCAL SERVICE, `node server/src/index.mjs`; si se cae, se
#     relanza al minuto. La salida va a data\server.log.
#  3. Para la copia lanzada a mano que hubiera en el puerto, arranca la tarea y
#     comprueba https://aleprofe.es/aprendejava/api/me.
#
# (Solo ASCII a proposito: PowerShell 5.1 lee los .ps1 sin BOM como ANSI.)

param([switch]$Deshacer)

$ErrorActionPreference = 'Stop'
$name = 'AprendeJava - servidor'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$node = (Get-Command node.exe).Source
$url  = 'https://aleprofe.es/aprendejava/api/me'
$port = 3000

$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
    [Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) { throw 'Ejecuta este script en PowerShell como administrador.' }

function Stop-EnPuerto {
    Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue |
        Select-Object -ExpandProperty OwningProcess -Unique |
        ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }
}

if ($Deshacer) {
    Stop-ScheduledTask -TaskName $name -ErrorAction SilentlyContinue
    Unregister-ScheduledTask -TaskName $name -Confirm:$false -ErrorAction SilentlyContinue
    Stop-EnPuerto
    Write-Host "Tarea '$name' eliminada. La web queda parada (Apache respondera 503)."
    return
}

# ---------- 1. permisos ----------
# SID en vez de nombres: no dependen del idioma de Windows.
$sys = '*S-1-5-18'; $adm = '*S-1-5-32-544'; $ls = '*S-1-5-19'
$me  = "$env:USERDOMAIN\$env:USERNAME"
$apache = 'NT SERVICE\Apache2.4'
$data = Join-Path $root 'data'
New-Item -ItemType Directory -Force $data | Out-Null

function Invoke-Icacls { & icacls.exe @args | Out-Null; if ($LASTEXITCODE) { throw "icacls $args" } }

# Node resuelve la ruta del proyecto nivel a nivel (lstat de cada carpeta): sin
# permiso sobre las carpetas de encima falla con EPERM antes de arrancar. Solo
# la carpeta en si, sin herencia: no da acceso a lo que contienen.
$dir = Split-Path $root -Parent
while ($dir -and $dir -notmatch '^[A-Za-z]:\\(Users)?$') {
    Invoke-Icacls $dir /grant "${ls}:(RX)"
    $dir = Split-Path $dir -Parent
}

Invoke-Icacls $root /inheritance:r `
    /grant:r "${sys}:(OI)(CI)F" "${adm}:(OI)(CI)F" "${me}:(OI)(CI)F" "${ls}:(OI)(CI)RX" "${apache}:(RX)"
# Lo de dentro vuelve a heredar de la carpeta (quita lo que hubiera explicito).
Get-ChildItem $root -Force | ForEach-Object { Invoke-Icacls $_.FullName /reset /T /C /Q }
Invoke-Icacls (Join-Path $root '.htaccess') /grant "${apache}:(R)"
Invoke-Icacls $data /grant "${ls}:(OI)(CI)M"
Write-Host 'Permisos: Apache solo lee .htaccess; LOCAL SERVICE lee el proyecto y escribe en data\.'

# ---------- 2. tarea ----------
$cmd = "/c `"`"$node`" server\src\index.mjs >> data\server.log 2>&1`""
$action    = New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\cmd.exe" -Argument $cmd -WorkingDirectory $root
$trigger   = New-ScheduledTaskTrigger -AtStartup
$principal = New-ScheduledTaskPrincipal -UserId 'NT AUTHORITY\LOCAL SERVICE' -LogonType ServiceAccount
$settings  = New-ScheduledTaskSettingsSet -StartWhenAvailable -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
                 -ExecutionTimeLimit ([TimeSpan]::Zero) -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1)
Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Principal $principal -Settings $settings `
    -Description 'Aprende Java: node server/src/index.mjs (127.0.0.1:3000, detras de Apache)' -Force | Out-Null
Write-Host "Tarea '$name' registrada (al arrancar, como LOCAL SERVICE)."

# ---------- 3. arrancar y comprobar ----------
Stop-ScheduledTask -TaskName $name -ErrorAction SilentlyContinue
Stop-EnPuerto
Start-Sleep -Seconds 1
Start-ScheduledTask -TaskName $name

$ok = $false
foreach ($i in 1..15) {
    Start-Sleep -Seconds 2
    try {
        $r = Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 10
        if ($r.StatusCode -eq 200 -and $r.Content -match '"githubEnabled"') { $ok = $true; break }
    } catch { }
}
$owner = Get-NetTCPConnection -State Listen -LocalPort $port -ErrorAction SilentlyContinue |
    Select-Object -First 1 -ExpandProperty OwningProcess
if ($ok -and $owner) {
    $who = (Get-CimInstance Win32_Process -Filter "ProcessId=$owner" | Invoke-CimMethod -MethodName GetOwner).User
    Write-Host "BIEN: $url responde 200. Node (pid $owner) corre como '$who'."
} else {
    Write-Warning "La web NO responde. Mira $data\server.log y el Programador de tareas ('$name')."
    Get-Content (Join-Path $data 'server.log') -Tail 15 -ErrorAction SilentlyContinue
    exit 1
}
