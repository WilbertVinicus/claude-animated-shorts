// uso: node render.mjs [cozinha corpo rostos]  -> out/<cena>.png
import { createRequire } from 'module'; import { build } from 'esbuild'; import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const cenas = process.argv.slice(2); if (!cenas.length) cenas.push('cozinha', 'corpo', 'rostos');
fs.mkdirSync('out', { recursive: true });
const js = (await build({ entryPoints: ['src/main.js'], bundle: true, write: false, format: 'iife' })).outputFiles[0].text;
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await Promise.all(cenas.map(async n => {
  const t = Date.now(), p = await br.newPage(); p.setDefaultTimeout(110000);
  p.on('pageerror', e => console.log(n, 'ERRO', e.message)); p.on('console', m => m.type() === 'error' && console.log(n, m.text()));
  await p.setContent('<body style="margin:0"></body>'); await p.addScriptTag({ content: js });
  const d = await p.evaluate(n => window.cena(n), n); fs.writeFileSync(`out/${n}.png`, Buffer.from(d.split(',')[1], 'base64'));
  console.log(n, (Date.now() - t) / 1000 + 's');
}));
await br.close();
