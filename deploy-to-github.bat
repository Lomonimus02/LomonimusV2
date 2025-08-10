@echo off
echo ========================================
echo TechNevaVizit GitHub Deploy Script
echo ========================================
echo.

echo Checking if Git is installed...
git --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Git is not installed!
    echo Please install Git from: https://git-scm.com/download/win
    pause
    exit /b 1
)

echo Git is installed. Proceeding...
echo.

echo Initializing Git repository...
git init

echo Adding remote repository...
git remote add origin https://github.com/Stunnanotcoder/TechNevaVizit.git

echo Creating and switching to LomonimusV1 branch...
git checkout -b LomonimusV1

echo Adding all files...
git add .

echo Creating commit...
git commit -m "feat: React version of TechNevaVizit website - Migrated all pages from HTML to React - Added React Router for SPA navigation - Implemented modern glass morphism design - Added Framer Motion animations - Created responsive design for all devices - Added new pages: Home, About, BecomeMaster, MasterDashboard, FAQ - Optimized performance and SEO - Added modern component architecture"

echo Pushing to GitHub...
git push -u origin LomonimusV1

echo.
echo ========================================
echo Deploy completed successfully!
echo Branch: LomonimusV1
echo Repository: https://github.com/Stunnanotcoder/TechNevaVizit.git
echo ========================================
pause