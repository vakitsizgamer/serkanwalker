#!/usr/bin/env bash
# Çizgi Atölye motoru için gerekenleri kurar (Linux / macOS)
set -e
if command -v apt-get >/dev/null; then sudo apt-get update && sudo apt-get install -y ffmpeg python3-pip unzip curl fonts-dejavu; fi
if command -v brew >/dev/null; then brew install ffmpeg python || true; fi
python3 -m pip install --upgrade playwright faster_whisper numpy scipy pillow --break-system-packages 2>/dev/null || python3 -m pip install --upgrade playwright faster_whisper numpy scipy pillow
python3 -m playwright install --with-deps chromium || python3 -m playwright install chromium
# Rhubarb Lip Sync
mkdir -p "$HOME/.rhubarb" && cd "$HOME/.rhubarb"
if [ "$(uname)" = "Darwin" ]; then F=Rhubarb-Lip-Sync-1.13.0-macOS; else F=Rhubarb-Lip-Sync-1.13.0-Linux; fi
[ -d "$F" ] || { curl -L -o r.zip "https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v1.13.0/$F.zip" && unzip -q r.zip && rm r.zip; }
echo "Rhubarb: $HOME/.rhubarb/$F/rhubarb  (lipsync.py içindeki yolu buna göre ayarla)"
# Poppins Bold (kapak yazısı)
mkdir -p "$HOME/.fonts" && curl -L -o "$HOME/.fonts/Poppins-Bold.ttf" https://github.com/google/fonts/raw/main/ofl/poppins/Poppins-Bold.ttf || true
echo "Kurulum tamam."
