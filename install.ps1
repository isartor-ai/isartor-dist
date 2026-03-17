$ErrorActionPreference = "Stop"

$Repo = if ($env:ISARTOR_REPO) { $env:ISARTOR_REPO } else { "isartor-ai/isartor-dist" }
$BinName = "isartor.exe"
$Target = "x86_64-pc-windows-msvc"
$InstallDir = if ($env:ISARTOR_INSTALL_DIR) { $env:ISARTOR_INSTALL_DIR } else { "$env:USERPROFILE\.local\bin" }

Write-Host "Installing $BinName from $Repo..."

$LatestReleaseUrl = "https://api.github.com/repos/$Repo/releases/latest"
$ReleaseData = Invoke-RestMethod -Uri $LatestReleaseUrl -Headers @{"Accept"="application/vnd.github+json";"User-Agent"="isartor-installer"}

$Tag = $ReleaseData.tag_name
if (-Not $Tag) { throw "Could not determine the latest release tag." }

$Archive = "isartor-${Tag}-${Target}.zip"
$DownloadUrl = "https://github.com/$Repo/releases/download/$Tag/$Archive"

$TmpDir = Join-Path $env:TEMP "isartor-install-$([System.IO.Path]::GetRandomFileName())"
New-Item -ItemType Directory -Force -Path $TmpDir | Out-Null
$ArchivePath = Join-Path $TmpDir $Archive

Write-Host "Downloading $DownloadUrl ..."
Invoke-WebRequest -Uri $DownloadUrl -OutFile $ArchivePath

Write-Host "Extracting..."
Expand-Archive -Path $ArchivePath -DestinationPath $TmpDir -Force

if (-Not (Test-Path $InstallDir)) { New-Item -ItemType Directory -Force -Path $InstallDir | Out-Null }

$ExtractedBin = Get-ChildItem -Path $TmpDir -Recurse -Filter $BinName -File | Select-Object -First 1
if (-not $ExtractedBin) { throw "Could not find $BinName in the extracted archive." }

$DestPath = Join-Path $InstallDir $BinName
Copy-Item -Path $ExtractedBin.FullName -Destination $DestPath -Force

Remove-Item -Recurse -Force $TmpDir

Write-Host "$BinName $Tag installed to $InstallDir"
