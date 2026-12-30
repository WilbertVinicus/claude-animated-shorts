#!/usr/bin/env python3
"""Mistura voz + efeitos sintetizados + música própria. Uso: som.py PASTA  (voz.wav, tempos.json, eventos.json)"""
import json, subprocess, sys, wave
import numpy as np
P, SR = sys.argv[1], 48000
rng = np.random.default_rng(7)


def ler(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768
    n = int(len(x) * SR / w.getframerate())
    return np.interp(np.arange(n) * w.getframerate() / SR, np.arange(len(x)), x)


def tt(d): return np.arange(int(d * SR)) / SR
def tom(f0, f1, d, k=6):
    t = tt(d); f = f0 + (f1 - f0) * t / d
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-k * t / d) * np.minimum(1, t * 400)
def ruido(d, lp):
    x = rng.standard_normal(int(d * SR)); k = np.ones(lp) / lp
    return np.convolve(x, k, "same") * np.sqrt(lp) * .3


SONS = {
    "pop": lambda: tom(320, 900, .12, 4) * .6,
    "chicote": lambda: ruido(.34, 9) * np.sin(np.pi * tt(.34) / .34) ** 2 * .7,
    "escorrega": lambda: tom(500, 1500, .32, 1.5) * .35,
    "tombo": lambda: tom(150, 45, .35, 5) + ruido(.35, 40) * np.exp(-18 * tt(.35)) * .6,
    "atchim": lambda: ruido(.4, 5) * np.exp(-9 * tt(.4)) * .8,
    "plim": lambda: tom(1320, 1320, .7, 7) * .3 + tom(1980, 1980, .7, 9) * .2,
    "clic": lambda: ruido(.03, 2) * np.exp(-150 * tt(.03)) * 1.2,
    "gota": lambda: tom(900, 420, .1, 4) * .5,
    "passo": lambda: tom(120, 70, .09, 5) * .4,
}


def musica(n):
    """Marimba leve em Lá menor, 112 bpm, padrão próprio."""
    y, seg = np.zeros(n + SR * 2), 60 / 112 / 2
    acordes = [(57, 60, 64), (53, 57, 60), (48, 55, 64), (55, 59, 62)]
    for i in range(int(n / SR / seg)):
        ac = acordes[(i // 8) % 4]
        notas = ([ac[0] - 12] if i % 4 == 0 else []) + ([ac[(i * 2) % 3] + 12] if i % 8 in (0, 3, 5, 6) else [])
        for m in notas:
            f = 440 * 2 ** ((m - 69) / 12); t = tt(.6)
            s = (np.sin(2 * np.pi * f * t) + .25 * np.sin(8 * np.pi * f * t) * np.exp(-30 * t)) * np.exp(-7 * t)
            k = int(i * seg * SR); y[k:k + len(s)] += s * np.minimum(1, t * 500) * .3
    return y[:n]


dur = json.load(open(f"{P}/tempos.json"))["duracao"]; n = int(dur * SR)
voz = np.zeros(n); v = ler(f"{P}/voz.wav")[:n]; voz[:len(v)] = v
fx = np.zeros(n + SR * 2)
for e in json.load(open(f"{P}/eventos.json")):
    s = SONS[e["som"]]() * e.get("vol", 1); k = max(0, int(e["t"] * SR)); fx[k:k + len(s)] += s[:len(fx) - k]
env = np.convolve(np.abs(voz), np.ones(4800) / 4800, "same"); duck = 1 - .55 * np.minimum(1, env / .06)
rms = lambda x: np.sqrt(np.mean(x[np.abs(x) > 1e-4] ** 2))
mus = musica(n); mus *= rms(voz) * 10 ** (-12 / 20) / rms(mus)
y = voz + fx[:n] * .45 + mus * duck
y = np.tanh(y / np.abs(y).max() * 1.6)
with wave.open(f"{P}/mix_bruto.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * .9 * 32767).astype("<i2").tobytes())
r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{P}/mix_bruto.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=7",
                    "-ar", str(SR), f"{P}/mix.wav"])
sys.exit(r.returncode)
