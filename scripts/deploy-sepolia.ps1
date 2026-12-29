$ErrorActionPreference = 'Stop'
$previousRpc = $env:SEPOLIA_RPC_URL
$previousKey = $env:SEPOLIA_PRIVATE_KEY
$keyPointer = [IntPtr]::Zero
$secureKey = $null
Push-Location (Join-Path $PSScriptRoot '..')
try {
    $env:SEPOLIA_RPC_URL = (Read-Host 'Nhap HTTPS RPC URL cua Sepolia').Trim()
    $rpcUri = $null
    if (-not [Uri]::TryCreate($env:SEPOLIA_RPC_URL, [UriKind]::Absolute, [ref]$rpcUri) -or $rpcUri.Scheme -ne 'https') {
        throw 'RPC URL phai la dia chi HTTPS day du.'
    }
    $secureKey = Read-Host 'Nhap private key cua VI TEST (an ky tu, khong nhap seed phrase)' -AsSecureString
    $keyPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secureKey)
    $env:SEPOLIA_PRIVATE_KEY = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($keyPointer).Trim()
    if ($env:SEPOLIA_PRIVATE_KEY -notmatch '^(0x)?[a-fA-F0-9]{64}$') {
        throw 'Private key phai gom 64 ky tu hex, co the co tien to 0x.'
    }
    if (-not $env:SEPOLIA_PRIVATE_KEY.StartsWith('0x')) {
        $env:SEPOLIA_PRIVATE_KEY = '0x' + $env:SEPOLIA_PRIVATE_KEY
    }
    & npm.cmd run deploy:sepolia
    if ($LASTEXITCODE -ne 0) { throw 'Deploy khong thanh cong. Xem loi phia tren.' }
}
finally {
    if ($keyPointer -ne [IntPtr]::Zero) {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($keyPointer)
    }
    if ($null -ne $secureKey) { $secureKey.Dispose() }
    $env:SEPOLIA_RPC_URL = $previousRpc
    $env:SEPOLIA_PRIVATE_KEY = $previousKey
    Pop-Location
}
