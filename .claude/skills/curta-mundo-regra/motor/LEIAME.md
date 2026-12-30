# Motor

Precisa de Node com Playwright/Chromium, ffmpeg e Python 3 com `numpy`. Para gerar voz, também `piper-tts`.

```bash
cd .claude/skills/curta-mundo-regra/motor
python3 checar_roteiro.py ../roteiros/01-a-sombra.md

# voz (uma vez): baixe pt_BR-faber-medium.onnx e o .onnx.json de
# https://huggingface.co/rhasspy/piper-voices (pasta pt/pt_BR/faber/medium) para fora do repositório
python3 voz.py ../roteiros/01-a-sombra.md meu-video --modelo /caminho/pt_BR-faber-medium.onnx

node render.mjs exemplo --quadros 0,24,150     # só imagens, em exemplo/saida/q
node render.mjs exemplo                        # vídeo completo, em exemplo/saida/video.mp4
```

`PYTHON=/caminho/python` escolhe o Python usado no som. Confira a licença da voz antes de monetizar.

| Arquivo | Função |
|---|---|
| `checar_roteiro.py` | mede tamanho e ritmo do roteiro |
| `voz.py` | narração + `tempos.json` (palavra a palavra, estimado; erro mediano de 0,12 s no exemplo) |
| `motor.js` | boneco, sombra, câmera, chicote, borrão, legenda, papel |
| `som.py` | efeitos e música próprios, mistura em -14 LUFS |
| `render.mjs` | abre o palco, grava os quadros e monta o MP4 |
| `exemplo/episodio.js` | abertura de "A sombra", 21 s em loop: use como modelo |

## Um vídeo novo
`episodio.js` exporta `cenas()`, `eventos()` e, se precisar, `borrao()`.
- Cena: `{ ini, desenha(c, t, tGlobal, duracao), entra: 'chicote', sentido: -1 }`. Sem `entra`, corte seco.
- Tempo sempre por palavra: `T(1, 'desvia')` é a frase 1 do `tempos.json`, contando do zero. Uma linha
  do roteiro com duas frases vira duas entradas.
- Personagem é um objeto de cores com `cabeloFrente`, `cabeloTras` e `detalhe`. Teste a silhueta com `sombra()`.
- Mantenha o que importa acima de y = 1480: a legenda fica em 1560.
- Para o loop, a última cena termina desenhando a primeira com `t = 0`.

## Gravação própria
Coloque `voz.wav` (mono, 16 bits) na pasta e faça um `tempos.json` com a mesma forma do exemplo.
