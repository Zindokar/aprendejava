# Aprende Java: maquina virtual del runner (ejecuta el Java de los alumnos) en Hyper-V.
#
#   powershell -ExecutionPolicy Bypass -File <proyecto>\deploy\windows\crear-vm-runner.ps1
#   ... -CerrarRed    al acabar la instalacion: la VM deja de poder hablar con el host
#   ... -AbrirProxy   para actualizar la VM: vuelve a dejarle usar el proxy de instalacion
#                     (arranca antes el proxy; al acabar, -CerrarRed otra vez)
#   ... -Deshacer     borra la VM, sus discos, el conmutador y las reglas del cortafuegos
#
# PowerShell COMO ADMINISTRADOR. Ver docs/PLAYGROUND-SEGURIDAD.md y docs/DESPLIEGUE-ALEPROFE.md.
#
# Sin parametros:
#  1. Conmutador virtual INTERNO "aj-runner": host 10.10.10.1, VM 10.10.10.2. La VM no tiene
#     puerta de enlace ni NAT: no llega a Internet ni a ninguna otra red.
#  2. Cortafuegos del host: una regla temporal deja a la VM usar el proxy de instalacion
#     (10.10.10.1:3128, deploy\windows\proxy-instalacion.mjs, con lista blanca de destinos).
#  3. Disco del sistema a partir de la imagen oficial de Debian 13 ya descargada y verificada
#     (C:\aprendejava-vm\debian-13-generic-amd64.vhd) y un disco pequeno "CIDATA" con la
#     configuracion inicial de cloud-init (C:\aprendejava-vm\seed: usuario, clave SSH e IP).
#  4. VM de generacion 2 "aj-runner": 2 vCPU, memoria dinamica 512 MB - 2 GB, 10 GB de disco,
#     arranque automatico con el host. La arranca y espera a que responda por SSH.
#
# -CerrarRed quita la regla del proxy y BLOQUEA toda conexion entrante desde la VM al host.
# A partir de ahi el trafico es solo host -> VM (puerto 4100 del runner y SSH).
#
# (Solo ASCII a proposito: PowerShell 5.1 lee los .ps1 sin BOM como ANSI.)

param([switch]$CerrarRed, [switch]$AbrirProxy, [switch]$Deshacer)

$ErrorActionPreference = 'Stop'
$vm      = 'aj-runner'
$switch  = 'aj-runner'
$dir     = 'C:\aprendejava-vm'
$base    = Join-Path $dir 'debian-13-generic-amd64.vhd'
$seedDir = Join-Path $dir 'seed'
$root    = Join-Path $dir 'aj-runner.vhdx'
$seed    = Join-Path $dir 'aj-runner-seed.vhdx'
$hostIp  = '10.10.10.1'
$vmIp    = '10.10.10.2'
$ruleProxy = 'AprendeJava - proxy de instalacion (VM runner)'
$ruleBlock = 'AprendeJava - bloquear VM runner'

$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
    [Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) { throw 'Ejecuta este script en PowerShell como administrador.' }

function Remove-Rule($name) { Get-NetFirewallRule -DisplayName $name -ErrorAction SilentlyContinue | Remove-NetFirewallRule }

# Bloquea toda conexion iniciada desde la VM hacia el host. Con -ExceptoProxy deja solo el
# puerto TCP 3128 (en el cortafuegos de Windows un bloqueo gana siempre a un permiso, asi que
# la excepcion se hace bloqueando el resto de puertos, no con una regla de permitir).
function Block-Vm([switch]$ExceptoProxy) {
    $desc = 'La VM del runner no puede iniciar conexiones hacia el host.'
    if (-not $ExceptoProxy) {
        New-NetFirewallRule -DisplayName $ruleBlock -Direction Inbound -Action Block -Profile Any `
            -RemoteAddress '10.10.10.0/24' -Description $desc | Out-Null
        return
    }
    New-NetFirewallRule -DisplayName $ruleBlock -Direction Inbound -Action Block -Profile Any -Protocol TCP `
        -LocalPort '1-3127', '3129-65535' -RemoteAddress '10.10.10.0/24' -Description $desc | Out-Null
    foreach ($p in 'UDP', 'ICMPv4', 'ICMPv6') {
        New-NetFirewallRule -DisplayName $ruleBlock -Direction Inbound -Action Block -Profile Any -Protocol $p `
            -RemoteAddress '10.10.10.0/24' -Description $desc | Out-Null
    }
}

if ($Deshacer) {
    if (Get-VM -Name $vm -ErrorAction SilentlyContinue) {
        Stop-VM -Name $vm -TurnOff -Force -ErrorAction SilentlyContinue
        Remove-VM -Name $vm -Force
    }
    Remove-Item $root, $seed -Force -ErrorAction SilentlyContinue
    Get-VMSwitch -Name $switch -ErrorAction SilentlyContinue | Remove-VMSwitch -Force
    Remove-Rule $ruleProxy; Remove-Rule $ruleBlock
    Write-Host "VM, discos, conmutador y reglas eliminados. Quedan la imagen base y $seedDir."
    return
}

if ($AbrirProxy) {
    Remove-Rule $ruleProxy; Remove-Rule $ruleBlock
    New-NetFirewallRule -DisplayName $ruleProxy -Direction Inbound -Action Allow -Profile Any -Protocol TCP `
        -LocalAddress $hostIp -LocalPort 3128 -RemoteAddress $vmIp `
        -Description 'TEMPORAL: se quita con crear-vm-runner.ps1 -CerrarRed' | Out-Null
    Block-Vm -ExceptoProxy
    Write-Host 'La VM puede usar el proxy de instalacion (y nada mas del host). Al terminar: -CerrarRed.'
    return
}

if ($CerrarRed) {
    Remove-Rule $ruleProxy; Remove-Rule $ruleBlock
    Block-Vm
    Write-Host 'Red cerrada: el host bloquea toda conexion entrante desde 10.10.10.0/24.'
    $t = Test-NetConnection $vmIp -Port 4100 -WarningAction SilentlyContinue
    Write-Host "Runner (host -> ${vmIp}:4100): $(if ($t.TcpTestSucceeded) { 'responde' } else { 'NO responde' })"
    return
}

# ---------- comprobaciones ----------
if (Get-VM -Name $vm -ErrorAction SilentlyContinue) { throw "La VM '$vm' ya existe. Para rehacerla: -Deshacer y vuelve a lanzar." }
if (-not (Test-Path $base)) { throw "Falta la imagen base: $base" }
foreach ($f in 'meta-data', 'user-data', 'network-config') {
    if (-not (Test-Path (Join-Path $seedDir $f))) { throw "Falta $seedDir\$f" }
}

# ---------- 1. conmutador interno ----------
if (-not (Get-VMSwitch -Name $switch -ErrorAction SilentlyContinue)) {
    New-VMSwitch -Name $switch -SwitchType Internal | Out-Null
}
$alias = "vEthernet ($switch)"
if (-not (Get-NetIPAddress -InterfaceAlias $alias -IPAddress $hostIp -ErrorAction SilentlyContinue)) {
    New-NetIPAddress -InterfaceAlias $alias -IPAddress $hostIp -PrefixLength 24 | Out-Null
}
Write-Host "Conmutador interno '$switch': host $hostIp/24."

# ---------- 2. cortafuegos: solo el proxy de instalacion, de momento ----------
Remove-Rule $ruleProxy; Remove-Rule $ruleBlock
New-NetFirewallRule -DisplayName $ruleProxy -Direction Inbound -Action Allow -Profile Any -Protocol TCP `
    -LocalAddress $hostIp -LocalPort 3128 -RemoteAddress $vmIp `
    -Description 'TEMPORAL: se quita con crear-vm-runner.ps1 -CerrarRed' | Out-Null
Block-Vm -ExceptoProxy
Write-Host 'Cortafuegos: la VM solo puede usar el proxy de instalacion (temporal).'

# ---------- 3. discos ----------
Remove-Item $root, $seed -Force -ErrorAction SilentlyContinue
Convert-VHD -Path $base -DestinationPath $root -VHDType Dynamic
Resize-VHD -Path $root -SizeBytes 10GB
Write-Host "Disco del sistema: $root (10 GB, dinamico)."

New-VHD -Path $seed -SizeBytes 64MB -Dynamic | Out-Null
$disk = Mount-VHD -Path $seed -Passthru | Get-Disk
try {
    Initialize-Disk -Number $disk.Number -PartitionStyle MBR
    $part = New-Partition -DiskNumber $disk.Number -UseMaximumSize -AssignDriveLetter
    Format-Volume -Partition $part -FileSystem FAT -NewFileSystemLabel 'CIDATA' -Confirm:$false | Out-Null
    Copy-Item (Join-Path $seedDir '*') "$($part.DriveLetter):\"
    Write-Host "Disco CIDATA: $((Get-ChildItem "$($part.DriveLetter):\").Name -join ', ')"
} finally {
    Dismount-VHD -Path $seed
}

# ---------- 4. VM ----------
New-VM -Name $vm -Generation 2 -MemoryStartupBytes 1GB -VHDPath $root -SwitchName $switch | Out-Null
Set-VM -Name $vm -ProcessorCount 2 -DynamicMemory -MemoryMinimumBytes 512MB -MemoryMaximumBytes 2GB `
    -AutomaticStartAction Start -AutomaticStartDelay 30 -AutomaticStopAction ShutDown -CheckpointType Disabled `
    -Notes 'Aprende Java: runner (ejecucion aislada del Java de los alumnos)'
Add-VMHardDiskDrive -VMName $vm -Path $seed
# Debian arranca con Secure Boot usando la CA de terceros de Microsoft.
Set-VMFirmware -VMName $vm -EnableSecureBoot On -SecureBootTemplate 'MicrosoftUEFICertificateAuthority' `
    -FirstBootDevice (Get-VMHardDiskDrive -VMName $vm | Where-Object Path -eq $root)
Start-VM -Name $vm
Write-Host "VM '$vm' arrancada. Esperando a SSH en $vmIp (hasta 5 minutos)..."

$ok = $false
foreach ($i in 1..60) {
    Start-Sleep -Seconds 5
    if ((Test-NetConnection $vmIp -Port 22 -WarningAction SilentlyContinue).TcpTestSucceeded) { $ok = $true; break }
}
Get-VM -Name $vm | Format-Table Name, State, Uptime, @{ n = 'MemoriaMB'; e = { $_.MemoryAssigned / 1MB } } -AutoSize
if ($ok) {
    Write-Host "BIEN: la VM responde por SSH en ${vmIp}:22."
} else {
    Write-Warning "La VM no responde por SSH. Abre su consola (vmconnect localhost $vm) y mira en que se ha quedado."
    exit 1
}
