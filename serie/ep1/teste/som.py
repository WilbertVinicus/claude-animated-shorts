"""Música e efeitos sintetizados + voz -> mix.wav. uso: python som.py"""
import json, os, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
A = os.path.dirname(os.path.abspath(__file__)); SR = 48000; T = json.load(open(f"{A}/tempos.json")); N = int(T["dur"] * SR); rg = np.random.default_rng(3)
fx = np.zeros((N, 2)); mus = np.zeros((N, 2))
def w(i, p): return next(x["a"] for x in T["falas"][i]["palavras"] if x["p"] == p)
def tt(d): return np.arange(int(d * SR)) / SR
def filt(x, f, k): return sosfilt(butter(2, f, k, fs=SR, output="sos"), x)
def por(b, x, t, g=1., pan=0.):
    i = int(max(0, t) * SR); x = x[:N - i]
    for c, q in enumerate((np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2))): b[i:i + len(x), c] += x * g * q * 1.41
def sino(f, d=1.2): t = tt(d); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * k) for r, a, k in ((1, 1, 4), (2.76, .45, 7), (5.4, .2, 12)))
def vup(d=.32): t = tt(d); e = np.sin(np.pi * t / d) ** 2; n = rg.standard_normal(len(t)); lo, hi = filt(n, [300, 1200], "band"), filt(n, [1500, 6000], "band"); k = t / d; return e * (lo * (1 - k) + hi * k)
def pop(f=500, d=.12): t = tt(d); return np.sin(2 * np.pi * np.cumsum(f * (1 + 1.5 * t / d)) / SR) * np.exp(-t * 30)
def baque(f=55, d=.7): t = tt(d); return np.sin(2 * np.pi * np.cumsum(f + 90 * np.exp(-t * 25)) / SR) * np.exp(-t * 6) + .25 * filt(rg.standard_normal(len(t)), 900, "low") * np.exp(-t * 18)
def clique(d=.06): t = tt(d); return (filt(rg.standard_normal(len(t)), 2500, "high") + np.sin(2 * np.pi * 2100 * t)) * np.exp(-t * 90)
# cortes
for c in (w(0, "CHAVE") - .03, T["falas"][1]["ini"] - .05, T["falas"][2]["ini"] - .05, T["falas"][3]["ini"] - .05, T["falas"][4]["ini"] - .05, T["falas"][5]["ini"] - .12): por(fx, vup(), c - .16, .5)
# chaves levantadas
for i, f in enumerate((880, 1047, 1319, 1568)): por(fx, pop(420 + 60 * i), .28 + .13 * i, .3, (i - 1.5) * .4); por(fx, sino(f, .6), .32 + .13 * i, .09, (i - 1.5) * .4)
por(fx, sino(1760), w(0, "CHAVE"), .12)
por(fx, clique(), w(1, "ABRE"), .6); por(fx, clique(), w(1, "ABRE") + .12, .45)
for i, f in enumerate((1047, 1319, 1568, 2093)): por(fx, sino(f, 1.1), w(1, "PODER") + .04 * i, .14)
# fogo
t0 = w(2, "ABRIU") - .1; t = tt(6.44 - t0 + .1); n = rg.standard_normal(len(t)); env = np.minimum(1, t * 12) * np.minimum(1, (t[-1] - t) * 8)
est = np.zeros(len(t)); est[rg.integers(0, len(t), 70)] = rg.uniform(.3, 1, 70); por(fx, env * (filt(n, 700, "low") * 1.3 + filt(fftconvolve(est, np.exp(-tt(.01) * 500))[:len(t)], 1200, "high") * 1.6), t0, .45); por(fx, baque(70, .5), t0, .5)
# vento
t0 = w(3, "ABRIU") - .1; t = tt(8.34 - t0 + .1); n = rg.standard_normal(len(t)); m = .5 + .5 * np.sin(2 * np.pi * 1.7 * t); por(fx, np.minimum(1, t * 6) * np.minimum(1, (t[-1] - t) * 8) * (filt(n, [350, 800], "band") * m + filt(n, [900, 1900], "band") * (1 - m)) * 1.5, t0, .55)
t = tt(.5); por(fx, np.sin(2 * np.pi * np.cumsum(500 + 900 * t + 60 * np.sin(40 * t)) / SR) * np.sin(np.pi * t / .5), t0 + .25, .09, .3)
# parede descendo
t0 = w(4, "PORÃO") - .1; por(fx, clique(), t0 - .12, .8); t = tt(.95); n = rg.standard_normal(len(t)); por(fx, np.minimum(1, t * 20) * np.exp(-np.maximum(0, t - .6) * 9) * filt(n, 260, "low") * (1 + .5 * np.sin(2 * np.pi * 19 * t)) * 3, t0, .6); por(fx, baque(45, .8), t0 + .72, .8)
# susto e luz apagando
por(fx, baque(50, 1.), w(6, "NÃO") - .03, .7)
t = tt(1.3); por(fx, sum(np.sin(2 * np.pi * f * (1 + .004 * np.sin(2 * np.pi * 6 * t)) * t) for f in (311, 330, 466, 622)) * np.minimum(1, t * 30) * np.exp(-t * 2.2), w(6, "NÃO") - .03, .05)
fim = T["falas"][6]["fim"]
for d in (.15, .24, .42, .5, .66): t = tt(.07); por(fx, np.sign(np.sin(2 * np.pi * 120 * t)) * np.exp(-t * 30) * .5 + clique(.07), fim + d, .4)
por(fx, baque(40, .75), fim + .66, .9)
# música: pizzicato alegre até a cozinha; depois só um grave com relógio
def pizz(f, d=.35): t = tt(d); return sum(np.sin(2 * np.pi * f * h * t) / h ** 1.4 * np.exp(-t * (9 + 4 * h)) for h in range(1, 6))
b = .25; tc = T["falas"][4]["ini"] - .1; mel = [0, 4, 7, 4, 9, 7, 4, 2, 0, 4, 7, 12, 11, 7, 4, 7]; bx = [0, 0, 5, 7]
k = 0
while k * b < tc:
    por(mus, pizz(523.25 * 2 ** (mel[k % 16] / 12)), k * b, .16, .25 * (-1) ** k)
    if k % 2 == 0: por(mus, pizz(130.8 * 2 ** (bx[k // 8 % 4] / 12), .5), k * b, .38)
    else: por(mus, filt(rg.standard_normal(int(.05 * SR)), 6000, "high") * np.exp(-tt(.05) * 70), k * b, .05)
    k += 1
t = tt(fim + .66 - tc); por(mus, (np.sin(2 * np.pi * 73.4 * t) + .6 * np.sin(2 * np.pi * 110 * t) + .35 * np.sin(2 * np.pi * 174.6 * t)) * np.minimum(1, t * 3) * (.8 + .2 * np.sin(2 * np.pi * .8 * t)), tc, .09)
for q in np.arange(tc + .2, fim + .5, .5): por(mus, clique(.03), q, .07)
# mixagem: música e efeitos abaixam quando a voz fala
v, sr = sf.read(f"{A}/voz.wav"); v = resample_poly(v, 2, 1)[:N]; v = np.pad(v, (0, N - len(v))); v = filt(v, 90, "high"); v = np.tanh(v / np.abs(v).max() * 1.7) * .62
e = np.sqrt(np.convolve(v ** 2, np.ones(4800) / 4800, "same")); d = 1 - .5 * np.clip(e / .12, 0, 1)
mix = v[:, None] + mus * (d * .8)[:, None] + fx * (.45 + .55 * d)[:, None] * .62
mix[-int(.1 * SR):] *= np.linspace(1, 0, int(.1 * SR))[:, None]
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9); a = e > .05; print("voz %.1f musica %.1f efeitos %.1f dB (durante a fala)" % (rms(v[a]), rms((mus * d[:, None] * .8)[a]), rms((fx * (.45 + .55 * d)[:, None] * .62)[a])))
sf.write(f"{A}/mix_bruto.wav", mix / max(1, np.abs(mix).max()) * .97, SR)
