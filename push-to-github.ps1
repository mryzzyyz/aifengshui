# PowerShell script to push current project to GitHub
# Make sure Git is installed and you're authenticated with GitHub

Write-Host "Setting up Git repository..." -ForegroundColor Green

# Initialize git repository if not already initialized
if (-not (Test-Path .git)) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
}

# Add the remote repository (this will overwrite if it already exists)
Write-Host "Setting up remote repository..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin https://github.com/mryzzyyz/aifengshui.git

# Add all files
Write-Host "Adding all files..." -ForegroundColor Yellow
git add .

# Commit all changes
Write-Host "Committing changes..." -ForegroundColor Yellow
git commit -m "Initial commit: AI Fengshui Assistant with DeepSeek API integration"

# Force push to main branch (this will overwrite everything on main)
Write-Host "Pushing to GitHub (this will overwrite main branch)..." -ForegroundColor Yellow
Write-Host "WARNING: This will delete everything currently on the main branch!" -ForegroundColor Red
git branch -M main
git push -f origin main

Write-Host "Done! Your project has been pushed to https://github.com/mryzzyyz/aifengshui" -ForegroundColor Green

