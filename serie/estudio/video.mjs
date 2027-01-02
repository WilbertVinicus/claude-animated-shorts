// uso: node video.mjs 10,40,90        -> out/q/NNNN.jpg (quadros soltos)
//      node video.mjs todos [i n]     -> todos os quadros (parte i de n); pula os que já existem
import { createRequire } from 'module'; import { build } from 'esbuild'; import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [q = '0', i = '0', n = '1'] = process.argv.slice(2), todos = q === 'todos', dir = todos ? 'out/v' : 'out/q'; fs.mkdirSync(dir, { recursive: true });
const js = (await build({ entryPoints: ['src/video.js'], bundle: true, write: false, format: 'iife', loader: { '.json': 'json' } })).outputFiles[0].text;
const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await br.newPage();
p.on('pageerror', e => console.log('ERRO', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text())); await p.setContent('<body></body>'); await p.addScriptTag({ content: js });
const { N, cortes } = await p.evaluate(() => window.info); if (i === '0') console.log(N, 'quadros; cortes', cortes.map(c => c.toFixed(2)).join(' '));
const falta = [...Array(N).keys()].filter(f => !fs.existsSync(`${dir}/${String(f).padStart(4, "0")}.jpg`)), fs_ = todos ? falta.slice(Math.floor(falta.length * i / n), Math.floor(falta.length * (+i + 1) / n)) : q.split(',').map(Number), t0 = Date.now(); let feitos = 0;
for (const f of fs_) { const a = `${dir}/${String(f).padStart(4, '0')}.jpg`; if (todos && fs.existsSync(a)) continue; const d = await p.evaluate(f => window.quadro(f), f); fs.writeFileSync(a + '.tmp', Buffer.from(d.split(',')[1], 'base64')); fs.renameSync(a + '.tmp', a); feitos++; }
console.log(`parte ${i}: ${feitos} quadros, ${((Date.now() - t0) / 1000 / Math.max(1, feitos)).toFixed(2)}s/quadro`); await br.close();
