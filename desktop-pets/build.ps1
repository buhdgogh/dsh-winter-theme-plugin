param([string]$OutputDirectory = 'desktop-pets/bin')

$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
if (-not [System.IO.Path]::IsPathRooted($OutputDirectory)) {
    $OutputDirectory = Join-Path $repo $OutputDirectory
}
$OutputDirectory = [System.IO.Path]::GetFullPath($OutputDirectory)
$framework = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319'
$compiler = Join-Path $framework 'csc.exe'
if (-not (Test-Path -LiteralPath $compiler)) {
    throw 'The 64-bit .NET Framework 4.x Windows compiler is required.'
}
New-Item -ItemType Directory -Path $OutputDirectory -Force | Out-Null
$exe = Join-Path $OutputDirectory 'WinterDesktopPets.exe'
$references = @('WindowsBase.dll', 'PresentationCore.dll', 'PresentationFramework.dll') | ForEach-Object {
    '/reference:' + (Join-Path $framework "WPF\$_")
}
$icon = Join-Path $PSScriptRoot 'assets\winter-pets.ico'
& $compiler /nologo /target:winexe /optimize+ /codepage:65001 "/out:$exe" "/win32icon:$icon" @references `
    /reference:System.Xaml.dll /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /reference:System.Net.Http.dll `
    (Join-Path $PSScriptRoot 'Program.cs') (Join-Path $PSScriptRoot 'PetdexAtlas.cs') `
    (Join-Path $PSScriptRoot 'PetSoundLibrary.cs') (Join-Path $PSScriptRoot 'PetWinterOutfit.cs') `
    (Join-Path $PSScriptRoot 'PetOutfitMotion.cs')
if ($LASTEXITCODE -ne 0) { throw "Desktop pet compilation failed ($LASTEXITCODE)." }
Write-Output $exe
