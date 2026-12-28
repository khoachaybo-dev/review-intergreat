@echo off
cd /d "%~dp0"
echo Starting REVIEW INTERGREAT at http://127.0.0.1:8791 ...
start "" http://127.0.0.1:8791
python server.py
pause
