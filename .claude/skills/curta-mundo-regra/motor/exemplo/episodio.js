// Exemplo: abertura de "A sombra" (roteiros/01-a-sombra.md), fechada em loop. Curta avulso, não é série.
import { W, H, TINTA, lim, suave, sai, mola, mix, chave, forma, circ, caixa, linha, boneco, cabeca, sombra, fundo, camera, onomatopeia, T } from '../motor.js';

// ---------- elenco (só atores deste vídeo) ----------
const BIA = { pele: '#b87750', cabelo: '#3b2234', roupa: '#f2b13c', calca: '#c9573f', sapato: '#fff3dc', olho: '#6b3f1d', sardas: true,
  cabeloTras: (c, y) => { // rabo de cavalo alto, de lado, com ponta: silhueta própria
    forma(c, k => { k.moveTo(40, y - 120); k.bezierCurveTo(90, y - 300, 270, y - 270, 262, y - 110); k.bezierCurveTo(262, y - 30, 226, y + 10, 246, y + 62); k.bezierCurveTo(168, y + 40, 150, y - 40, 150, y - 90); k.closePath(); }, '#3b2234', 9);
    forma(c, k => { k.moveTo(150, y - 190); k.quadraticCurveTo(222, y - 180, 212, y - 60); }, null, 7, '#6a4459'); },
  cabeloFrente: (c, y, q) => { forma(c, k => { k.moveTo(-140, y - 14); k.bezierCurveTo(-146, y - 176, 146, y - 176, 140, y - 14); k.quadraticCurveTo(118, y - 74, 74, y - 88); k.quadraticCurveTo(36, y - 70, 0, y - 92); k.quadraticCurveTo(-36, y - 70, -74, y - 88); k.quadraticCurveTo(-118, y - 74, -140, y - 14); }, '#3b2234', 9);
    caixa(c, 66, y - 158, 60, 34, 14, '#ff7a6b', 8); },
  detalhe: c => { c.fillStyle = '#fff3dc'; c.fillRect(-120, -128, 240, 16); c.fillRect(-120, -100, 240, 16); } };
const BIA_PIJAMA = { ...BIA, roupa: '#9d8be0', calca: '#8674cf', sapato: '#ffb3a7', detalhe: c => { c.fillStyle = '#ffe48a'; for (const [x, y] of [[-46, -160], [30, -130], [-20, -80], [50, -50], [-60, -30]]) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); } } };
const NICO = { pele: '#f0bf98', cabelo: '#c96a2b', roupa: '#7a5cc0', calca: '#3f5d8a', sapato: '#e8574a', olho: '#3c7a4e', fase: 1.1,
  cabeloFrente: (c, y) => { forma(c, k => { k.moveTo(-142, y - 20); k.bezierCurveTo(-150, y - 160, 150, y - 160, 142, y - 20); k.quadraticCurveTo(0, y - 74, -142, y - 20); }, '#e8574a', 9); caixa(c, -30, y - 82, 200, 34, 17, '#b93c37', 9); } };
const ABILIO = { pele: '#e2a27a', cabelo: '#efe7dc', roupa: '#fff6ea', calca: '#59739c', sapato: '#6a4438', olho: '#3f6aa8', fase: .5,
  cabeloFrente: (c, y) => {
    forma(c, k => { k.moveTo(-140, y - 20); k.bezierCurveTo(-160, y + 215, 160, y + 215, 140, y - 20); k.bezierCurveTo(116, y + 40, 90, y + 66, 58, y + 62); k.bezierCurveTo(76, y + 150, -76, y + 150, -58, y + 62); k.bezierCurveTo(-90, y + 66, -116, y + 40, -140, y - 20); }, '#efe7dc', 9);
    forma(c, k => { k.moveTo(-140, y - 60); k.bezierCurveTo(-190, y - 200, 120, y - 250, 176, y - 130); k.quadraticCurveTo(170, y - 70, 130, y - 62); k.closePath(); }, '#f08aa5', 9); circ(c, 20, y - 208, 20, '#f08aa5', 8); },
  detalhe: c => { c.fillStyle = '#f08aa5'; c.fillRect(-60, -170, 120, 200); } };

// ---------- cenários ----------
const degrade = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
const CHAO = 1420;
function rua(c, paleta) {
  c.fillStyle = degrade(c, 0, 1400, paleta[0], paleta[1]); c.fillRect(-300, -300, 1700, 2500);
  caixa(c, -260, 130, 1600, CHAO - 130, 0, paleta[2], 0);
  c.fillStyle = 'rgba(120,60,40,.13)'; for (let i = 0; i < 46; i++) { const l = i % 12, x = (i * 397) % 1500 - 230; c.beginPath(); c.roundRect(x, 190 + l * 100, 92, 34, 8); c.fill(); }
  linha(c, [[-300, 130], [1400, 130]], 9, TINTA);
  caixa(c, -260, 84, 1600, 50, 6, paleta[3]);
  c.fillStyle = degrade(c, CHAO, 2100, paleta[4], paleta[5]); c.fillRect(-300, CHAO, 1700, 900);
  caixa(c, -260, CHAO - 44, 1600, 44, 0, paleta[3], 8);
  for (let i = -3; i < 9; i++) linha(c, [[i * 190, CHAO], [W / 2 + (i * 190 - W / 2) * 1.7, 2200]], 5, 'rgba(70,40,60,.22)');
  linha(c, [[-300, 1600], [1400, 1600]], 5, 'rgba(70,40,60,.22)');
}
const TARDE = ['#7cc6e8', '#ffe2ae', '#ffc987', '#e98f5c', '#e6b98c', '#b9806b'], ROSA = ['#7cc6e8', '#d7f0ee', '#f7b0a2', '#d9776e', '#e8cfa8', '#b99a86'], VERDE = ['#7cc6e8', '#d7f0ee', '#a9d6b0', '#5f9f86', '#e8cfa8', '#b99a86'];
function vaso(c, x, y) { for (const a of [-.7, -.2, .3, .8]) forma(c, k => k.ellipse(x + Math.sin(a) * 60, y - 170 - Math.cos(a) * 40, 28, 74, a, 0, 7), '#4f9a69', 8); forma(c, k => { k.moveTo(x - 70, y - 120); k.lineTo(x + 70, y - 120); k.lineTo(x + 48, y); k.lineTo(x - 48, y); k.closePath(); }, '#c9573f', 9); }
function banana(c, x, y, r = 0) { c.save(); c.translate(x, y); c.rotate(r); for (const a of [-1.25, 0, 1.25]) { c.save(); c.rotate(a); forma(c, k => { k.moveTo(-14, -34); k.quadraticCurveTo(-34, 20, 0, 58); k.quadraticCurveTo(34, 20, 14, -34); }, '#ffd84d', 8); c.restore(); } caixa(c, -11, -66, 22, 40, 8, '#c99a2e', 7); c.restore(); }
/** Sombra na parede: o mesmo boneco, maior e deslocado, em outra pose. */
const naParede = (c, v, p, dx = 170, s = 1.22, alfa = .44) => sombra(c, k => boneco(k, v, { ...p, x: p.x + dx, y: p.y - 60, s: (p.s || 1) * s }), { alfa });
const noChao = (c, x, y, l = 130) => { c.fillStyle = 'rgba(50,25,70,.3)'; c.beginPath(); c.ellipse(x, y + 14, l, 26, 0, 0, 7); c.fill(); };
const anda = (t, v = 9) => ({ pE: [Math.sin(t * v) * .5, -Math.max(0, Math.cos(t * v)) * .6], pD: [-Math.sin(t * v) * .5, -Math.max(0, -Math.cos(t * v)) * .6], bE: [-.2 - Math.sin(t * v) * .5, .35], bD: [.2 + Math.sin(t * v) * .5, .35] });

// ---------- cenas ----------
function cenaA(c, t) { // a sombra cai, a dona não
  camera(c, { z: 1 + t * .035, y: 960 + t * 8 }, c => {
    fundo(c, 'tarde', g => { rua(g, TARDE); vaso(g, 90, CHAO + 40); });
    const q = t - .35, cai = chave(q, [[0, 0], [.22, .2], [.62, 1.5, x => x * x], [.76, 1.38, sai], [.9, 1.5]]), pulo = chave(q, [[0, 0], [.3, 120, sai], [.62, 0, x => x * x]]);
    const agita = q > 0 && q < .65 ? Math.sin(t * 40) * .4 : 0;
    naParede(c, BIA, { x: 420 - cai * 310, y: 1500 - pulo, s: 1.42, rot: cai, bE: [-.4 - cai * 1.2 + agita, -.4], bD: [.4 + cai * 1.2 - agita, .4], pE: [-.1 - cai * .9, -.2], pD: [.1 - cai * .6, .3 * cai], t }, 230, 1.2 - cai * .17);
    if (q > .1) sombra(c, k => banana(k, chave(q, [[.1, 600], [.9, 900, sai]]), chave(q, [[.1, 1370], [.45, 760, sai], [.95, 1330, x => x * x]]), q * 9), { alfa: .44 });
    noChao(c, 330, 1580, 170);
    const viu = suave((t - 1.05) / .2);
    boneco(c, BIA, { x: 330, y: 1580, s: 1.42, t, olhar: [viu, -.1 * viu], cab: viu * .1, sobr: viu, boca: t > 1.1 ? 'o' : 'reta', bE: [-.35, -.1 - viu * .5], bD: [.35, .1 + viu * .4] });
  });
  onomatopeia(c, 'PLOFT!', 760, 560, t - .98, 120, .1);
}
function cenaB(c, t, g) { // anda e desvia
  const tv = T(1, 'desvia') - T(1), x = chave(t, [[0, 40], [tv, 380], [tv + .45, 760], [2.2, 960]]), alto = chave(t, [[tv - .05, 0], [tv + .2, 150, sai], [tv + .45, 0, x => x * x]]), ar = alto > 4;
  camera(c, { x: mix(480, 580, t / 2), z: 1.06, y: 1150 }, c => {
    fundo(c, 'rosa', k => { rua(k, ROSA); vaso(k, 1000, CHAO + 40); });
    const ps = ar ? { pE: [-.9, .5], pD: [1.0, -.4], bE: [-1.5, -.3], bD: [1.5, .3] } : anda(t);
    naParede(c, BIA, { x: x + 190, y: 1480, s: 1.05, ...anda(t + .3), t }, 170, 1.12, .36);
    noChao(c, 570, 1590, 80); banana(c, 570, 1562, .15);
    noChao(c, x, 1580, 130 - alto * .3); boneco(c, BIA, { x, y: 1580 - alto, s: 1.25, t, ...ps, incl: .06, olhar: [.7, .4], boca: 'sorriso', sobr: .4 });
  });
}
function cenaC(c, t) { // espirro
  const te = T(2, 'espirra') - T(2), tl = T(2, 'pega') - T(2), tf = 1.62, esp = q => chave(t - q, [[-.25, 0], [-.04, -.22], [.05, .42, sai], [.4, 0]]);
  camera(c, { z: 1.04 + t * .02 }, c => {
    fundo(c, 'verde', k => rua(k, VERDE));
    const a = esp(te), b = esp(tf), pega = mola((t - tl) / .25) * (t > tl);
    naParede(c, NICO, { x: 340, y: 1520, s: 1.4, incl: a, cab: a * .6, bD: [.4 + Math.abs(a), .6], t }, 300, 1.15);
    noChao(c, 330, 1590, 170);
    boneco(c, NICO, { x: 330, y: 1590, s: 1.4, t, incl: b, cab: b * .5, olhar: [t < tl ? .9 : 0, 0], olhos: t > tf - .2 ? 'forca' : 'abertos', boca: t > tf ? 'aberta' : t > te ? 'o' : 'reta', bD: [mix(.35, 1.0, pega), mix(.1, 1.75, pega)],
      mao: pega ? k => { k.scale(pega, pega); forma(k, q => { q.moveTo(-70, -40); q.quadraticCurveTo(0, -70, 70, -36); q.lineTo(56, 60); q.quadraticCurveTo(0, 34, -56, 66); q.closePath(); }, '#fffdf6', 8); } : null });
    if (t > te && t < te + .5) { const q = t - te; c.fillStyle = `rgba(42,33,80,${.5 * (1 - q * 2)})`; for (let i = 0; i < 9; i++) { const an = -.7 + i * .17, r = 60 + sai(q * 2) * (260 + i % 3 * 50); c.beginPath(); c.arc(800 + Math.cos(an) * r, 720 + Math.sin(an) * r, 18, 0, 7); c.fill(); } }
  });
  onomatopeia(c, 'atchim', 800, 420, t - te, 84, .08); onomatopeia(c, 'ATCHIM!', 400, 380, t - tf, 110, -.08);
}
function cenaD(c, t) { // ninguém leva susto
  const tb = .28, p = chave(t, [[tb, 0], [tb + .16, 1, mola]]);
  camera(c, { z: 1.08 + t * .03, x: 560 }, c => {
    fundo(c, 'tarde2', k => { rua(k, ROSA); });
    boneco(c, NICO, { x: 800, y: 1760 - p * 260, s: 1.2, t, boca: 'aberta', sobr: -1, bE: [-2.5, .4], bD: [2.5, -.4], incl: Math.sin(t * 30) * .03 });
    c.save(); caixa(c, 620, 1290, 370, 330, 14, '#c98a52'); for (const y of [1390, 1500]) linha(c, [[624, y], [986, y]], 8, TINTA); linha(c, [[640, 1310], [970, 1600]], 26, '#a86b3c'); c.restore();
    noChao(c, 330, 1600, 160);
    boneco(c, BIA, { x: 330, y: 1600, s: 1.35, t, palpebra: .48, olhar: [t > .75 ? .9 : 0, .4], boca: 'reta', bE: [-.5, .9], bD: [.5, -.9] });
  });
  onomatopeia(c, 'BU!', 780, 520, t - tb, 190, .08);
}
function xicara(c, x, y) { forma(c, k => k.arc(x + 150, y + 90, 58, -1.5, 1.6), null, 44, TINTA); forma(c, k => k.arc(x + 150, y + 90, 58, -1.5, 1.6), null, 24, '#5fb3c4'); forma(c, k => { k.moveTo(x - 160, y); k.lineTo(x + 160, y); k.quadraticCurveTo(x + 150, y + 220, x + 70, y + 230); k.lineTo(x - 70, y + 230); k.quadraticCurveTo(x - 150, y + 220, x - 160, y); }, '#5fb3c4', 10); forma(c, k => k.ellipse(x, y, 160, 40, 0, 0, 7), '#8a4a2c', 10); }
function cenaE(c, t) { // chá com gelo
  camera(c, { z: 1.02 + t * .04 }, c => {
    fundo(c, 'cozinha', k => { k.fillStyle = degrade(k, 0, 1900, '#bfe5dc', '#8fcabd'); k.fillRect(-300, -300, 1700, 2500); for (let i = -2; i < 9; i++) { linha(k, [[i * 170, -300], [i * 170, 1500]], 7, 'rgba(255,255,255,.5)'); linha(k, [[-300, i * 190], [1400, i * 190]], 7, 'rgba(255,255,255,.5)'); } caixa(k, 90, 330, 900, 34, 8, '#c98a52'); for (const [x, q] of [[200, '#ff7a6b'], [350, '#ffd84d'], [830, '#9d8be0']]) caixa(k, x, 220, 100, 110, 16, q); }, 9);
    c.save(); c.translate(540, 1250); c.scale(2.0, 2.0); forma(c, k => { k.moveTo(-150, 300); k.quadraticCurveTo(-150, 0, -56, -22); k.lineTo(56, -22); k.quadraticCurveTo(150, 0, 150, 300); }, BIA.roupa); cabeca(c, BIA, { t, palpebra: .4, olhar: [0, .9], boca: t > .55 ? 'sorriso' : 'reta' }); c.restore();
    caixa(c, -300, 1510, 1700, 700, 0, '#e9c79a', 10); xicara(c, 540, 1270);
    c.globalAlpha = .7 * (1 - suave((t - .4) / .3)); for (const i of [-1, 0, 1]) forma(c, k => { k.moveTo(540 + i * 70, 1210); for (let y = 0; y < 150; y += 10) k.lineTo(540 + i * 70 + Math.sin(y / 24 + t * 8 + i) * 16, 1210 - y); }, null, 12, '#fff'); c.globalAlpha = 1;
    for (let i = 0; i < 3; i++) { const q = lim((t - .12 - i * .1) / .26); if (q > 0 && q < 1) { c.save(); c.translate(480 + i * 60, mix(820, 1270, q * q)); c.rotate(q * 4 + i); caixa(c, -38, -38, 76, 76, 12, '#d9f4ff', 8); c.restore(); } }
  });
}
function padaria(k) {
  k.fillStyle = degrade(k, 0, 1500, '#ffe3c2', '#ffc6b5'); k.fillRect(-300, -300, 1700, 2500);
  for (let i = -2; i < 12; i += 2) { k.fillStyle = 'rgba(240,138,165,.2)'; k.fillRect(i * 130, -300, 130, 1800); }
  caixa(k, 660, 420, 330, 900, 12, '#8a5a44'); caixa(k, 696, 460, 258, 860, 8, '#cfeefc'); // porta de vidro
  for (const y of [380, 620]) { caixa(k, 50, y, 520, 28, 8, '#a86b3c'); for (let i = 0; i < 4; i++) { const x = 115 + i * 128; caixa(k, x - 42, y - 62, 84, 62, 12, ['#ffd84d', '#c9573f', '#fff6ea', '#9d8be0'][(i + y / 20) % 4 | 0], 8); circ(k, x, y - 74, 14, '#e8443f', 7); } }
}
const balcao = c => { caixa(c, -300, 1330, 1700, 900, 0, '#d9776e', 10); caixa(c, -300, 1290, 1700, 70, 0, '#fff3dc', 10); for (let i = -1; i < 7; i++) caixa(c, 30 + i * 190, 1420, 150, 420, 18, '#c9605b', 7); };
function bolo(c, x, y, etiqueta) { caixa(c, x - 130, y - 150, 260, 150, 10, '#fffdf6'); linha(c, [[x, y - 146], [x, y - 4]], 22, '#f08aa5'); for (const l of [-1, 1]) forma(c, k => k.ellipse(x + l * 40, y - 172, 40, 22, l * -.4, 0, 7), '#f08aa5', 8); if (etiqueta) etiqueta(c); }
function cenaF(c, t, g, d) { // seu Abílio vê a sombra do cliente
  const tv = T(5, 'vê') - T(5), te = T(5, 'embrulha') - T(5), viu = suave((t - tv) / .2);
  camera(c, { z: chave(t, [[0, 1], [tv, 1.05], [tv + .3, 1.18], [d, 1.24]]), x: chave(t, [[0, 520], [tv, 540], [tv + .3, 590], [te, 590], [te + .3, 480]]), y: 960 }, c => {
    fundo(c, 'padaria', padaria);
    c.save(); c.beginPath(); c.rect(700, 464, 250, 856); c.clip(); const sx = chave(t, [[tv - .5, 1150], [tv + .3, 830, sai]]);
    sombra(c, k => boneco(k, NICO, { x: sx, y: 1330, s: 1.12, t, ...(t < tv + .3 ? anda(t) : { bD: [2.3, .5 + Math.sin(t * 14) * .3] }) }), { alfa: .55 }); c.restore();
    const emb = t > te - .1, y0 = 1560;
    boneco(c, ABILIO, { x: 330, y: y0, s: 1.35, t, olhar: [viu * (emb ? .3 : 1), emb ? .8 : 0], sobr: viu, boca: t > tv ? 'sorriso' : 'reta', cab: Math.sin(t * 5) * .03 + (emb ? .1 : 0), bE: emb ? [-.1 + Math.sin(t * 34) * .25, 1.0] : [-.4, -.1], bD: emb ? [.5 - Math.sin(t * 34) * .25, .7] : [.4, .1] });
    balcao(c); const p = mola((t - te) / .28);
    if (t < te) { forma(c, k => k.ellipse(560, 1290, 130, 26, 0, 0, 7), '#fff', 8); caixa(c, 470, 1160, 180, 120, 18, '#8a4a2c'); forma(c, k => { k.moveTo(466, 1190); k.bezierCurveTo(470, 1120, 650, 1120, 654, 1190); k.quadraticCurveTo(630, 1230, 608, 1194); k.quadraticCurveTo(580, 1240, 556, 1194); k.quadraticCurveTo(520, 1236, 466, 1190); }, '#ffd0da', 8); circ(c, 560, 1120, 20, '#e8443f', 8); }
    else { c.save(); c.translate(560, 1295); c.scale(p, 2 - p); bolo(c, 0, 0); c.restore(); }
  });
}
function cenaG(c, t) { // "receita da família": a etiqueta entrega
  const tj = T(6, 'jura') - T(6), tapa = mola((t - .95) / .2) * (t > .95);
  camera(c, { z: 1.03 + t * .05 }, c => {
    fundo(c, 'padariaD', padaria, 10);
    c.save(); c.translate(540, 1090); c.scale(1.9, 1.9); forma(c, k => { k.moveTo(-170, 300); k.quadraticCurveTo(-160, 0, -56, -22); k.lineTo(56, -22); k.quadraticCurveTo(160, 0, 170, 300); }, ABILIO.roupa); cabeca(c, ABILIO, { t, olhos: t > .9 ? 'abertos' : 'feliz', olhar: [t > .9 ? .8 : 0, t > .9 ? .8 : 0], boca: t > .9 ? 'dentes' : 'aberta', sobr: t > .9 ? 1.6 : .4 });
    if (t > .9) forma(c, k => { const y = -190 + (t - .9) * 90; k.moveTo(116, y - 26); k.quadraticCurveTo(134, y + 6, 116, y + 10); k.quadraticCurveTo(98, y + 6, 116, y - 26); }, '#9fdcf5', 5); c.restore();
    balcao(c); c.save(); c.translate(600, 1310); c.scale(1.35, 1.35); bolo(c, 0, 0, c => { c.save(); c.translate(88, -82); c.rotate(.14 + Math.sin(t * 7) * .06); caixa(c, -62, -44, 134, 84, 8, '#ffe14d', 7); c.fillStyle = '#c1272d'; c.textAlign = 'center'; c.font = '23px Legenda'; c.fillText('MERCADO', 5, -8); c.fillText('R$ 9,90', 5, 24); c.restore(); }); c.restore();
    if (tapa) { linha(c, [[1120, 900], [mix(1050, 748, tapa), mix(1000, 1190, tapa)]], 100, TINTA); linha(c, [[1120, 900], [mix(1050, 748, tapa), mix(1000, 1190, tapa)]], 80, ABILIO.roupa); const mx = mix(1100, 735, tapa); circ(c, mx, 1200, 84, ABILIO.pele, 10); for (const i of [-1, 0, 1]) caixa(c, mx - 124, 1174 + i * 42, 90, 40, 20, ABILIO.pele, 8); }
  });
}
function quarto(k) {
  k.fillStyle = degrade(k, 0, 1500, '#3a3f86', '#6a5aa8'); k.fillRect(-300, -300, 1700, 2500);
  for (let i = 0; i < 26; i++) { k.fillStyle = 'rgba(255,240,180,.13)'; k.beginPath(); k.arc((i * 263) % 1400 - 160, (i * 397) % 1300, 12, 0, 7); k.fill(); }
  caixa(k, 60, 300, 330, 420, 14, '#1d2456', 10); circ(k, 280, 420, 48, '#ffeeb0', 0); linha(k, [[225, 300], [225, 720]], 10, '#e8d5bd'); linha(k, [[60, 510], [390, 510]], 10, '#e8d5bd'); caixa(k, 40, 710, 370, 30, 8, '#e8d5bd');
  k.fillStyle = degrade(k, 1440, 2100, '#7a5a7e', '#4b3b68'); k.fillRect(-300, 1440, 1700, 800); caixa(k, -300, 1410, 1700, 34, 0, '#4c4488', 8);
}
function cenaH(c, t, g, d) { // a sombra acende a lanterna
  const ta = T(7, 'acende') - T(7), l = t > ta ? (t < ta + .12 && Math.sin(t * 120) > 0 ? .3 : 1) : 0, ergue = suave((t - ta + .5) / .35);
  camera(c, { z: chave(t, [[0, 1.02], [ta - .3, 1.06], [ta + .25, 1.16, mola], [d, 1.2]]), x: chave(t, [[0, 500], [d, 580]]), y: 930 }, c => {
    fundo(c, 'quarto', quarto);
    if (l) { c.save(); c.globalAlpha = l; const gr = c.createLinearGradient(820, 700, 1000, 120); gr.addColorStop(0, 'rgba(255,226,120,.85)'); gr.addColorStop(1, 'rgba(255,226,120,.05)'); c.fillStyle = gr; c.beginPath(); c.moveTo(818, 760); c.lineTo(720, -100); c.lineTo(1350, 60); c.lineTo(862, 775); c.fill(); c.restore(); }
    const s = { x: 340, y: 1540, s: 1.35, t };
    sombra(c, k => boneco(k, BIA_PIJAMA, { ...s, x: 640, y: 1490, s: 1.5, cab: Math.sin(t * 3) * .05, bD: [mix(.35, 1.7, ergue), mix(.1, 1.15, ergue)], mao: k => { caixa(k, -20, -10, 40, 95, 8, '#000'); caixa(k, -34, 75, 68, 40, 8, '#000'); } }), { alfa: .62, cor: '#1c1747' });
    noChao(c, 330, 1600, 160);
    boneco(c, BIA_PIJAMA, { ...s, x: 330, y: 1600, olhar: [chave(t, [[.9, 0], [1.05, .95]]), 0], sobr: t > ta ? .8 : .2, boca: t > ta ? 'sorriso' : 'reta', cab: t > 1 ? .08 : 0, bE: [-.45, .8], bD: [.45, -.8] });
  });
  onomatopeia(c, 'clic', 900, 380, t - ta, 84, .08);
}
function cenaI(c, t, g, d) { // escuro, lanterna e mergulho de volta ao quadro 1
  const tm = T(8, 'medo') - T(8), tc = T(8, 'escuro') - T(8), L = t > tc, treme = Math.sin(t * 60) * (t > tm ? 3 : 0);
  c.fillStyle = '#0d0b24'; c.fillRect(0, 0, W, H);
  const cara = { t: t + .4, olhar: [t < tm ? Math.sin(t * 7) : 0, L ? .1 : 0], sobr: 1.4, boca: L ? 'sorriso' : 'triste' };
  c.save(); c.translate(540 + treme, 1180); c.scale(1.9, 1.9);
  if (L) { const gr = c.createRadialGradient(0, -60, 30, 0, -100, 430); gr.addColorStop(0, 'rgba(255,214,110,.75)'); gr.addColorStop(1, 'rgba(255,214,110,0)'); c.fillStyle = gr; c.fillRect(-600, -700, 1200, 1200);
    forma(c, k => { k.moveTo(-150, 330); k.quadraticCurveTo(-150, 0, -56, -22); k.lineTo(56, -22); k.quadraticCurveTo(150, 0, 150, 330); }, BIA_PIJAMA.roupa); cabeca(c, BIA, cara);
  } else for (const l of [-1, 1]) if (!(t > .62 && t < .7)) { forma(c, k => k.ellipse(l * 56, -122, 36, 45, 0, 0, 7), '#fffaf0', 0); c.fillStyle = '#0d0b24'; c.beginPath(); c.arc(l * 56 + cara.olhar[0] * 13, -122, t > tm ? 11 : 17, 0, 7); c.fill(); }
  c.restore();
  if (L) { c.save(); c.translate(540, 1400); linha(c, [[0, 330], [0, 120]], 130, TINTA); linha(c, [[0, 330], [0, 120]], 112, '#e8574a'); circ(c, 0, 40, 112, '#b93c37', 10); circ(c, 0, 40, 84, '#ffe9a0', 9); for (const l of [-1, 1]) circ(c, l * 72, 190, 40, BIA.pele, 9); c.restore(); }
  const k = lim((t - (d - .52)) / .46); // mergulho no vidro da lanterna
  if (k > 0) { c.save(); const r = 84 + 1700 * k * k * k; circ(c, 540, mix(1440, 960, suave(k)), r, '#ffe9a0', 9); const r2 = 1750 * suave((k - .35) / .65); if (r2 > 2) { c.beginPath(); c.arc(540, 960, r2, 0, 7); c.clip(); cenaA(c, 0); } c.restore(); }
}
export const cenas = () => [
  { ini: 0, desenha: cenaA },
  { ini: T(1) - .05, entra: 'chicote', desenha: cenaB },
  { ini: T(2) - .05, entra: 'chicote', desenha: cenaC },
  { ini: T(3) - .05, entra: 'chicote', desenha: cenaD },
  { ini: T(4) - .06, desenha: cenaE },
  { ini: T(5) - .05, entra: 'chicote', sentido: -1, desenha: cenaF },
  { ini: T(6) - .06, desenha: cenaG },
  { ini: T(7) - .05, entra: 'chicote', desenha: cenaH },
  { ini: T(8) - .06, desenha: cenaI },
];
export const borrao = () => [[.6, 1.0], [T(2) + 1.5, T(2) + 1.68]];
export const eventos = () => [
  { t: .38, som: 'escorrega' }, { t: .97, som: 'tombo' }, { t: T(1, 'desvia'), som: 'pop' },
  { t: T(2, 'espirra'), som: 'atchim', vol: .5 }, { t: T(2) + 1.57, som: 'atchim' }, { t: T(3) + .23, som: 'pop', vol: 1.4 },
  ...[.32, .42, .52].map(x => ({ t: T(4) - .06 + x, som: 'gota' })), { t: T(5, 'vê'), som: 'plim' }, { t: T(5, 'embrulha'), som: 'pop' },
  { t: T(6) + .9, som: 'passo', vol: 1.5 }, { t: T(7, 'acende'), som: 'clic' }, { t: T(8, 'escuro'), som: 'clic', vol: 1.3 }, { t: TEMPOS.duracao - .5, som: 'chicote' },
];
