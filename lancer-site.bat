@echo off
chcp 65001 >nul
cd /d "%~dp0"

title EURL CAB.EX Certification - Serveur Local

echo ==================================================
echo   EURL CAB.EX Certification - Lancement Localhost
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERREUR] Node.js n'est pas installe ou introuvable dans le PATH.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Installation des dependances npm...
  call npm install
  if errorlevel 1 (
    echo [ERREUR] Echec de npm install.
    pause
    exit /b 1
  )
)

echo Demarrage du serveur Vite sur http://localhost:5173 ...
echo (Appuyez sur Ctrl+C pour arreter le serveur)
echo.
call npm run dev -- --open

if errorlevel 1 (
  echo.
  echo [ERREUR] Le serveur s'est arrete de maniere inattendue.
  pause
)
