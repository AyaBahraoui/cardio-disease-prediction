@echo off
echo ========================================
echo   Demarrage du Backend Flask
echo ========================================
echo.
cd /d "%~dp0"
echo Repertoire actuel: %CD%
echo.
echo Verification du modele...
if exist "xgb_model_threshold_0.35.pkl" (
    echo Modele trouve: xgb_model_threshold_0.35.pkl
) else (
    echo ATTENTION: Modele non trouve!
    echo Assurez-vous que le fichier xgb_model_threshold_0.35.pkl existe dans ce dossier.
    pause
    exit /b 1
)
echo.
echo Demarrage du serveur Flask sur http://localhost:5000
echo.
python app.py
pause



