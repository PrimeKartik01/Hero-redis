# Find Free Ports in Windows

## PowerShell Script

```powershell
$start = 49152
$end = 65535

$used = Get-NetTCPConnection -State Listen |
    Select-Object -ExpandProperty LocalPort -Unique

$freePorts = $start..$end | Where-Object {
    $_ -notin $used
}

Write-Host "Total free ports: $($freePorts.Count)"

$freePorts