#!/usr/bin/env python3
"""Rhubarb ile ağız senkronu -> data.json içine VIS ekler.
Kullanım: python3 lipsync.py data.json P=pofi.wav T=pitir.wav
Her karakterin kendi temiz ses dosyası verilir (karışık değil). Sonuç: DATA.VIS = {P:[...], T:[...]} (30 fps, her karede 'A'..'H' veya 'X').
Rhubarb yoksa GitHub release'ten indirir (github.com erişimi yeterli)."""
import json, os, subprocess, sys, glob, zipfile, urllib.request, tempfile
FPS = 30
RB_URL = 'https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v1.13.0/Rhubarb-Lip-Sync-1.13.0-Linux.zip'
HOME = os.path.expanduser('~/.rhubarb')

def rhubarb():
    hits = glob.glob(HOME + '/**/rhubarb', recursive=True)
    if hits:
        return hits[0]
    os.makedirs(HOME, exist_ok=True)
    z = HOME + '/rb.zip'
    try:
        urllib.request.urlretrieve(RB_URL, z)
    except Exception:
        subprocess.run(['curl', '-sSL', '-o', z, RB_URL], check=True)
    zipfile.ZipFile(z).extractall(HOME)
    exe = glob.glob(HOME + '/**/rhubarb', recursive=True)[0]
    os.chmod(exe, 0o755)
    return exe

def cues(wav):
    tmp = tempfile.mktemp(suffix='.wav')
    # Rhubarb 16-bit PCM mono ister
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', wav, '-ac', '1', '-ar', '16000', '-sample_fmt', 's16', tmp], check=True)
    # Türkçe için 'phonetic' tanıyıcı (dil bağımsız)
    out = subprocess.run([rhubarb(), '-q', '-f', 'json', '-r', 'phonetic', '--extendedShapes', 'GHX', tmp], capture_output=True, text=True, check=True).stdout
    os.remove(tmp)
    return json.loads(out)['mouthCues']

def frames(cs, n):
    v = ['X'] * n
    for c in cs:
        for f in range(int(c['start'] * FPS), min(n, int(round(c['end'] * FPS)))):
            v[f] = c['value']
    return v

if __name__ == '__main__':
    dp = sys.argv[1]
    d = json.load(open(dp))
    n = int(d['D'] * FPS) + 2
    d.setdefault('VIS', {})
    for a in sys.argv[2:]:
        k, w = a.split('=', 1)
        d['VIS'][k] = frames(cues(w), n)
        print(k, 'ok', sum(x != 'X' for x in d['VIS'][k]), 'konuşan kare')
    json.dump(d, open(dp, 'w'))
