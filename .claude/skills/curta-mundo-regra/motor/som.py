#!/usr/bin/env python3
"""Mistura voz + efeitos sintetizados + música própria. Uso: som.py PASTA  (voz.wav, tempos.json, eventos.json)"""
import json, os, subprocess, sys, wave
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


def sopro(d, f0, f1, corpo=.35, seed=0):
    """Ar macio: ruido so em volta de uma frequencia grave que desliza. Sem agudo, sem chiado."""
    n = int(d * SR); x = np.random.default_rng(seed).standard_normal(n + 2048); y = np.zeros(n + 2048); w = np.hanning(2048)
    f = np.fft.rfftfreq(2048, 1 / SR)
    for k in range(0, n, 512):
        c = f0 * (f1 / f0) ** (k / n); g = np.exp(-.5 * (np.log2(np.maximum(f, 20) / c) / corpo) ** 2)
        y[k:k + 2048] += np.fft.irfft(np.fft.rfft(x[k:k + 2048] * w) * g) * w
    y = y[:n]; e = np.sin(np.pi * np.linspace(0, 1, n) ** .8) ** 2; y = y * e
    return y / (np.abs(y).max() + 1e-9)


def escada(notas, d, k, v):
    """Notinhas em sequencia: [(frequencia, atraso)]."""
    y = np.zeros(int((max(a for _, a in notas) + d) * SR) + 2)
    for f, a in notas:
        s = tom(f, f, d, k) * v; i = int(a * SR); y[i:i + len(s)] += s
    return y


def rajada(n, passo, f):
    """n toques curtos em fila; f(i) devolve o toque."""
    y = np.zeros(int((n * passo + .3) * SR))
    for i in range(n):
        s = f(i); k = int(i * passo * SR); y[k:k + len(s)] += s[:len(y) - k]
    return y
def cacarejo():
    f = lambda a, b, d: (np.sign(tom(a, b, d, 2)) * .1 + tom(a * 2, b * 2, d, 2) * .16) * np.sin(np.pi * np.linspace(0, 1, int(d * SR))) ** .5
    g = np.zeros(int(.06 * SR))
    return np.concatenate([f(520, 430, .08), g, f(540, 440, .08), g, f(560, 450, .08), g, f(600, 980, .3)])
def _pedra(f, d, v, s=5): return tom(f * 1.5, f, d, 9) * v + ruido(d, 5) * np.exp(-38 * tt(d)) * .5 * v + tom(f * 4.3, f * 4, d, 40) * .3 * v
def _nhec(d=.75): f = 150 + 70 * np.sin(np.linspace(0, 2.6, int(d * SR))) + 14 * np.sign(np.sin(2 * np.pi * 23 * tt(d))); x = np.cumsum(f) / SR; return (np.sin(2 * np.pi * x) + .5 * np.sin(4 * np.pi * x)) * (.35 + .65 * np.sin(2 * np.pi * 23 * tt(d)) ** 2) * np.sin(np.pi * np.linspace(0, 1, int(d * SR))) ** .7 * .32
def _vidro():
    d = 1.0; t = tt(d); r = np.random.default_rng(8); y = ruido(d, 2) * np.exp(-16 * t) * .8
    for i in range(16): a = int((.01 + i * .035 + r.random() * .03) * SR); f = 1700 + r.random() * 2600; k = tom(f, f * .98, .22, 20) * (.28 * .9 ** i); y[a:a + len(k)] += k[:len(y) - a]
    return y
def _corneta():
    d = 1.1; t = tt(d); f = 440 + 30 * np.minimum(1, t * 6) + 5 * np.sin(2 * np.pi * 28 * t); x = np.cumsum(f) / SR; return sum(np.sin(2 * np.pi * x * k) / k for k in (1, 2, 3, 4, 5)) * np.clip(t * 30, 0, 1) * np.clip((d - t) * 8, 0, 1) * .13
def _nota7(i): n = (60, 62, 64, 67, 69, 72, 76)[i]; f = 440 * 2 ** ((n + 12 - 69) / 12); return tom(f, f, .9, 5) * .34 + tom(f * 2, f * 2, .9, 10) * .14 + tom(f * 1.5, f * 1.5, .9, 7) * .1


SONS = {
    "muu": lambda: (tom(150, 118, .9, 1.2) * .5 + tom(302, 236, .9, 1.6) * .25 + tom(455, 352, .9, 2) * .12) * np.minimum(1, tt(.9) * 9),
    "vira": lambda: np.concatenate([ruido(.2, 6) * np.sin(np.pi * tt(.2) / .2) * .3, tom(330, 210, .14, 16) * .8]),
    "desafina": lambda: np.concatenate([tom(a, b, .3, 1.5) * .35 * (1 + .3 * np.sin(2 * np.pi * 7 * tt(.3))) for a, b in [(330, 350), (415, 392), (370, 340), (466, 520)]]),
    "pingo": lambda: tom(700, 1500, .09, 12) * .6,
    "bamba": lambda: tom(260, 190, .16, 9) * .8 + ruido(.16, 10) * np.exp(-50 * tt(.16)) * .35,
    "ding": lambda: tom(1320, 1320, .8, 5) * .4 + tom(1980, 1980, .8, 8) * .15,
    "tlim": lambda: tom(2500, 2450, .5, 8) * .35 + tom(3900, 3880, .5, 12) * .2,
    "mosca": lambda: tom(210, 250, 1.3, 0) * .12 * (.6 + .4 * np.sin(2 * np.pi * 5 * tt(1.3))) * np.sin(np.pi * tt(1.3) / 1.3),
    "pedregulho": lambda: np.concatenate([(tom(120 + 14 * i, 80, .11, 12) * .7 + ruido(.11, 8) * np.exp(-35 * tt(.11)) * .5) for i in range(6)]),
    "bolinhas": lambda: np.concatenate([tom(900 + (i * 377) % 500, 800, .07, 30) * .5 for i in range(14)]),
    "risada": lambda: np.concatenate([tom(520 - 30 * i, 400 - 24 * i, .15, 9) * .5 for i in range(6)]),
    "fogo": lambda: tom(500, 1500, .5, 0) * .2 * np.sin(np.pi * tt(.5) / .5),
    "pedra": lambda: _pedra(92, .5, .9), "pedrinha": lambda: _pedra(620, .18, .4), "vidro": _vidro, "nhec": _nhec, "tabua": lambda: np.concatenate([_pedra(240, .07, .7), _pedra(310, .05, .5), _pedra(170, .4, .7)]),
    "poeira": lambda: sopro(.5, 900, 300, .35, 51) * .6 + tom(190, 80, .5, 11) * .4, "corneta": _corneta, **{f"nota{i + 1}": (lambda i=i: _nota7(i)) for i in range(7)},
    "rebob": lambda: rebobina(.75, 1), "rebob2": lambda: rebobina(1.9, 2),
    "apito": lambda: (tom(2050, 2050, .55, .6) * .5 + tom(2110, 2110, .55, .6) * .4) * (.6 + .4 * np.sin(2 * np.pi * 26 * tt(.55))) * np.minimum(1, np.linspace(1, 0, int(.55 * SR)) * 8) * .3,
    "torcida": lambda: torcida(1.7),
    "range": lambda: (np.sin(2 * np.pi * np.cumsum(330 + 120 * np.sin(np.linspace(0, 3.4, int(.6 * SR))) + 18 * np.sign(np.sin(2 * np.pi * 31 * tt(.6)))) / SR) * (.5 + .5 * np.sin(2 * np.pi * 31 * tt(.6)) ** 2)) * np.sin(np.pi * np.linspace(0, 1, int(.6 * SR))) * .3,
    "freio": lambda: (tom(1350, 980, .6, .5) * .16 + tom(1420, 1010, .6, .5) * .12 + sopro(.6, 700, 420, .4, 41) * .35) * np.sin(np.pi * np.linspace(0, 1, int(.6 * SR)) ** .6),
    "copo": lambda: escada([(2637, 0), (3136, .03), (2093, .07), (3520, .11), (2489, .16)], .5, 8, .11),
    "corrida": lambda: rajada(8, .11, lambda i: tom(150 - 20 * (i % 2), 70, .09, 5) * .45),
    "broca": lambda: (np.sign(tom(230, 270, .7, .5)) * .05 + tom(1450, 1700, .7, .5) * .09 + ruido(.7, 5) * .06) * np.sin(np.pi * np.linspace(0, 1, int(.7 * SR))) ** .5,
    "coco": cacarejo,
    "rosna": lambda: tom(92, 74, .7, .8) * (.55 + .45 * np.sin(2 * np.pi * 27 * tt(.7))) * np.sin(np.pi * np.linspace(0, 1, int(.7 * SR))) * .75 + sopro(.7, 220, 180, .3, 31) * .2,
    "susto": lambda: escada([(622, 0), (740, .015), (932, .03)], .5, 6, .17) + np.pad(tom(130, 60, .3, 7) * .5, (0, len(escada([(622, 0), (740, .015), (932, .03)], .5, 6, .17)) - int(.3 * SR))),
    "baratas": lambda: rajada(6, .035, lambda i: ruido(.02, 3) * np.exp(-160 * tt(.02)) * (.35 + .1 * (i % 3))),
    "chinelada": lambda: ruido(.14, 5) * np.exp(-45 * tt(.14)) * .9 + tom(330, 160, .14, 8) * .6,
    "gigante": lambda: tom(74, 34, 1.2, 5) * 1.0 + sopro(1.2, 260, 120, .3, 32) * .2,
    "chuvada": lambda: ruido(2.6, 3) * .09 * np.minimum(1, np.minimum(tt(2.6) * 4, (2.6 - tt(2.6)) * 1.2)),
    "lona": lambda: sopro(.3, 300, 900, .5, 33) * .35 + np.pad(tom(190, 90, .15, 5) * .6, (int(.3 * SR) - int(.15 * SR), 0)),
    "corrente": lambda: rajada(9, .06, lambda i: tom(2500, 2300, .03, 5) * .13 + ruido(.03, 3) * np.exp(-130 * tt(.03)) * .22),
    "mola": lambda: tom(1700, 420, .5, 4) * (1 + .5 * np.sin(2 * np.pi * 38 * tt(.5))) * .24 + np.pad(ruido(.04, 2) * np.exp(-90 * tt(.04)), (0, int(.5 * SR) - int(.04 * SR))),
    "ventania": lambda: sopro(1.3, 380, 760, .5, 34) * .5,
    "puf": lambda: tom(130, 62, .35, 5) * .55 + sopro(.35, 520, 240, .25, 35) * .5,
    "tremor": lambda: tom(58, 54, .7, .8) * (.5 + .5 * np.sin(2 * np.pi * 13 * tt(.7))) * np.sin(np.pi * np.linspace(0, 1, int(.7 * SR))) * .5,
    "piu": lambda: np.concatenate([tom(2500, 3500, .07, 1.5) * .2, np.zeros(int(.05 * SR)), tom(2600, 3300, .09, 2) * .2]),
    "ar1": lambda: sopro(.55, 260, 520, .45, 1) * .3,
    "ar2": lambda: sopro(.6, 480, 230, .45, 2) * .3,
    "ar3": lambda: sopro(.5, 330, 330, .6, 3) * .26,
    "vento": lambda: sopro(3.2, 240, 420, .5, 4) * .5,
    "borracha": lambda: tom(210, 430, .3, 1.2) * (1 + .5 * np.sin(2 * np.pi * 34 * tt(.3))) * .22,
    "murcha": lambda: tom(520, 170, .6, 1.5) * (1 + .4 * np.sin(2 * np.pi * 26 * tt(.6))) * .2,
    "estouro": lambda: tom(240, 70, .16, 6) * .9 + ruido(.16, 12) * np.exp(-40 * tt(.16)) * .7,
    "pop": lambda: tom(320, 900, .12, 4) * .6,
    "chicote": lambda: sopro(.42, 380, 620, .5, 5) * .3,
    "escorrega": lambda: tom(500, 1500, .32, 1.5) * .35,
    "tombo": lambda: tom(150, 45, .35, 5) + ruido(.35, 40) * np.exp(-18 * tt(.35)) * .6,
    "atchim": lambda: ruido(.4, 5) * np.exp(-9 * tt(.4)) * .8,
    "plim": lambda: tom(1320, 1320, .7, 7) * .3 + tom(1980, 1980, .7, 9) * .2,
    "clic": lambda: ruido(.03, 2) * np.exp(-150 * tt(.03)) * 1.2,
    "gota": lambda: tom(900, 420, .1, 4) * .5,
    "tzzt": lambda: ruido(.45, 3) * (np.sin(2 * np.pi * 27 * tt(.45)) > .2) * np.exp(-3 * tt(.45)) * .7,
    "some": lambda: tom(700, 180, .3, 3) * .4,
    "baque": lambda: tom(90, 38, 1.1, 5) * 1.1 + ruido(1.1, 60) * np.exp(-6 * tt(1.1)) * .4,
    "tic": lambda: tom(1800, 1500, .05, 5) * .35 + ruido(.05, 3) * np.exp(-90 * tt(.05)) * .3,
    "aplauso": lambda: aplauso(3.4),
    "tambor": lambda: sum_batidas(1.2),
    "tuba": lambda: np.sign(tom(98, 92, .35, 2)) * .22 * np.exp(-3 * tt(.35)),
    "queda": lambda: tom(1100, 260, .55, 1.2) * .3,
    "estrela": lambda: tom(1568, 1568, .9, 6) * .2 + tom(2093, 2093, .9, 8) * .2 + tom(2637, 2637, .9, 10) * .12,
    "toc": lambda: tom(260, 150, .1, 5) * .9 + ruido(.1, 8) * np.exp(-60 * tt(.1)) * .6,
    "rasga": lambda: ruido(.35, 2) * np.linspace(.2, 1, int(.35 * SR)) * .6,
    "coracao": lambda: np.concatenate([tom(70, 45, .18, 4), np.zeros(int(.1 * SR)), tom(62, 40, .2, 4)]) * 1.1,
    "trim": lambda: np.concatenate([tom(2100, 2100, .22, 4) * .22, tom(2100, 2100, .45, 5) * .22]) * (1 + .5 * np.sin(2 * np.pi * 24 * tt(.67)))[:int(.22 * SR) + int(.45 * SR)],
    "bip": lambda: tom(1240, 1240, .1, 3) * .28,
    "zero": lambda: np.concatenate([tom(1240, 1240, .1, 1.5), np.zeros(int(.05 * SR)), tom(930, 930, .26, 2)]) * .32,
    "grilo": lambda: np.concatenate([np.concatenate([tom(4100, 4300, .035, 1) * .12, np.zeros(int(.025 * SR))] * 3 + [np.zeros(int(.12 * SR))])] * 2),
    "sino": lambda: tom(392, 392, 1.6, 2.4) * .45 + tom(784, 784, 1.6, 4) * .2 + tom(1045, 1045, 1.6, 5) * .12,
    "risca": lambda: ruido(.16, 6) * np.sin(np.pi * np.linspace(0, 1, int(.16 * SR))) * .4,
    "bola": lambda: tom(210, 85, .14, 4) * .9 + ruido(.14, 14) * np.exp(-60 * tt(.14)) * .4,
    "crec": lambda: np.concatenate([ruido(.05, 3) * np.exp(-60 * tt(.05)) * v for v in (.9, .6, 1.1, .5, .8)]) * .9,
    "buzina": lambda: (np.sign(tom(311, 311, .38, .6)) + np.sign(tom(392, 392, .38, .6))) * .1,
    "motor": lambda: np.sign(tom(46, 58, 1.5, .8)) * .1 * np.sin(np.pi * np.linspace(0, 1, int(1.5 * SR))) + ruido(1.5, 40) * .12 * np.sin(np.pi * np.linspace(0, 1, int(1.5 * SR))),
    "telefone": lambda: np.concatenate([(tom(880, 880, .42, .8) + tom(1108, 1108, .42, .8)) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 22 * tt(.42)))) * .16, np.zeros(int(.12 * SR))] * 2),
    "microfonia": lambda: tom(1150, 1900, .5, .6) * np.sin(np.pi * np.linspace(0, 1, int(.5 * SR))) * .22,
    "gole": lambda: np.concatenate([tom(180, 420, .09, 3) * .6, np.zeros(int(.07 * SR)), tom(160, 380, .1, 3) * .6]),
    "latido": lambda: np.concatenate([(np.sign(tom(420, 210, .11, 3)) * .22 + ruido(.11, 6) * np.exp(-25 * tt(.11)) * .5), np.zeros(int(.09 * SR)), (np.sign(tom(440, 200, .13, 3)) * .22 + ruido(.13, 6) * np.exp(-22 * tt(.13)) * .5)]),
    "folego": lambda: sopro(1.1, 420, 900, .5, 11) * .5,
    "sussurro": lambda: sopro(1.0, 1500, 700, .35, 12) * .32,
    "areia": lambda: sopro(.9, 2400, 700, .5, 13) * .3,
    "vapor": lambda: sopro(.8, 900, 2200, .5, 14) * .4,
    "assombra": lambda: tom(330, 330, 1.6, 1) * np.sin(np.pi * np.linspace(0, 1, int(1.6 * SR))) * .2 + np.sin(2 * np.pi * np.cumsum(494 + 14 * np.sin(2 * np.pi * 5 * tt(1.6))) / SR) * np.sin(np.pi * np.linspace(0, 1, int(1.6 * SR))) * .14,
    "chaves": lambda: escada([(3100, 0), (3700, .06), (2800, .13), (3400, .2), (4000, .26)], .3, 9, .16),
    "magia": lambda: escada([(f, i * .07) for i, f in enumerate((784, 988, 1175, 1568, 1976, 2349))], .8, 5, .15),
    "passo": lambda: tom(120, 70, .09, 5) * .4,
    "pousa": lambda: tom(170, 80, .16, 5) * .6 + sopro(.16, 500, 260, .6, 21) * .22,
    "dentes": lambda: np.concatenate([np.r_[tom(1500, 900, .035, 5) * .5, np.zeros(int(.075 * SR))] for _ in range(5)]),
    "onda": lambda: sopro(2.0, 420, 900, .7, 22) * .4 + sopro(2.0, 1600, 700, .5, 23) * .14,
    "ronco": lambda: np.concatenate([sopro(.75, 150, 230, .4, 24) * (.6 + .4 * np.sin(2 * np.pi * 24 * tt(.75))) * .6, sopro(.5, 700, 380, .3, 25) * .22]),
    "folha": lambda: sopro(.5, 1300, 2300, .5, 26) * .3,
    "trovao": lambda: trovao(3.4, 1), "trovao2": lambda: trovao(2.2, 2) * .8,
    "panela": lambda: sum(tom(f, f * .995, .9, k) * v for f, k, v in ((310, 7, .3), (742, 9, .22), (1190, 11, .14), (1873, 14, .08))) + tom(140, 70, .9, 22) * .6,
    "louca": lambda: escada([(2637, 0), (3520, .012), (4186, .03), (3136, .07), (3951, .13), (2960, .21), (4435, .3), (3322, .42)], .45, 9, .2) + np.pad(ruido(.05, 2) * np.exp(-70 * tt(.05)) * .8, (0, int(.87 * SR) + 2 - int(.05 * SR))),
    "piano": lambda: sum(tom(f, f, 2.0, 5) * .13 + tom(2 * f, 2 * f, 2.0, 8) * .05 for f in (65.4, 98, 131, 155.6, 185, 220, 277)) + tom(100, 45, 2.0, 16) * .7,
    "pianinho": lambda: escada([(523.3, 0), (659.3, .14), (784, .28), (1046.5, .42)], 1.0, 5, .24) + escada([(261.6, 0), (329.6, .14), (392, .28), (523.3, .42)], 1.0, 5, .12),
    "tchibum": lambda: np.pad(tom(200, 60, .3, 5) * .8, (0, int(1.0 * SR) - int(.3 * SR))) + sopro(1.0, 900, 420, .8, 27) * .5,
    "garoa": lambda: escada([(f, i * .17) for i, f in enumerate((2093, 1568, 2637, 1760, 2349, 1976))], .7, 6, .075),
    "fio1": lambda: tom(1046.5, 1046.5, .6, 6) * .4, "fio2": lambda: tom(1318.5, 1318.5, .6, 6) * .4, "fio3": lambda: tom(1568, 1568, .9, 5) * .4 + tom(3136, 3136, .9, 8) * .12,
}


def trovao(d, semente):
    """Trovao grave e redondo, sem estalo."""
    n = int(d * SR); x = np.random.default_rng(semente).standard_normal(n); f = np.fft.rfftfreq(n, 1 / SR); y = np.fft.irfft(np.fft.rfft(x) / (1 + (f / 75) ** 2) * (f > 28), n)
    t = tt(d); e = np.minimum(1, t * 25) * np.exp(-1.5 * t) * (1 + .5 * np.sin(2 * np.pi * 2.7 * t + semente)); y = y * e; return y / np.abs(y).max() * 1.1


def rebobina(d, seed):
    """Fita voltando: chilrear macio que acelera, sem chiado."""
    n = int(d * SR); u = np.linspace(0, 1, n); f = 260 + 420 * u + 90 * np.sin(2 * np.pi * np.cumsum(9 + 14 * u) / SR)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .2 + sopro(d, 380, 900, .4, 50 + seed) * .4) * np.minimum(1, u * 12) * np.minimum(1, (1 - u) * 8)


def torcida(d):
    """Muita gente gritando longe: varias vozes em vogal aberta mais um sopro grave."""
    n = int(d * SR); u = np.linspace(0, 1, n); y = np.zeros(n); r = np.random.default_rng(7)
    for i in range(26):
        f = r.uniform(170, 420) * (1 + .1 * np.sin(np.pi * u ** .6) + .012 * np.sin(2 * np.pi * r.uniform(4, 7) * u * d + i)); p = np.cumsum(f) / SR
        y += (np.sin(2 * np.pi * p) + .6 * np.sin(4 * np.pi * p) + .35 * np.sin(6 * np.pi * p)) * r.uniform(.4, 1)
    y = y / np.abs(y).max() * .3 + sopro(d, 620, 520, .6, 61) * .4
    return y * np.minimum(1, u * 9) * np.minimum(1, (1 - u) * 2.2)


def aplauso(d):
    y = np.zeros(int(d * SR) + SR // 4)
    for _ in range(int(d * 170)):
        k = int(rng.random() * d * SR); m = int(.018 * SR); q = rng.standard_normal(m) * np.exp(-np.arange(m) / (.004 * SR)); y[k:k + m] += q * rng.uniform(.1, .45)
    e = np.minimum(1, np.arange(len(y)) / (.5 * SR)) * np.minimum(1, np.arange(len(y))[::-1] / (1.2 * SR)); return y * e * .8


def sum_batidas(d):
    y = np.zeros(int(d * SR) + SR // 2)
    for i in range(int(d * 18)):
        s = tom(190, 150, .07, 5) * (.15 + .5 * i / (d * 18)) + ruido(.07, 4) * np.exp(-70 * tt(.07)) * .4; k = int(i / 18 * SR); y[k:k + len(s)] += s
    return y


def _nota(y, t0, m, v, dur=.6, tipo="marimba"):
    f = 440 * 2 ** ((m - 69) / 12); t = tt(dur)
    if tipo == "marimba": s = (np.sin(2 * np.pi * f * t) + .25 * np.sin(8 * np.pi * f * t) * np.exp(-30 * t)) * np.exp(-7 * t) * np.minimum(1, t * 500)
    else: s = (np.sin(2 * np.pi * f * t) + .4 * np.sin(4 * np.pi * f * t) + .2 * np.sin(2.01 * np.pi * f * t)) * np.sin(np.pi * t / dur) ** .7
    k = int(t0 * SR); s = s[:max(0, len(y) - k)]; y[k:k + len(s)] += s * v


def musica_trechos(n, trilha):
    """Cada trecho tem um clima: leve, circo, tensa, conta, calma, vitoria, caixinha, nada."""
    y = np.zeros(n + SR * 4); fim = n / SR
    for i, q in enumerate(trilha):
        a, b = q["ini"], trilha[i + 1]["ini"] if i + 1 < len(trilha) else fim
        z = np.zeros(n + SR * 4); m = q["modo"]; seg = {"leve": .268, "circo": .2, "tensa": .3, "conta": .25, "calma": .42, "vitoria": .2, "caixinha": .3}.get(m)
        if not seg: continue
        k, t = 0, a
        while t < b:
            if m == "leve":
                ac = [(57, 60, 64), (53, 57, 60), (48, 55, 64), (55, 59, 62)][(k // 8) % 4]
                if k % 4 == 0: _nota(z, t, ac[0] - 12, .3)
                if k % 8 in (0, 3, 5, 6): _nota(z, t, ac[(k * 2) % 3] + 12, .3)
            elif m in ("circo", "vitoria"):  # valsa de picadeiro
                ac = [(60, 64, 67), (55, 59, 65), (57, 60, 64), (53, 57, 60)][(k // 12) % 4]
                if k % 6 == 0: _nota(z, t, ac[0] - 24, .5, .35)
                if k % 6 in (2, 4): [_nota(z, t, x, .16, .25) for x in ac]
                if k % 12 in (0, 3, 5, 6, 9, 11): _nota(z, t, ac[(k * 5 // 3) % 3] + 12 + (12 if m == "vitoria" and k % 4 == 0 else 0), .26, .4)
            elif m == "tensa":
                if k % 4 == 0: _nota(z, t, (33, 33, 34, 32)[(k // 8) % 4], .4, 1.5, "corda"); _nota(z, t, (45, 48, 46, 44)[(k // 8) % 4], .16, 1.4, "corda")
                if k % 4 in (0, 2): _nota(z, t, 69 + (0, 3, 1, -1)[(k // 2) % 4], .1, .4)
            elif m == "conta":
                g = (t - a) / max(.1, b - a); _nota(z, t, 33 + (k // 16) % 3, .3 + .2 * g, .22)
                if k % 2: _nota(z, t, 57 + (0, 1, 3, 1)[(k // 2) % 4] + (k // 16) % 3, .16 + .16 * g, .2)
            elif m == "calma":
                ac = [(60, 64, 67, 71), (57, 60, 64, 67), (53, 57, 60, 64), (55, 59, 62, 67)][(k // 6) % 4]
                if k % 6 == 0: [_nota(z, t, x - 12, .1, 2.8, "corda") for x in ac[:3]]
                if k % 6 in (0, 2, 3, 5): _nota(z, t, ac[(k * 3) % 4] + 12, .2, 1.2)
            elif m == "caixinha":  # caixinha de musica: o tema das lembrancas
                ac = [(60, 64, 67), (57, 60, 64), (53, 57, 60), (55, 59, 62)][(k // 8) % 4]; mel = (79, None, 76, 74, 72, None, 76, None, 76, None, 72, 71, 69, None, 72, None, 77, None, 76, 72, 69, None, 72, None, 74, None, 71, 67, 74, None, 79, None)[k % 32]
                if k % 8 == 0: [_nota(z, t, x - 12, .07, 2.6, "corda") for x in ac]
                if k % 2 == 0: _nota(z, t, ac[(k // 2) % 3], .11, 1.0)
                if mel: _nota(z, t, mel, .24, 1.4); _nota(z, t, mel + 12, .07, .9)
            k += 1; t += seg
        ts = np.arange(len(z)) / SR; r = np.interp(ts, [a - .01, a + .05, b - .05, b + .25], [0, 1, 1, 0])
        w = z * r; e = np.sqrt(np.mean(w[int(a * SR):int(b * SR)] ** 2)) + 1e-9; y += w / e * .1 * q.get("vol", 1)
    return y[:n]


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
tri = json.load(open(f"{P}/trilha.json")) if os.path.exists(f"{P}/trilha.json") else [{"ini": 0, "modo": "leve"}]
mus = musica(n) if len(tri) == 1 else musica_trechos(n, tri); mus *= rms(voz) * 10 ** (-12 / 20) / rms(mus)
y = voz + fx[:n] * .45 + mus * duck
y = np.tanh(y / np.abs(y).max() * 1.6)
with wave.open(f"{P}/mix_bruto.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * .9 * 32767).astype("<i2").tobytes())
r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{P}/mix_bruto.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=7",
                    "-ar", str(SR), f"{P}/mix.wav"])
sys.exit(r.returncode)
