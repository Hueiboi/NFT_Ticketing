param(
    [Parameter(Mandatory = $true)]
    [System.Net.IPAddress]$LanIP
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$httpsDir = Join-Path $projectRoot '.local-https'
$caDir = Join-Path $httpsDir 'ca'
$mkcertPath = Join-Path $httpsDir 'mkcert.exe'
$certPath = Join-Path $httpsDir 'localhost.pem'
$keyPath = Join-Path $httpsDir 'localhost-key.pem'

New-Item -ItemType Directory -Path $caDir -Force | Out-Null
if (-not (Test-Path -LiteralPath $mkcertPath)) {
    # Official, version-pinned mkcert binary for Windows x64.
    Invoke-WebRequest -UseBasicParsing `
        -Uri 'https://github.com/FiloSottile/mkcert/releases/download/v1.4.4/mkcert-v1.4.4-windows-amd64.exe' `
        -OutFile $mkcertPath
}

$previousCaRoot = $env:CAROOT
try {
    $env:CAROOT = $caDir
    & $mkcertPath -cert-file $certPath -key-file $keyPath localhost 127.0.0.1 ::1 $LanIP.ToString()
    if ($LASTEXITCODE -ne 0) { throw 'mkcert failed to generate the certificate.' }
} finally {
    if ($null -eq $previousCaRoot) {
        Remove-Item Env:CAROOT -ErrorAction SilentlyContinue
    } else {
        $env:CAROOT = $previousCaRoot
    }
}

# Export only the public CA certificate for installation on the phone.
$rootCertificate = New-Object System.Security.Cryptography.X509Certificates.X509Certificate2(
    (Join-Path $caDir 'rootCA.pem')
)
[System.IO.File]::WriteAllBytes(
    (Join-Path $httpsDir 'rootCA.cer'),
    $rootCertificate.Export([System.Security.Cryptography.X509Certificates.X509ContentType]::Cert)
)
$rootCertificate.Dispose()

$envFile = Join-Path $projectRoot 'frontend/.env.development.local'
$otherSettings = @()
if (Test-Path -LiteralPath $envFile) {
    $otherSettings = @(Get-Content -LiteralPath $envFile | Where-Object {
        $_ -notmatch '^\s*(HTTPS|HOST|PORT|SSL_CRT_FILE|SSL_KEY_FILE|REACT_APP_RPC_URL)\s*='
    })
}
$httpsSettings = @(
    'HTTPS=true',
    'HOST=0.0.0.0',
    'PORT=3000',
    'SSL_CRT_FILE=../.local-https/localhost.pem',
    'SSL_KEY_FILE=../.local-https/localhost-key.pem',
    'REACT_APP_RPC_URL=/rpc'
)
[System.IO.File]::WriteAllText(
    $envFile,
    (($otherSettings + $httpsSettings) -join [Environment]::NewLine) + [Environment]::NewLine,
    (New-Object System.Text.UTF8Encoding($false))
)

Write-Output "HTTPS configured: https://${LanIP}:3000"
Write-Output "MetaMask RPC: https://${LanIP}:3000/rpc (chain ID 31337)"
Write-Output "Install and trust this public CA on your test devices: $httpsDir\rootCA.cer"
Write-Output 'Keep localhost-key.pem and ca/rootCA-key.pem private. Restart npm start after setup.'
