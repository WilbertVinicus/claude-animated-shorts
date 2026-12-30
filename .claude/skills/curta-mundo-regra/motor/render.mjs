// Uso: node render.mjs PASTA_DO_EPISODIO [--quadros 0,45,90] [--abas 4] [--so-som] [--ate SEGUNDOS] [--saida video.mp4]
// Sem --quadros: escreve eventos.json, chama som.py e gera o MP4 completo.
import { createRequire } from 'module';
import { spawnSync } from 'child_process';
import fs from 'fs'; import http from 'http'; import path from 'path'; import { fileURLToPath } from 'url';
let chromium;
try { ({ chromium } = createRequire(import.meta.url)('playwright')); }
catch { const g = spawnSync('npm', ['root', '-g']).stdout.toString().trim(); ({ chromium } = createRequire(g + '/')('playwright')); }
const AQUI = path.dirname(fileURLToPath(import.meta.url)), args = process.argv.slice(2);
const op = (n, d) => { const i = args.indexOf('--' + n); return i < 0 ? d : args[i + 1]; };
if (!args[0]) { console.error('faltou a pasta do episódio'); process.exit(1); }
const pasta = path.resolve(args[0]), ep = path.relative(AQUI, pasta), sai = path.join(pasta, 'saida');
if (ep.startsWith('..')) { console.error('a pasta do episódio precisa ficar dentro de motor/'); process.exit(1); }
fs.rmSync(path.join(sai, 'q'), { recursive: true, force: true }); fs.mkdirSync(path.join(sai, 'q'), { recursive: true });
const TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => {
  const f = path.join(AQUI, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(AQUI + path.sep) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TIPO[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(o => srv.listen(0, '127.0.0.1', o));
const nav = await chromium.launch();
const abrir = async () => {
  const p = await nav.newPage();
  await p.goto(`http://127.0.0.1:${srv.address().port}/palco.html?ep=${ep}`);
  await p.waitForFunction('window.PRONTO||window.ERRO'); const e = await p.evaluate('window.ERRO'); if (e) throw new Error(e); return p;
};
const p0 = await abrir(), info = await p0.evaluate('INFO');
const soSom = args.includes('--so-som');
const lista = soSom ? [0] : op('quadros') ? op('quadros').split(',').map(Number) : [...Array(op('ate') ? Math.min(info.quadros, Math.round(op('ate') * 30)) : info.quadros).keys()];
const abas = [p0]; while (abas.length < Math.min(+op('abas', 4), lista.length)) abas.push(await abrir());
let i = 0; const t0 = Date.now();
await Promise.all(abas.map(async p => { while (i < lista.length) {
  const k = lista[i++]; const b = await p.evaluate(k => { quadro(k); return document.getElementById('c').toDataURL('image/jpeg', .93); }, k);
  fs.writeFileSync(path.join(sai, 'q', String(k).padStart(5, '0') + '.jpg'), Buffer.from(b.split(',')[1], 'base64')); } }));
await nav.close(); srv.close();
console.log(`${lista.length} quadros em ${((Date.now() - t0) / 1000).toFixed(0)} s`);
if (!op('quadros')) {
  fs.writeFileSync(path.join(pasta, 'eventos.json'), JSON.stringify(info.eventos, null, 1));
  fs.writeFileSync(path.join(pasta, 'trilha.json'), JSON.stringify(info.trilha));
  const rodar = (c, a) => { const r = spawnSync(c, a, { stdio: 'inherit' }); if (r.status !== 0) process.exit(r.status || 1); };
  rodar(process.env.PYTHON || 'python3', [path.join(AQUI, 'som.py'), pasta]);
  if (soSom) process.exit(0);
  const v = op('saida', path.join(sai, 'video.mp4'));
  rodar('ffmpeg', ['-v', 'error', '-y', '-framerate', '30', '-i', path.join(sai, 'q', '%05d.jpg'), '-i', path.join(pasta, 'mix.wav'),
    '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', v]);
  console.log(v);
}
