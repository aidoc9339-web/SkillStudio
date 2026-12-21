@echo off
setlocal
set "SKILLFLARE_CLI=%~dp0cli.js"
set "SKILLFLARE_INPUT=%~1"
powershell.exe -NoProfile -STA -Command "$file=$env:SKILLFLARE_INPUT; if (-not $file) { Add-Type -AssemblyName System.Windows.Forms; $d=New-Object System.Windows.Forms.OpenFileDialog; $d.Filter='SkillFlare 3D (*.json)|*.json'; if ($d.ShowDialog() -ne 'OK') { exit 0 }; $file=$d.FileName }; $dest=$file+'-render-'+(Get-Date -Format yyyyMMdd-HHmmss); node $env:SKILLFLARE_CLI film $file $dest --blend; exit $LASTEXITCODE"
if errorlevel 1 echo Render failed. Check the messages above.
pause
