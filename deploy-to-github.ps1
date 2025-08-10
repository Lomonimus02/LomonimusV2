# TechNevaVizit GitHub Deploy Script
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "TechNevaVizit GitHub Deploy Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
try {
    $gitVersion = git --version
    Write-Host "Git is installed: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Git is not installed!" -ForegroundColor Red
    Write-Host "Please install Git from: https://git-scm.com/download/win" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Set location to project directory
Set-Location "c:\Programs\TechNevaVizit-main"

Write-Host "Initializing Git repository..." -ForegroundColor Yellow
git init

Write-Host "Adding remote repository..." -ForegroundColor Yellow
git remote add origin https://github.com/Stunnanotcoder/TechNevaVizit.git

Write-Host "Creating and switching to LomonimusV1 branch..." -ForegroundColor Yellow
git checkout -b LomonimusV1

Write-Host "Adding all files..." -ForegroundColor Yellow
git add .

Write-Host "Creating commit..." -ForegroundColor Yellow
$commitMessage = @"
feat: React version of TechNevaVizit website

- Migrated all pages from HTML to React
- Added React Router for SPA navigation
- Implemented modern glass morphism design
- Added Framer Motion animations
- Created responsive design for all devices
- Added new pages: Home, About, BecomeMaster, MasterDashboard, FAQ
- Optimized performance and SEO
- Added modern component architecture
"@

git commit -m $commitMessage

Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin LomonimusV1

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "Deploy completed successfully!" -ForegroundColor Green
Write-Host "Branch: LomonimusV1" -ForegroundColor Green
Write-Host "Repository: https://github.com/Stunnanotcoder/TechNevaVizit.git" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

Read-Host "Press Enter to exit"