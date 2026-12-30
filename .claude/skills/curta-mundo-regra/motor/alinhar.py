#!/usr/bin/env python3
"""Usa uma GRAVAÇÃO no lugar da voz sintética: acelera, transcreve e alinha cada palavra ao roteiro.
Uso: alinhar.py ROTEIRO.md AUDIO PASTA --modelo PASTA_FASTER_WHISPER [--acelera 1.15] [--cauda 0.9]
Escreve voz.wav e tempos.json. Mostra as palavras que não bateram, para conferir à mão."""
import argparse, difflib, json, os, re, subprocess, unicodedata, wave
import numpy as np
from checar_roteiro import narracao, frases

a = argparse.ArgumentParser(); a.add_argument("roteiro"); a.add_argument("audio"); a.add_argument("saida")
a.add_argument("--modelo", required=True); a.add_argument("--acelera", type=float, default=1.0); a.add_argument("--cauda", type=float, default=.9)
a.add_argument("--pausa", type=float, help="encurta todo silêncio maior que isto (s)")
a.add_argument("--respiro", default="", help="pausas dramáticas depois da frase N: 22:0.6,38:1.1")
a = a.parse_args(); os.makedirs(a.saida, exist_ok=True)


def pcm(sr, *filtros):
    f = ["-af", ",".join(filtros)] if filtros else []
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", a.audio, *f, "-ac", "1", "-ar", str(sr), "-f", "s16le", "-"], stdout=subprocess.PIPE, check=True).stdout
    return np.frombuffer(b, "<i2").astype(np.float32) / 32768


vel = [f"atempo={a.acelera}"] if a.acelera != 1 else []
y, x = pcm(48000, *vel), pcm(16000, *vel)
guarda = f"{a.saida}/.ouvido.json"; chave = [os.path.getsize(a.audio), a.acelera]
if os.path.exists(guarda) and json.load(open(guarda))[0] == chave:
    ouv = json.load(open(guarda))[1]
else:
    from faster_whisper import WhisperModel
    seg, _ = WhisperModel(a.modelo, device="cpu", compute_type="int8", cpu_threads=4).transcribe(
        x, language="pt", word_timestamps=True, beam_size=2, condition_on_previous_text=False)
    ouv = [(w.word, w.start, w.end) for s in seg for w in s.words if re.search(r"\w", w.word)]
    json.dump([chave, ouv], open(guarda, "w"))
norm = lambda s: re.sub(r"\W", "", unicodedata.normalize("NFD", s.lower()))
fr = [f for l in narracao(a.roteiro) for f in frases(l)]
esp = [(i, p) for i, f in enumerate(fr) for p in f.split()]
E, O = [norm(p) for _, p in esp], [norm(w) for w, _, _ in ouv]
ini, fim = [None] * len(E), [None] * len(E)
for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, E, O, autojunk=False).get_opcodes():
    if op == "equal":
        for k in range(i2 - i1): ini[i1 + k], fim[i1 + k] = ouv[j1 + k][1:]
    else:
        print(f"diferença: roteiro={' '.join(E[i1:i2])!r} ouvido={' '.join(O[j1:j2])!r} em {ouv[min(j1, len(ouv)-1)][1]:.1f}s")
        if op == "replace":
            t0, t1, n = ouv[j1][1], ouv[j2 - 1][2], i2 - i1
            for k in range(n): ini[i1 + k], fim[i1 + k] = t0 + (t1 - t0) * k / n, t0 + (t1 - t0) * (k + 1) / n
for k in range(len(E)):  # palavra não ouvida: encaixa entre as vizinhas
    if ini[k] is None:
        ini[k] = fim[k - 1] if k else 0.0
        fim[k] = next((v for v in ini[k + 1:] if v is not None), ini[k] + .2)
if a.pausa:  # corta silêncios e leva os tempos junto
    q = 480; e = np.sqrt(np.convolve(y ** 2, np.ones(960) / 960, "same"))[::q]; mudo = e < max(.004, e.max() * .02)
    bordas = np.flatnonzero(np.diff(np.r_[0, mudo.astype(int), 0])); sil = [(i * q / 48000, j * q / 48000) for i, j in zip(bordas[::2], bordas[1::2])]
    resp = {int(k): float(v) for k, v in (r.split(":") for r in a.respiro.split(",") if r)}
    ult = {}
    for k, (i, _) in enumerate(esp): ult[i] = k
    alvo = {}
    for i, v in resp.items():
        m = (fim[ult[i]] + ini[ult[i] + 1]) / 2
        c = min(range(len(sil)), key=lambda z: 0 if sil[z][0] - .15 <= m <= sil[z][1] + .15 else abs(m - sum(sil[z]) / 2)); alvo[c] = v
    for k in range(len(ini)):  # palavra que começa no silêncio começa quando a voz volta
        for s0, s1 in sil:
            if s0 <= ini[k] < s1 and s1 < fim[k]: ini[k] = s1
    ped, mapa, pos, novo = [], [(0.0, 0.0)], 0.0, 0.0
    for z, (s0, s1) in enumerate(sil):
        d = s1 - s0; fica = 0.02 if s0 == 0 else alvo.get(z, min(d, a.pausa))
        if abs(fica - d) < .02: continue
        h = min(fica, d) / 2; c0, c1 = s0 + h, s1 - h
        ped += [y[int(pos * 48000):int(c0 * 48000)], np.zeros(int(max(0, fica - d) * 48000), np.float32)]
        novo += c0 - pos; mapa.append((c0, novo)); novo += max(0, fica - d); mapa.append((c1 + 1e-6, novo)); pos = c1
    ped.append(y[int(pos * 48000):]); mapa.append((len(y) / 48000, novo + len(y) / 48000 - pos)); y = np.concatenate(ped)
    X, Y = zip(*mapa); ini = [float(np.interp(v, X, Y)) for v in ini]; fim = [float(np.interp(v, X, Y)) for v in fim]
tempos = []
for i, f in enumerate(fr):
    ks = [k for k, (q, _) in enumerate(esp) if q == i]
    tempos.append({"texto": f, "ini": round(ini[ks[0]], 3), "fim": round(fim[ks[-1]], 3),
                   "palavras": [{"p": esp[k][1], "ini": round(ini[k], 3), "fim": round(fim[k], 3)} for k in ks]})
dur = tempos[-1]["fim"] + a.cauda; n = int(dur * 48000); y = np.pad(y, (0, max(0, n - len(y))))[:n]
y = y / np.abs(y).max() * .9
with wave.open(f"{a.saida}/voz.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(48000); w.writeframes((y * 32767).astype("<i2").tobytes())
json.dump({"duracao": round(dur, 3), "frases": tempos}, open(f"{a.saida}/tempos.json", "w"), ensure_ascii=False, indent=1)
print(f"{len(fr)} frases, {len(E)} palavras, {dur:.1f} s, {len(E)/dur:.2f} palavras/s")
