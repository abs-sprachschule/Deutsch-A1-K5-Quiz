# Erzeugt die Hör-Audios (MP3) mit Piper: Thorsten (Mann), Kerstin (Frau, CC0).
# Voraussetzungen: Python, "pip install piper-tts", ffmpeg. Start: python audio_erzeugen.py
import json,re,subprocess,sys,wave,pathlib,tempfile
T=json.loads(re.sub(r'^window\.HOER=|;\s*$','',open('hoertexte.js',encoding='utf-8').read().strip()))
M,F='de_DE-thorsten-medium','de_DE-kerstin-low'
FEM={'Annika','Sprecherin'}   # weibliche Sprecher (Namen hier ergänzen)
SHIFT=0.88   # zweiter Mann: Tonlage tiefer (1.12 = höher)
TEMPO=1.1    # >1 = langsamer (A1)
GAP=0.6; SR=22050
def run(*a): subprocess.run(a,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
for v in (M,F):
    if not pathlib.Path(v+'.onnx').exists(): subprocess.run([sys.executable,'-m','piper.download_voices',v],check=True)
out=pathlib.Path('audio'); out.mkdir(exist_ok=True); tmp=pathlib.Path(tempfile.mkdtemp())
for hid,t in T.items():
    men=[]; parts=[]
    for n,(who,text) in enumerate(t['z']):
        fem=who in FEM
        if not fem and who not in men: men.append(who)
        txt=tmp/'t.txt'; txt.write_text(text,encoding='utf-8'); raw=tmp/f'r{n}.wav'; seg=tmp/f's{n}.wav'
        run(sys.executable,'-m','piper','-m',F if fem else M,'-i',str(txt),'-f',str(raw),'--length-scale',str(TEMPO))
        with wave.open(str(raw)) as r: sr=r.getframerate()
        af=f'asetrate={int(sr*SHIFT)},aresample={SR},atempo={1/SHIFT:.4f}' if (not fem and men.index(who)==1) else 'anull'
        run('ffmpeg','-y','-i',str(raw),'-af',af,'-ar',str(SR),'-ac','1',str(seg)); parts.append(seg)
    full=tmp/'full.wav'
    with wave.open(str(full),'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        for p in parts:
            with wave.open(str(p)) as r: w.writeframes(r.readframes(r.getnframes()))
            w.writeframes(b'\x00\x00'*int(SR*GAP))
    run('ffmpeg','-y','-i',str(full),'-b:a','64k',str(out/f'{hid}.mp3')); print('fertig:',hid)
