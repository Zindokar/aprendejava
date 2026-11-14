# Aprende Java: copia de seguridad semanal de la base de datos, los lunes a las 00:00.
#
#   powershell -ExecutionPolicy Bypass -File <proyecto>\deploy\windows\programar-copia.ps1
#   ... -Deshacer     quita la tarea (las copias no se borran)
#
# PowerShell COMO ADMINISTRADOR. Idempotente: si la tarea ya existe, la reemplaza.
#
# Ejecuta `node scripts\copia-seguridad.mjs C:\aprendejava-copias 12` como SYSTEM: copia
# coherente de data\aprendejava.db (usuarios, sesiones y progreso), comprobacion de
# integridad y se conservan las 12 ultimas (unos tres meses). La carpeta de copias solo es
# accesible para administradores y SYSTEM: la cuenta de la web no puede leerlas ni borrarlas.
#
# Es una copia en el MISMO disco: protege de errores y borrados, no de perder el servidor.
# De vez en cuando, copia C:\aprendejava-copias a otro sitio.
#
# (Solo ASCII a proposito: PowerShell 5.1 lee los .ps1 sin BOM como ANSI.)

param([switch]$Deshacer)

$ErrorActionPreference = 'Stop'
$name = 'AprendeJava - copia de seguridad'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$node = (Get-Command node.exe).Source
$dest = 'C:\aprendejava-copias'
$log  = Join-Path $dest 'copias.log'

$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
    [Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) { throw 'Ejecuta este script en PowerShell como administrador.' }

if ($Deshacer) {
    Unregister-ScheduledTask -TaskName $name -Confirm:$false -ErrorAction SilentlyContinue
    Write-Host "Tarea '$name' eliminada. Las copias siguen en $dest."
    return
}

New-Item -ItemType Directory -Force $dest | Out-Null
& icacls.exe $dest /inheritance:r /grant:r '*S-1-5-18:(OI)(CI)F' '*S-1-5-32-544:(OI)(CI)F' | Out-Null
if ($LASTEXITCODE) { throw "icacls $dest" }

$cmd = "/c `"`"$node`" scripts\copia-seguridad.mjs `"$dest`" 12 >> `"$log`" 2>&1`""
$action    = New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\cmd.exe" -Argument $cmd -WorkingDirectory $root
$trigger   = New-ScheduledTaskTrigger -Weekly -DaysOfWeek Monday -At '00:00'
$principal = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -LogonType ServiceAccount -RunLevel Highest
# Si el servidor estaba apagado el lunes a las 00:00, se hace en cuanto arranque.
$settings  = New-ScheduledTaskSettingsSet -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 10)
Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Principal $principal -Settings $settings `
    -Description 'Aprende Java: node scripts/copia-seguridad.mjs (12 copias)' -Force | Out-Null
Write-Host "Tarea '$name' programada: lunes a las 00:00."

# Primera ejecucion ahora, para comprobar que funciona como SYSTEM.
Start-ScheduledTask -TaskName $name
$deadline = (Get-Date).AddSeconds(60)
do { Start-Sleep -Seconds 2 } while ((Get-ScheduledTask -TaskName $name).State -eq 'Running' -and (Get-Date) -lt $deadline)
$info = Get-ScheduledTaskInfo -TaskName $name
Write-Host "Ultima ejecucion: $($info.LastRunTime) - resultado $($info.LastTaskResult) (0 = bien)"
Get-Content $log -Tail 2 -ErrorAction SilentlyContinue
Get-ChildItem $dest -Filter 'aprendejava-*.db' | Sort-Object Name | Select-Object -Last 3 |
    ForEach-Object { Write-Host "  $($_.Name)  $($_.Length) bytes" }
Write-Host "Proxima: $((Get-ScheduledTaskInfo -TaskName $name).NextRunTime)"
if ($info.LastTaskResult -ne 0) { exit 1 }
