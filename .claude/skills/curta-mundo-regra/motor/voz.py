#!/usr/bin/env python3
"""Gera voz.wav e tempos.json (tempo de cada palavra) a partir do roteiro.
Uso: voz.py ROTEIRO.md PASTA_SAIDA --modelo pt_BR-faber-medium.onnx [--ate N] [--ritmo 0.92]

--ate N usa só as N primeiras linhas. O tempo por palavra é estimado pelo número de letras dentro de
cada frase (o começo e o fim da frase são exatos). Isso basta para legenda e animação.
"""
import argparse, json, os, re, wave
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig
from checar_roteiro import narracao, frases

a = argparse.ArgumentParser()
a.add_argument("roteiro"); a.add_argument("saida"); a.add_argument("--modelo", required=True)
a.add_argument("--ate", type=int); a.add_argument("--ritmo", type=float, default=0.92)
a.add_argument("--pausa", type=float, default=0.16); a.add_argument("--cauda", type=float, default=0.9)
a = a.parse_args()

voz = PiperVoice.load(a.modelo)
cfg = SynthesisConfig(length_scale=a.ritmo)
sr = voz.config.sample_rate
os.makedirs(a.saida, exist_ok=True)
partes, tempos, t = [], [], 0.0
for linha in narracao(a.roteiro)[: a.ate]:
    for fr in frases(linha):
        x = np.concatenate([c.audio_float_array for c in voz.synthesize(fr, cfg)])
        forte = np.flatnonzero(np.abs(x) > 0.01)            # tira silêncio das pontas
        x = x[max(0, forte[0] - 200): forte[-1] + 900]
        dur, pals = len(x) / sr, fr.split()
        peso = [len(re.sub(r"\W", "", p)) + 1.5 + (2.5 if p[-1] in ",.:!?" and i < len(pals) - 1 else 0)
                for i, p in enumerate(pals)]
        u, ps = t, []
        for p, w in zip(pals, peso):
            d = dur * w / sum(peso); ps.append({"p": p, "ini": round(u, 3), "fim": round(u + d, 3)}); u += d
        tempos.append({"texto": fr, "ini": round(t, 3), "fim": round(t + dur, 3), "palavras": ps})
        partes += [x, np.zeros(int(a.pausa * sr))]
        t += dur + int(a.pausa * sr) / sr
partes.append(np.zeros(int(a.cauda * sr))); y = np.concatenate(partes)
with wave.open(f"{a.saida}/voz.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(y / np.abs(y).max() * 0.9, -1, 1) * 32767).astype("<i2").tobytes())
json.dump({"duracao": round(len(y) / sr, 3), "frases": tempos},
          open(f"{a.saida}/tempos.json", "w"), ensure_ascii=False, indent=1)
n = sum(len(f["palavras"]) for f in tempos)
print(f"{len(tempos)} frases, {n} palavras, {len(y)/sr:.1f} s, {n/t:.2f} palavras/s")
