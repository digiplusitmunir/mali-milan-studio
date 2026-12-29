# Mali Milan studio: one-time setup on a Windows PC.
# Run from the mali-milan-studio folder in PowerShell:   powershell -ExecutionPolicy Bypass -File setup\install.ps1
# Add -SkipPrograms if Node, Chrome, FFmpeg, Python and Git are already installed.
# -Repo owner/name installs the plugin from GitHub instead of from this folder.
param([switch]$SkipPrograms, [switch]$SkipWhisper, [string]$Repo)
$ErrorActionPreference = 'Stop'
$Studio = (Resolve-Path "$PSScriptRoot\..").Path
Write-Host "Studio folder: $Studio"

if (-not $SkipPrograms) {
  Write-Host "`n== Programs (winget)"
  foreach ($id in 'OpenJS.NodeJS.LTS', 'Google.Chrome', 'Gyan.FFmpeg', 'Python.Python.3.12', 'Git.Git', 'astral-sh.uv') {
    winget install --id $id -e --accept-source-agreements --accept-package-agreements
  }
  Write-Host "If any program was just installed, close this window, open a new PowerShell and run the script again with -SkipPrograms."
}

Write-Host "`n== Checking programs"
foreach ($c in 'node', 'ffmpeg', 'ffprobe', 'py', 'git', 'uvx') {
  if (-not (Get-Command $c -ErrorAction SilentlyContinue)) { throw "$c not found on PATH. Open a new terminal (or install it) and run again." }
}
if (-not (Get-Command claude -ErrorAction SilentlyContinue)) { npm install -g @anthropic-ai/claude-code }

Write-Host "`n== Python packages"
py -m pip install --upgrade numpy scipy pillow opencv-python fonttools uv

if (-not $SkipWhisper) {
  Write-Host "`n== Whisper (word timings), in its own venv"
  $venv = "$env:USERPROFILE\.claude\tools\whisper-venv"
  if (-not (Test-Path "$venv\Scripts\python.exe")) { py -m venv $venv }
  & "$venv\Scripts\python.exe" -m pip install --upgrade openai-whisper
}

Write-Host "`n== Claude Code plugins"
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
if ($Repo) { claude plugin marketplace add $Repo } else { claude plugin marketplace add "$Studio" }
claude plugin install mali-milan-creator@mali-milan-studio

Write-Host "`nDone. Next:"
Write-Host "  1. Open Claude Code in $Studio"
Write-Host "  2. Type /plugin, pick mali-milan-creator, and enter your own ElevenLabs API key, a voice output folder"
Write-Host "     and a YouTube downloads folder (skip the key if you won't make voiceovers)."
Write-Host "  3. Run /mali-milan-creator:setup-check"
