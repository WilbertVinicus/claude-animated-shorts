#!/usr/bin/env python3
"""Mede o ritmo de um roteiro. Uso: checar_roteiro.py arquivo.md [...]"""
import re, sys

PPS = 3.3  # palavras por segundo dos vídeos de referência


def narracao(caminho):
    txt = open(caminho, encoding="utf-8").read()
    m = re.search(r"^## Narração\s*\n(.*?)(?=^## |\Z)", txt, re.S | re.M)
    if not m:
        sys.exit(f"{caminho}: falta a seção '## Narração'")
    return [l.strip() for l in m.group(1).splitlines() if l.strip()]


def frases(texto):
    return [f for f in re.split(r"(?<=[.!?])[\"”]?\s+", texto) if re.search(r"\w", f)]


def checar(caminho):
    linhas = narracao(caminho)
    txt = " ".join(linhas)
    fr = [len(f.split()) for f in frases(txt)]
    n, abre = len(txt.split()), len(frases(txt)[0].split())
    curtas = 100 * sum(x <= 4 for x in fr) / len(fr)
    itens = [
        (380 <= n <= 490, f"{n} palavras, ~{n / PPS:.0f} s (alvo 380-490)"),
        (abre <= 14, f"primeira frase com {abre} palavras (até 14)"),
        (bool(re.match(r"(Nest|Ness)[ea]s? ", txt)), "abre com 'Nesta/Neste ...'"),
        (max(fr) <= 26, f"maior frase com {max(fr)} palavras (até 26)"),
        (True, f"{curtas:.0f}% de frases curtas (mistério 30-50%, aventura 5-15%)"),
        (not re.search(r"\d", txt), "sem algarismos na narração"),
        (not re.search(r"de repente|mal sabia|moral da história|se inscrev", txt, re.I), "sem clichê proibido"),
    ]
    print(caminho)
    for ok, msg in itens:
        print("  ok  " if ok else "  FALHA", msg)
    return all(ok for ok, _ in itens)


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    sys.exit(0 if all([checar(a) for a in sys.argv[1:]]) else 1)
