# Aprende Java: trae los cambios de GitHub al servidor y reinicia el servicio.
#
#   powershell -ExecutionPolicy Bypass -File <proyecto>\deploy\windows\actualizar.ps1
#   ... -SoloComprobar   solo dice que commits llegarian y si el temario cargaria; no toca nada
#
# PowerShell COMO ADMINISTRADOR (para reiniciar la tarea). Que hace:
#  1. Se niega si hay cambios sin confirmar en esta copia (los pisaria el pull).
#  2. git pull --ff-only (nunca mezcla: si el servidor tiene commits propios, se para).
#  3. Comprueba que el temario carga como lo cargaria el servidor (editor\lib\validar.mjs).
#     Si no carga, vuelve al commit anterior y NO reinicia: la web sigue como estaba.
#  4. Si han cambiado las dependencias: npm install. Si ha cambiado web\: npm run build.
#  5. Reinicia la tarea "AprendeJava - servidor" y comprueba la web.
# El codigo del runner (runner\) va en la VM y se actualiza aparte (docs\DESPLIEGUE-ALEPROFE.md).
#
# (Solo ASCII a proposito: PowerShell 5.1 lee los .ps1 sin BOM como ANSI.)

param([switch]$SoloComprobar)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$name = 'AprendeJava - servidor'
$url  = 'https://aleprofe.es/aprendejava/api/me'
Set-Location $root

# git escribe avisos en stderr: con 'Stop', PowerShell 5.1 los tomaria por errores.
function Invoke-Git {
    $prev = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
    $out = & git.exe @args 2>&1 | ForEach-Object { "$_" }
    $code = $LASTEXITCODE; $ErrorActionPreference = $prev
    if ($code) { throw "git $args`n$($out -join "`n")" }
    $out
}
function Validar {
    $r = & node editor\lib\validar.mjs | Out-String
    try { return ($r | ConvertFrom-Json) } catch { return [pscustomobject]@{ ok = $false; error = $r } }
}

if (-not $SoloComprobar) {
    $admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
        [Security.Principal.WindowsBuiltInRole]::Administrator)
    if (-not $admin) { throw 'Ejecuta este script en PowerShell como administrador (o usa -SoloComprobar).' }
}

# ---------- 1. copia limpia ----------
$dirty = Invoke-Git status --porcelain --untracked-files=no
if ($dirty) {
    Write-Host 'Hay cambios sin confirmar en el servidor; el pull los pisaria:' -ForegroundColor Red
    $dirty | ForEach-Object { Write-Host "  $_" }
    throw 'Confirmalos o descartalos antes (git status).'
}

# ---------- 2. que llega ----------
Invoke-Git fetch --quiet origin | Out-Null
$branch = (Invoke-Git rev-parse --abbrev-ref HEAD).Trim()
$old = (Invoke-Git rev-parse HEAD).Trim()
$new = (Invoke-Git rev-parse "origin/$branch").Trim()
if ($old -eq $new) { Write-Host 'Ya esta al dia: no hay commits nuevos.'; return }
$ahead = (Invoke-Git rev-list --count "origin/$branch..HEAD").Trim()
if ($ahead -ne '0') { throw "El servidor tiene $ahead commits que no estan en GitHub: no se puede avanzar sin mezclar. Revisalo a mano." }
Write-Host "Commits nuevos:"
Invoke-Git log --oneline "$old..$new" | ForEach-Object { Write-Host "  $_" }
$changed = Invoke-Git diff --name-only $old $new
$deps   = [bool]($changed | Where-Object { $_ -match '(^|/)package(-lock)?\.json$' })
$web    = [bool]($changed | Where-Object { $_ -like 'web/*' })
$runner = [bool]($changed | Where-Object { $_ -like 'runner/*' })
Write-Host ("Cambian: {0} ficheros (contenido: {1}, web: {2}, dependencias: {3}, runner: {4})" -f `
    @($changed).Count, @($changed | Where-Object { $_ -like 'content/*' }).Count, $web, $deps, $runner)

if ($SoloComprobar) {
    # Se prueba el temario nuevo en una carpeta aparte, sin tocar esta copia.
    $tmp = Join-Path $env:TEMP ("aj-comprobar-" + [guid]::NewGuid().ToString('N').Substring(0, 8))
    try {
        Invoke-Git worktree add --detach --quiet $tmp $new | Out-Null
        Push-Location $tmp
        $v = Validar
        Pop-Location
    } finally {
        Invoke-Git worktree remove --force $tmp 2>$null | Out-Null
    }
    if ($v.ok) { Write-Host "BIEN: el temario nuevo carga ($($v.stats.lecciones) lecciones, $($v.stats.ejercicios) ejercicios)." -ForegroundColor Green }
    else { Write-Host "MAL: el temario nuevo NO cargaria: $($v.error)" -ForegroundColor Red }
    return
}

# ---------- 3. pull y comprobacion ----------
Invoke-Git merge --ff-only --quiet "origin/$branch" | Out-Null
$v = Validar
if (-not $v.ok) {
    Invoke-Git reset --hard --quiet $old | Out-Null
    throw "El temario nuevo no carga: $($v.error)`nSe ha vuelto al commit anterior ($($old.Substring(0,7))); la web sigue como estaba."
}
Write-Host "Temario: $($v.stats.lecciones) lecciones, $($v.stats.ejercicios) ejercicios, $($v.stats.examenes) examenes."

# ---------- 4. dependencias y web ----------
if ($deps) { Write-Host 'npm install...'; & npm install --no-audit --no-fund; if ($LASTEXITCODE) { throw 'npm install ha fallado.' } }
if ($web -or $deps) { Write-Host 'npm run build...'; & npm run build; if ($LASTEXITCODE) { throw 'npm run build ha fallado: la web compilada no ha cambiado.' } }

# ---------- 5. reinicio ----------
Stop-ScheduledTask -TaskName $name
Start-Sleep 2
Get-NetTCPConnection -State Listen -LocalPort 3000 -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object { Stop-Process -Id $_ -Force }
Start-Sleep 1
Start-ScheduledTask -TaskName $name
$ok = $false
foreach ($i in 1..15) {
    Start-Sleep 2
    try { if ((Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 10).StatusCode -eq 200) { $ok = $true; break } } catch { }
}
if ($ok) { Write-Host "BIEN: actualizado a $($new.Substring(0,7)) y la web responde." -ForegroundColor Green }
else { Write-Warning 'La web NO responde. Mira data\server.log.'; Get-Content (Join-Path $root 'data\server.log') -Tail 20 }
if ($runner) { Write-Warning 'Ha cambiado runner\: el de la VM se actualiza aparte (docs\DESPLIEGUE-ALEPROFE.md, "Actualizar el codigo del runner").' }
