// Motor 2D: boneco articulado, câmera, transições, borrão por subquadros, legenda e acabamento.
export const W = 1080, H = 1920, FPS = 30, TINTA = '#2b2f45';
export const lim = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const suave = x => (x = lim(x)) * x * x * (x * (6 * x - 15) + 10);
export const sai = x => 1 - Math.pow(1 - lim(x), 4);
export const mola = x => (x = lim(x), 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2)); // passa do ponto e volta
export const mix = (a, b, k) => a + (b - a) * k;
/** Valor animado: chave(t, [[0, 10], [1.2, 50, mola]]) */
export function chave(t, ks) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) if (t < ks[i][0])
    return mix(ks[i - 1][1], ks[i][1], (ks[i][2] || suave)((t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0])));
  return ks[ks.length - 1][1];
}
export const emSombra = () => !!SIL;
let SIL = null; // quando definido, tudo é pintado com esta cor (sombra)
const cor = c => SIL || c;
let LUXO = 0; // ep.luxo = 1 liga sombra suave no rosto e no pescoço
let AGORA = 0, DURA = 1e9; // relógio do filme, para o que se mexe sozinho
export const agora = () => AGORA;
/** Força do balanço automático: zero nas pontas, para o último quadro casar com o primeiro. */
const solta = () => lim(Math.min(AGORA / .4, (DURA - AGORA) / .4));
export function forma(c, fazer, preench, traco = 9, corTraco = TINTA) {
  c.beginPath(); fazer(c); if (preench) { c.fillStyle = cor(preench); c.fill(); }
  if (traco) { c.lineWidth = traco; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = cor(corTraco); c.stroke(); }
}
export const circ = (c, x, y, r, f, tr) => forma(c, k => k.arc(x, y, Math.max(0, r), 0, 7), f, tr);
export const caixa = (c, x, y, w, h, r, f, tr) => forma(c, k => k.roundRect(x, y, w, h, r), f, tr);
export const cresce = x => (x = lim(x)) * x * x;
export const linha = (c, pts, l, f) => forma(c, k => pts.forEach((p, i) => i ? k.lineTo(...p) : k.moveTo(...p)), null, l, f);
const ponto = (x, y, ang, r) => [x + Math.sin(ang) * r, y + Math.cos(ang) * r]; // 0 = para baixo
function tubo(c, pts, l, f) { linha(c, pts, l + 17, TINTA); linha(c, pts, l, f); }

/** Boneco. A origem é o chão, entre os pés. Ângulos em radianos, 0 = membro para baixo, positivo = direita. */
export function boneco(c, v, p = {}) {
  p = { x: 0, y: 0, s: 1, rot: 0, incl: 0, cab: 0, olhar: [0, 0], boca: 'reta', olhos: 'abertos', sobr: 0,
    bE: [-.35, -.1], bD: [.35, .1], pE: [-.06, 0], pD: [.06, 0], mao: null, maoE: null, alc: 1, t: 0, vira: 1, ...p };
  if (p.t && !p.quieto) { // vida: peso, cabeça e braços nunca param de todo
    const f = (v.fase || 0) * 2.3, k = p.vida ?? 1, q = p.t; p.incl += Math.sin(q * 2.3 + f) * .03 * k; p.cab += Math.sin(q * 1.9 + f + 1) * .05 * k;
    if (p.alc < 1.5) { p.bE = [p.bE[0] + Math.sin(q * 2.6 + f) * .07 * k, p.bE[1] + Math.sin(q * 3.1 + f) * .1 * k]; p.bD = [p.bD[0] - Math.sin(q * 2.4 + f) * .07 * k, p.bD[1] + Math.cos(q * 2.9 + f) * .1 * k]; }
    if (p.olhar && !p.olhar[0] && !p.olhar[1]) p.olhar = [Math.round(Math.sin(q * 1.3 + f)) * .45, 0]; }
  const resp = Math.sin(p.t * 2.6) * 4;
  c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.scale(p.s * p.vira, p.s);
  if (p.costas === undefined && v.mochila && !SIL) for (const l of [-1, 1]) caixa(c, l * 92 - 34, -420, 68, 190, 26, v.mochila);
  const pes = [];
  for (const [lado, a] of [[-1, p.pE], [1, p.pD]]) { // pernas
    const q = [lado * 42, -215], j = ponto(...q, a[0], 100), f = ponto(...j, a[0] + a[1], 95);
    tubo(c, [q, j, f], 44, v.calca); pes.push([mix(j[0], f[0], .72), mix(j[1], f[1], .72), a[0] + a[1]]);
    forma(c, k => k.ellipse(f[0] + 8, f[1] + 8, 42, 22, (a[0] + a[1]) * -.6, 0, 7), v.sapato);
  }
  c.save(); c.translate(0, -215); c.rotate(p.incl);
  forma(c, k => { k.moveTo(-88, 10); k.bezierCurveTo(-112, -90, -98, -205, -52, -228 - resp);
    k.lineTo(52, -228 - resp); k.bezierCurveTo(98, -205, 112, -90, 88, 10); k.quadraticCurveTo(0, 42, -88, 10); }, v.roupa);
  if (!SIL) { // sombra em dois tons
    c.save(); c.clip(); c.fillStyle = 'rgba(40,35,80,.16)'; c.fillRect(-120, -70, 240, 130);
    if (v.detalhe) v.detalhe(c); if (LUXO) { c.fillStyle = 'rgba(50,20,70,.2)'; c.beginPath(); c.ellipse(0, -222, 96, 34, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,250,220,.16)'; c.beginPath(); c.ellipse(66, -150, 26, 90, .16, 0, 7); c.fill(); } c.restore();
  }
  const maos = [];
  for (const [lado, a] of [[-1, p.bE], [1, p.bD]]) { // braços
    const o = [lado * 74, -190 - resp], j = ponto(...o, a[0], 88 * p.alc), m = ponto(...j, a[0] + a[1], 80 * p.alc);
    if (p.alc > 1.5) { tubo(c, [o, j, m], 34, v.roupa); } else { tubo(c, [j, m], 34, v.pele); tubo(c, [o, j], 48, v.roupa); }
    if (!SIL && p.alc < 1.5) linha(c, [[mix(o[0], j[0], .3) - 8, mix(o[1], j[1], .3)], [mix(o[0], j[0], .75) - 8, mix(o[1], j[1], .75)]], 9, 'rgba(255,255,255,.3)');
    circ(c, m[0], m[1], 25, v.pele); maos.push([...m, a[0] + a[1]]);
  }
  if (v.mochila && !SIL) { if (p.costas) { caixa(c, -84, -218, 168, 200, 40, v.mochila); caixa(c, -56, -110, 112, 74, 20, v.mochila); } else for (const l of [-1, 1]) linha(c, [[l * 50, -222], [l * 56, -60]], 20, v.mochila); }
  c.translate(0, -238 - resp); c.rotate(p.cab); cabeca(c, v, p); c.restore();
  for (const [k, f] of [[1, p.tornD], [0, p.tornE]]) if (f) { c.save(); c.translate(pes[k][0], pes[k][1]); c.rotate(-pes[k][2]); f(c); c.restore(); }
  for (const [k, f] of [[1, p.mao], [0, p.maoE]]) if (f) { c.save(); c.translate(0, -215); c.rotate(p.incl); const m = maos[k]; c.translate(m[0], m[1]); c.rotate(-m[2]); f(c); c.restore(); }
  c.restore();
}
/** Cabeça sozinha (closes). Origem no pescoço. */
export function cabeca(c, v, p) {
  if (p.t && p.bE === undefined && !p.quieto) { const q = p.t + (v.fase || 0) * 2; c.rotate(Math.sin(q * 1.9) * .035); c.translate(0, Math.sin(q * 2.6) * 4); if (!p.olhar || (!p.olhar[0] && !p.olhar[1])) p = { ...p, olhar: [Math.round(Math.sin(q * 1.3)) * .4, 0] }; }
  p = { olhar: [0, 0], boca: 'reta', olhos: 'abertos', sobr: 0, t: 0, ...p };
  const y = -128; if (v.cabeloTras) v.cabeloTras(c, y, cor);
  for (const l of [-1, 1]) circ(c, l * 138, y + 14, 27, v.pele);
  forma(c, k => { k.moveTo(-138, y - 10); k.bezierCurveTo(-138, y - 170, 138, y - 170, 138, y - 10);
    k.bezierCurveTo(138, y + 105, 66, y + 140, 0, y + 140); k.bezierCurveTo(-66, y + 140, -138, y + 105, -138, y - 10); }, p.costas ? v.cabelo : v.pele);
  if (p.costas) { if (v.nuca) v.nuca(c, y); if (v.cabeloTras && !v.nuca) v.cabeloTras(c, y, cor); return; }
  if (!SIL) {
    if (LUXO) { c.save(); c.beginPath(); c.moveTo(-134, y - 10); c.bezierCurveTo(-134, y - 166, 134, y - 166, 134, y - 10); c.bezierCurveTo(134, y + 101, 64, y + 136, 0, y + 136); c.bezierCurveTo(-64, y + 136, -134, y + 101, -134, y - 10); c.clip(); c.fillStyle = 'rgba(70,20,70,.13)'; c.beginPath(); c.rect(-200, y - 200, 400, 400); c.ellipse(24, y - 16, 146, 138, 0, 0, 7); c.fill('evenodd'); if (v.cabeloFrente) { c.beginPath(); c.ellipse(0, y - 74, 150, 36, 0, 0, 7); c.fill(); } c.restore(); }
    c.fillStyle = 'rgba(240,90,80,.22)'; for (const l of [-1, 1]) { c.beginPath(); c.ellipse(l * 88, y + 62, 30, 19, 0, 0, 7); c.fill(); }
    if (v.sardas) { c.fillStyle = 'rgba(120,60,40,.55)'; for (const l of [-1, 1]) for (const [a, b] of [[66, 50], [84, 42], [98, 54]]) { c.beginPath(); c.arc(l * a, y + b, 4, 0, 7); c.fill(); } }
    const pisca = p.olhos === 'abertos' && ((p.t + (v.fase || 0)) % 2.7) > 2.58;
    for (const l of [-1, 1]) {
      const ex = l * 56, ey = y + 6;
      if (p.olhos === 'abertos' && !pisca) {
        forma(c, k => k.ellipse(ex, ey, 42, 49, 0, 0, 7), '#fffaf0', 7);
        const ix = ex + p.olhar[0] * 17, iy = ey + p.olhar[1] * 20, pq = p.susto ? .62 : 1;
        c.fillStyle = v.olho || '#7a4a24'; c.beginPath(); c.arc(ix, iy, 23 * pq, 0, 7); c.fill();
        c.fillStyle = TINTA; c.beginPath(); c.arc(ix, iy, 13 * pq, 0, 7); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(ix + 8 * pq, iy - 9 * pq, 7 * pq, 0, 7); c.fill();
        if (p.palpebra) { c.save(); c.beginPath(); c.ellipse(ex, ey, 42, 49, 0, 0, 7); c.clip(); c.fillStyle = v.pele; c.fillRect(ex - 46, ey - 54, 92, 103 * p.palpebra); linha(c, [[ex - 46, ey - 54 + 103 * p.palpebra], [ex + 46, ey - 54 + 103 * p.palpebra]], 7, TINTA); c.restore(); }
      } else forma(c, k => p.olhos === 'feliz' ? k.arc(ex, ey + 12, 28, Math.PI * 1.1, Math.PI * 1.9)
        : p.olhos === 'forca' ? (k.moveTo(ex + l * 24, ey - 20), k.lineTo(ex - l * 16, ey), k.lineTo(ex + l * 24, ey + 20)) : k.arc(ex, ey - 8, 30, .5, Math.PI - .5), null, 8);
      linha(c, [[ex - l * 26, y - 62 - p.sobr * 14 + l * 0], [ex + l * 26, y - 66 - p.sobr * 2]], 12, v.cabelo);
    }
    forma(c, k => k.arc(0, y + 48, 9, .3, Math.PI - .3), null, 6, 'rgba(150,70,50,.8)');
    const b = y + 88;
    if (p.boca === 'reta') linha(c, [[-24, b], [24, b]], 8, TINTA);
    if (p.boca === 'triste') forma(c, k => k.arc(0, b + 20, 26, Math.PI * 1.15, Math.PI * 1.85), null, 8);
    if (p.boca === 'sorriso') forma(c, k => k.arc(0, b - 18, 34, .35, Math.PI - .35), null, 8);
    if (p.boca === 'aflita') forma(c, k => { k.moveTo(-40, b); for (let i = 1; i < 9; i++) k.lineTo(-40 + i * 10, b + (i % 2 ? -8 : 8) + Math.sin(p.t * 22 + i) * 3); }, null, 8);
    if (p.boca === 'grito') { forma(c, k => { k.moveTo(-52, b - 22); k.quadraticCurveTo(0, b - 36, 52, b - 22); k.bezierCurveTo(60, b + 66, -60, b + 66, -52, b - 22); }, '#8c1f33', 8); c.save(); c.clip(); c.fillStyle = '#fff'; c.fillRect(-44, b - 34, 88, 20); c.fillStyle = '#ee6a70'; c.beginPath(); c.ellipse(0, b + 46, 34, 22, 0, 0, 7); c.fill(); c.restore(); }
    if (p.suor) { const q = p.t * .9 % 1; forma(c, k => { const X = 122, Y = y - 70 + q * 60; k.moveTo(X, Y - 26); k.quadraticCurveTo(X + 19, Y + 8, X, Y + 13); k.quadraticCurveTo(X - 19, Y + 8, X, Y - 26); }, '#9fdcf5', 6); }
    if (p.boca === 'o') forma(c, k => k.ellipse(0, b + 2, 17, 23, 0, 0, 7), '#8c1f33', 7);
    if (p.boca === 'aberta') { forma(c, k => { k.moveTo(-42, b - 14); k.quadraticCurveTo(0, b - 4, 42, b - 14); k.quadraticCurveTo(32, b + 42, 0, b + 42); k.quadraticCurveTo(-32, b + 42, -42, b - 14); }, '#8c1f33', 7);
      c.save(); c.clip(); c.fillStyle = '#fff'; c.fillRect(-32, b - 14, 64, 14); c.fillStyle = '#ee6a70'; c.beginPath(); c.arc(0, b + 44, 22, 0, 7); c.fill(); c.restore(); }
    if (p.lagrima) for (const l of [-1, 1]) { const q = ((p.t * .7 + (l > 0 ? .4 : 0)) % 1); c.globalAlpha *= 1; forma(c, k => { const Y = y + 40 + q * 70, X = l * 72; k.moveTo(X, Y - 20); k.quadraticCurveTo(X + 16, Y + 8, X, Y + 12); k.quadraticCurveTo(X - 16, Y + 8, X, Y - 20); }, '#9fdcf5', 5); }
    if (p.boca === 'dentes') { caixa(c, -34, b - 14, 68, 28, 10, '#fff', 7); for (const x of [-12, 12]) linha(c, [[x, b - 12], [x, b + 12]], 4, TINTA); }
  }
  if (v.cabeloFrente) v.cabeloFrente(c, y, cor);
}
const aux = {}; // telas auxiliares
export function tela(nome) { const k = aux[nome] ||= Object.assign(document.createElement('canvas'), { width: W, height: H }); return k; }
/** Desenha qualquer coisa como sombra chapada, sem somar transparência nas sobreposições. */
export function sombra(c, desenhar, { cor: q = '#2a2150', alfa = .42, desfoque = 0 } = {}) {
  const k = tela('sombra'), s = k.getContext('2d'); s.setTransform(1, 0, 0, 1, 0, 0); s.clearRect(0, 0, W, H);
  s.setTransform(c.getTransform()); SIL = q; try { desenhar(s); } finally { SIL = null; }
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha *= alfa; if (desfoque) c.filter = `blur(${desfoque}px)`; c.drawImage(k, 0, 0); c.restore();
}
/** Cenário parado: desenha uma vez, com margem para a câmera, e guarda. */
const cache = {}, M = 300;
const VIVOS = {};
/** O que se mexe em cada cenário: vivo('rua', (c, t) => ...). Desenhado logo depois do fundo parado. */
export const vivo = (nomes, f) => nomes.split(' ').forEach(n => VIVOS[n] = f);
export function fundo(c, nome, desenhar, desfoque = 0) {
  let k = cache[nome];
  if (!k) { k = cache[nome] = Object.assign(document.createElement('canvas'), { width: W + 2 * M, height: H + 2 * M });
    const b = document.createElement('canvas'); b.width = k.width; b.height = k.height; const g = b.getContext('2d'); g.translate(M, M); desenhar(g);
    const s = k.getContext('2d'); if (desfoque) s.filter = `blur(${desfoque}px)`; s.drawImage(b, 0, 0); }
  c.drawImage(k, -M, -M); if (VIVOS[nome]) { c.save(); VIVOS[nome](c, AGORA, desfoque); c.restore(); }
}
export function camera(c, { x = W / 2, y = H / 2, z = 1, rot = 0, mao = 1 }, d) { c.save(); const k = solta() * mao, g = AGORA; x += (Math.sin(g * 1.1) * 13 + Math.sin(g * 2.7) * 4) * k; y += (Math.cos(g * .9) * 11 + Math.sin(g * 2.3) * 4) * k; rot += Math.sin(g * .8) * .007 * k; z *= 1 + (.012 + Math.sin(g * 1.3) * .008) * k; c.translate(W / 2, H / 2); c.rotate(rot); c.scale(z, z); c.translate(-x, -y); d(c); c.restore(); }
export function onomatopeia(c, txt, x, y, t, tam = 110, rot = -.1) {
  if (t < 0 || t > .75) return; c.save(); c.translate(x, y - t * 30); c.rotate(rot); const s = mola(t / .16); c.scale(s, s); c.globalAlpha *= 1 - suave((t - .5) / .25);
  c.font = `${tam}px Legenda`; c.textAlign = 'center'; c.lineJoin = 'round'; c.lineWidth = tam * .24; c.strokeStyle = TINTA; c.strokeText(txt, 0, 0); c.fillStyle = '#fff3c4'; c.fillText(txt, 0, 0); c.restore();
}
/** Escurece tudo menos o que furo(c) pintar. A luz ganha um tom quente. */
export function escuro(c, alfa, furo, { cor: q = '#090719', luz = 'rgba(255,214,110,.30)', borda = 26 } = {}) {
  const k = tela('escuro'), s = k.getContext('2d'); s.setTransform(1, 0, 0, 1, 0, 0); s.globalCompositeOperation = 'source-over'; s.filter = 'none'; s.fillStyle = q; s.fillRect(0, 0, W, H);
  if (furo) { s.globalCompositeOperation = 'destination-out'; s.filter = `blur(${borda}px)`; s.fillStyle = '#000'; s.setTransform(c.getTransform()); furo(s); }
  c.save(); if (furo && luz) { c.fillStyle = luz; furo(c); } c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = alfa; c.drawImage(k, 0, 0); c.restore();
}
export function tinge(c, q, modo = 'multiply') { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = modo; c.fillStyle = q; c.fillRect(0, 0, W, H); c.restore(); }
export function texto(c, s, x, y, tam, f = '#fff3c4', tr = TINTA, al = 'center') { c.font = `${tam}px Legenda`; c.textAlign = al; c.textBaseline = 'middle'; c.lineJoin = 'round'; if (tr) { c.lineWidth = tam * .22; c.strokeStyle = tr; c.strokeText(s, x, y); } c.fillStyle = f; c.fillText(s, x, y); }
function grupos(fs) { // legenda: até 3 palavras ou 20 letras, quebrando na pontuação
  const g = []; for (const f of fs) { let a = []; const fecha = () => { if (a.length) g.push(a); a = []; };
    for (const p of f.palavras) { if (a.length && (a.length === 3 || [...a, p].map(x => x.p).join(' ').length > 20)) fecha(); a.push(p); if (/[,.:!?]["”]?$/.test(p.p)) fecha(); } fecha(); }
  return g;
}
function legenda(c, gs, t) {
  const i = gs.findIndex((g, i) => t >= g[0].ini - .03 && t < Math.min(g[g.length - 1].fim + .14, gs[i + 1] ? gs[i + 1][0].ini - .03 : 1e9)); if (i < 0) return;
  const g = gs[i]; c.save(); c.font = '74px Legenda'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  const e = 20, ls = g.map(p => c.measureText(p.p).width), tot = ls.reduce((a, b) => a + b, 0) + e * (g.length - 1);
  const z = Math.min(1, 960 / tot) * mix(.88, 1, mola((t - g[0].ini + .03) / .13)); c.translate(W / 2, 1560); c.scale(z, z); let x = -tot / 2;
  c.lineWidth = 20; c.strokeStyle = TINTA; g.forEach((p, k) => { c.strokeText(p.p, x, 0); x += ls[k] + e; }); x = -tot / 2;
  const atual = g.findLastIndex(p => t >= p.ini - .03); g.forEach((p, k) => { c.fillStyle = k === atual ? '#ffdc4a' : '#fffdf6'; c.fillText(p.p, x, 0); x += ls[k] + e; }); c.restore();
}
function papel() { // granulado + vinheta
  const k = document.createElement('canvas'); k.width = W; k.height = H; const c = k.getContext('2d'), d = c.createImageData(W, H); let s = 9;
  for (let i = 0; i < d.data.length; i += 4) { s = (s * 1103515245 + 12345) & 0x7fffffff; const v = (s >> 16) & 1 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = (s >> 18) % 13; }
  c.putImageData(d, 0, 0); const g = c.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .66); g.addColorStop(0, 'rgba(30,20,60,0)'); g.addColorStop(1, 'rgba(30,20,60,.34)'); c.fillStyle = g; c.fillRect(0, 0, W, H); return k;
}
/** T(1,'casca') = instante em que a palavra começa na frase 1 (contando do zero). */
export const Tf = f => TEMPOS.frases[f].fim;
export const T = (f, palavra) => { const F = TEMPOS.frases[f]; if (!F) throw new Error(`frase ${f} não existe`); if (!palavra) return F.ini;
  const n = s => s.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, ''), p = F.palavras.find(p => n(p.p) === n(palavra)); if (!p) throw new Error(`"${palavra}" não está em "${F.texto}"`); return p.ini; };
export function preparar(cv, ep, tempos) {
  const dur = tempos.duracao, cenas = ep.cenas(dur), N = Math.round(dur * FPS), gs = grupos(tempos.frases), tx = papel(), MT = .16;
  cenas.forEach((s, i) => { s.fim = cenas[i + 1]?.ini ?? dur; if (s.fim <= s.ini) throw new Error(`cena ${i} fora de ordem`); });
  const a = tela('soma'), fim = cv.getContext('2d');
  const pinta = (c, s, t) => { c.save(); s.desenha(c, t - s.ini, t, s.fim - s.ini); c.restore(); };
  DURA = dur; LUXO = ep.luxo ? 1 : 0;
  function mundo(c, t) { AGORA = t; cena(c, t); for (const s of cenas) if (s.leva) { const [a, b] = s.levaT || [.35, .35]; if (t > s.ini - a && t < s.ini + b) { c.setTransform(1, 0, 0, 1, 0, 0); c.save(); s.leva(c, (t - s.ini + a) / (a + b), t); c.restore(); } } }
  function cena(c, t) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    let i = cenas.findLastIndex(s => t >= s.ini); if (i < 0) i = 0;
    for (const j of [i, i + 1]) { const s = cenas[j]; if (!(j > 0) || !s?.entra || Math.abs(t - s.ini) >= MT) continue;
      const u = (t - s.ini + MT) / (2 * MT), k = suave(u), d = s.sentido || 1, vert = s.entra === 'vertical';
      if (s.entra === 'chicote' || vert) {
        for (const [q, desl] of [[cenas[j - 1], -k], [s, 1 - k]]) { c.save(); vert ? c.translate(0, desl * H * d) : c.translate(desl * W * d, 0); c.beginPath(); c.rect(0, 0, W, H); c.clip(); pinta(c, q, t); c.restore(); }
      } else if (s.entra === 'mergulho') { // entra dentro de um ponto da cena anterior
        const [px, py] = s.ponto || [W / 2, H / 2], z = u < .5 ? 1 + cresce(u * 2) * 5 : mix(1.7, 1, sai(u * 2 - 1));
        c.save(); c.translate(u < .5 ? px : W / 2, u < .5 ? py : H / 2); c.scale(z, z); c.translate(-(u < .5 ? px : W / 2), -(u < .5 ? py : H / 2)); pinta(c, u < .5 ? cenas[j - 1] : s, t); c.restore();
      } else if (s.entra === 'flash') { pinta(c, u < .5 ? cenas[j - 1] : s, t); c.fillStyle = s.corFlash || '#fffbe8'; c.globalAlpha = 1 - Math.abs(2 * u - 1); c.fillRect(0, 0, W, H); c.globalAlpha = 1;
      } else if (s.entra === 'ponte') { pinta(c, u < .5 ? cenas[j - 1] : s, t); c.save(); s.ponte(c, u); c.restore(); } // um objeto cobre a tela no meio
      return; }
    pinta(c, cenas[i], t);
  }
  const rapido = t => cenas.some((s, i) => i && ['chicote', 'vertical', 'mergulho', 'ponte'].includes(s.entra) && Math.abs(t - s.ini) < MT + .02) || (ep.borrao || (() => []))().some(([x, y]) => t >= x && t <= y);
  function quadro(f, sub) {
    const t = f / FPS, n = sub || (rapido(t) ? 12 : 1), ac = a.getContext('2d'), k = tela('mundo'), kc = k.getContext('2d');
    for (let i = 0; i < n; i++) { mundo(kc, Math.min(t + i / n * .6 / FPS, dur)); ac.globalAlpha = 1 / (i + 1); ac.drawImage(k, 0, 0); }
    fim.setTransform(1, 0, 0, 1, 0, 0); fim.globalAlpha = 1; fim.drawImage(a, 0, 0); if (ep.sobre) { fim.save(); ep.sobre(fim, t); fim.restore(); } fim.drawImage(tx, 0, 0); legenda(fim, gs, t);
  }
  const meus = ep.eventos?.() || []; let ult = -99, nAr = 0; // transição quase sempre muda: um sopro macio de vez em quando, nunca junto de outro efeito
  const ares = cenas.filter((s, i) => { if (!i || s.som === null || !['chicote', 'vertical', 'mergulho', 'ponte'].includes(s.entra)) return false;
    if (s.som) return true; if (s.leva || s.ini - ult < 7 || meus.some(e => e.som !== 'tic' && Math.abs(e.t - s.ini) < .35)) return false; ult = s.ini; return true; })
    .map(s => ({ t: s.ini - .3, som: s.som || 'ar' + (nAr++ % 3 + 1) }));
  const ev = [...ares, ...meus].sort((x, y) => x.t - y.t);
  return { quadro, info: { quadros: N, eventos: ev, trilha: ep.trilha?.() || [{ ini: 0, modo: 'leve' }] } };
}
