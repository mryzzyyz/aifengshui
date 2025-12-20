# Git Setup Instructions

## Prerequisites

1. **Install Git** (if not already installed):
   - Download from: https://git-scm.com/download/win
   - Or install via winget: `winget install Git.Git`

2. **Verify Git installation**:
   ```powershell
   git --version
   ```

3. **Configure Git** (if first time):
   ```powershell
   git config --global user.name "Your Name"
   git config --global user.email "your.email@example.com"
   ```

## Option 1: Run the PowerShell Script (Easiest)

1. Open PowerShell in the project directory
2. Run:
   ```powershell
   .\push-to-github.ps1
   ```

## Option 2: Manual Commands

Run these commands one by one in PowerShell or Git Bash:

```powershell
# Navigate to project directory
cd "C:\Users\yz-legion\Downloads\AIFengshuiAssistant\AIFengshuiAssistant"

# Initialize git (if not already initialized)
git init

# Add remote repository
git remote remove origin 2>$null
git remote add origin https://github.com/mryzzyyz/aifengshui.git

# Add all files
git add .

# Commit
git commit -m "Initial commit: AI Fengshui Assistant with DeepSeek API integration"

# Force push to main (this will overwrite everything on main branch)
git branch -M main
git push -f origin main
```

## Important Notes

- ⚠️ **WARNING**: The `git push -f` command will **delete everything** currently on the main branch of your repository
- Make sure you have write access to the repository
- If you need authentication, GitHub may prompt you for credentials or use a Personal Access Token

## Troubleshooting

### If you get authentication errors:
1. Use a Personal Access Token instead of password:
   - Go to GitHub Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Generate a new token with `repo` permissions
   - Use the token as your password when prompted

### If you get "repository not found":
- Make sure the repository exists at https://github.com/mryzzyyz/aifengshui
- Make sure you have write access to the repository

### If you want to keep some files from the old repository:
- Don't use `-f` flag, instead merge or resolve conflicts manually

