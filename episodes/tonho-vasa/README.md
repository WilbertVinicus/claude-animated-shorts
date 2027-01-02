# Tonho e o Vasa (short de 45 s, 1080x1920)
Mundo 3D em three.js, personagens 2D em SVG, voz Piper `pt_BR-faber-medium` (dataset CC0), música e efeitos sintetizados.

1. `npm i` e `pip install piper-tts numpy scipy` (Playwright e ffmpeg já instalados)
2. Baixe `pt_BR-faber-medium.onnx` e `.onnx.json` (rhasspy/piper-voices) em `voice/`
3. `cp node_modules/@fontsource/montserrat/files/montserrat-latin-900-normal.woff2 f.woff2`
4. `python voice.py` (gera voice.wav e time.json), `python audio.py` (gera mix.wav)
5. `npx esbuild main.js --bundle --outfile=b.js`
6. Testar quadros: `node render.js stills 2,10,30`. Vídeo final: `bash go.sh`

Roteiro: `voice.py`. Cenas e câmera: `main.js`. Cenários: `world.js`. Elenco: `sprites.js`.
