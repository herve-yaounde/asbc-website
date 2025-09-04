@echo off
REM === Configuration ===
set GITHUB_USER=herve-yaounde
set REPO_NAME=asbc-website

REM === Initialisation Git ===
echo Initialisation du dépôt Git...
git init
git add .
git commit -m "Initial commit - ASBC site multilingue"
git branch -M main
git remote add origin https://github.com/%GITHUB_USER%/%REPO_NAME%.git
git push -u origin main

echo.
echo ===================================================
echo Déploiement terminé !
echo Activez GitHub Pages :
echo 1. Allez dans Settings > Pages de votre dépôt
echo 2. Choisissez la branche : main
echo 3. Répertoire : /
echo ===================================================
pause
