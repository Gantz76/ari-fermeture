@echo off
echo Lancement du serveur local pour Ari Fermeture...
echo Le site sera disponible a l'adresse : http://localhost:8080
echo.
echo Gardez cette fenetre ouverte pour que le site continue de fonctionner.
echo.
cd /d "d:\1. AI\Antigravity\fenetre-normandie"
start http://localhost:8080
python -m http.server 8080
pause
