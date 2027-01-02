"""Narração + tempo de cada palavra. uso: python voz.py <pasta com kokoro-v1.0.onnx e voices-v1.0.bin> <pasta do faster-whisper-small>"""
import sys, json, os, re, numpy as np, soundfile as sf, librosa
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel
K, W = sys.argv[1:3]; AQUI = os.path.dirname(os.path.abspath(__file__)); SR = 24000
FALAS = [("Nesse mundo, todo mundo ganha uma chave com oito anos.", .10), ("A chave abre o seu poder.", .18), ("A do meu vizinho abriu o fogo.", .14),
         ("A da minha irmã abriu o vento.", .14), ("A minha abriu o porão da minha casa.", .42), ("Detalhe:", .22), ("a minha casa não tem porão.", 1.5)]
k = Kokoro(f"{K}/kokoro-v1.0.onnx", f"{K}/voices-v1.0.bin"); m = WhisperModel(W, device="cpu", compute_type="int8", cpu_threads=4)
t, partes, falas = .12, [np.zeros(int(.12 * SR), 'float32')], []
for txt, pausa in FALAS:
    a = k.create(txt, voice="pm_alex", speed=1.12, lang="pt-br")[0].astype('float32')
    a = librosa.effects.trim(a, top_db=38, frame_length=1024, hop_length=128)[0]; d = len(a) / SR; pal = txt.split()
    seg, _ = m.transcribe(librosa.resample(a, orig_sr=SR, target_sr=16000), language="pt", beam_size=5, word_timestamps=True, initial_prompt=txt)
    ws = [w for s in seg for w in s.words]
    if len(ws) == len(pal): ini = [w.start for w in ws]
    else:  # proporcional às letras
        print("aviso: tempo estimado em:", txt, [w.word for w in ws]); n = [len(p) + 1 for p in pal]; ini = [d * sum(n[:i]) / sum(n) for i in range(len(n))]
    ini[0] = 0; fim = ini[1:] + [d]
    falas.append({"ini": round(t, 3), "fim": round(t + d, 3), "palavras": [{"p": re.sub(r"[.,:]", "", p).upper(), "a": round(t + i, 3), "b": round(t + f, 3)} for p, i, f in zip(pal, ini, fim)]})
    partes += [a, np.zeros(int(pausa * SR), 'float32')]; t += len(a) / SR + int(pausa * SR) / SR
v = np.concatenate(partes); sf.write(f"{AQUI}/voz.wav", v, SR)
hop = SR // 30; env = [float(np.sqrt(np.mean(v[i * hop:(i + 1) * hop] ** 2))) for i in range(len(v) // hop)]; mx = max(env)
json.dump({"dur": round(len(v) / SR, 3), "falas": falas, "env": [round(e / mx, 2) for e in env]}, open(f"{AQUI}/tempos.json", "w"), ensure_ascii=False)
print(round(len(v) / SR, 2)); [print(f["ini"], f["fim"], " ".join(f'{w["p"]}@{w["a"]}' for w in f["palavras"])) for f in falas]
