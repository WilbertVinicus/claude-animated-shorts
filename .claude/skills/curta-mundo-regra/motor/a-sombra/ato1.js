// Ato 1: a regra, a Lia, o circo, as sombras somem (frases 0 a 23)
import { W, H, TINTA, lim, suave, sai, mola, cresce, mix, chave, forma, circ, caixa, linha, boneco, cabeca, sombra, fundo, camera, onomatopeia, escuro, tinge, texto, T, Tf } from '../motor.js';
import * as P from './pecas.js';
const { CAIO, CAIO_P, LIA, LIA_P, MAE, NICO, ABILIO, PIPO, PARCEIRO, CHAO, banana, mao, busto, noChao, naParede, anda, gente } = P;
import * as V from './v2.js';
import { abertura, confere, adiantada } from './v2.js';
import { praca } from './cenario.js';

export { abertura } from './v2.js';
const pBanana = (c, u) => { c.translate(540, 960); c.rotate(u * 5); const s = 34 * Math.sin(Math.PI * u) + .01; c.scale(s, s); banana(c, 0, -8, 0); };

// 1. Visão do Caio: tênis e casca
function tenis(c, x, y, s = 1, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); linha(c, [[0, 60], [0, 900]], 210, TINTA); linha(c, [[0, 60], [0, 900]], 190, CAIO.calca); forma(c, k => { k.moveTo(-92, 40); k.bezierCurveTo(-120, -190, -80, -300, 0, -300); k.bezierCurveTo(80, -300, 120, -190, 92, 40); k.closePath(); }, CAIO.sapato, 11); forma(c, k => { k.moveTo(-78, -214); k.quadraticCurveTo(0, -250, 78, -214); k.quadraticCurveTo(60, -290, 0, -290); k.quadraticCurveTo(-60, -290, -78, -214); }, '#fff3dc', 8); for (const q of [-160, -110, -60]) { linha(c, [[-40, q], [40, q - 30]], 13, '#fff'); linha(c, [[-40, q - 30], [40, q]], 13, '#fff'); } c.restore(); }
function pes(c, t, g) {
  const td = T(1, 'desvia'), tc = T(1, 'casca'), para = g > td - .15, anda0 = Math.min(g, td - .15) - T(1);
  camera(c, { z: 1.03, y: 960 + Math.sin(anda0 * 9) * 10 }, c => {
    c.save(); const rol = anda0 * 420 % 230; c.translate(0, rol); fundo(c, 'calcada', k => { k.fillStyle = '#e6b98c'; k.fillRect(-300, -300, 1700, 2600); for (let y = -300; y < 2300; y += 230) linha(k, [[-300, y], [1400, y]], 8, 'rgba(90,50,60,.3)'); for (const x of [120, 540, 960]) linha(k, [[x, -300], [x, 2300]], 8, 'rgba(90,50,60,.18)'); }); c.restore();
    const by = mix(-260, 700, suave(anda0 / (td - .15 - T(1)))), esc = lim((g - T(1, 'escorrega')) / .5), chuta = suave((g - tc + .06) / .16);
    sombra(c, k => { k.save(); k.translate(560, 1000); k.rotate(esc > 0 ? mix(0, 1.35, cresce(esc)) : Math.sin(anda0 * 9) * .05); boneco(k, CAIO, { x: 0, y: 0, s: 1.15, ...(esc > 0 ? { bE: [-1.9, -.4], bD: [1.9, .4], pE: [-.8, 0], pD: [.6, 0] } : anda(anda0)) }); k.restore(); }, { alfa: .4 });
    const voa = lim((g - tc) / .3); c.save(); c.translate(560 + voa * 420, by - voa * 900); c.scale(2.2, 2.2); banana(c, 0, 0, .2 + voa * 9); c.restore();
    const pa = anda0 * 9; tenis(c, 340, 1420 + (para ? 0 : Math.sin(pa) * 230), 1.1, -.06);
    tenis(c, mix(720, 660, chuta), para ? mix(chave(g, [[td - .15, 1250], [td + .1, 1330, mola]]), 1060, chuta) : 1420 - Math.sin(pa) * 230, 1.1, mix(.06, .3, chuta));
  });
  onomatopeia(c, 'EPA!', 800, 470, g - td + .1, 120, .1);
}
// 2. Nico: a sombra espirra antes
function nico(c, t, g) {
  const te = T(2, 'espirra') + .1, tl = T(2, 'pega'), tf = Tf(2) - .12, esp = q => chave(g - q, [[-.3, 0], [-.05, -.22], [.05, .42, sai], [.4, 0]]);
  camera(c, { z: 1.04 + t * .02 }, c => {
    fundo(c, 'verde', k => P.rua(k, P.VERDE));
    const a = esp(te), b = esp(tf), pega = mola((g - tl) / .25) * (g > tl);
    naParede(c, NICO, { x: 340, y: 1520, s: 1.4, incl: a, cab: a * .6, bD: [.4 + Math.abs(a), .6], t }, 300, 1.15);
    noChao(c, 330, 1590, 170);
    const cap = lim((t - .05) / .35), voa = lim((g - tf - .02) / .35);
    boneco(c, NICO, { x: 330, y: 1590, s: 1.4, t, incl: b, cab: b * .5, olhar: [g < tl ? .9 : 0, t < .6 ? -.8 : 0], olhos: g > tf - .2 ? 'forca' : 'abertos', boca: g > tf ? 'aberta' : g > te ? 'o' : 'reta', bD: [mix(.35, 1.0, pega), mix(.1, 1.75, pega)],
      mao: pega ? k => { k.scale(pega, pega); forma(k, q => { q.moveTo(-70, -40); q.quadraticCurveTo(0, -70, 70, -36); q.lineTo(56, 60); q.quadraticCurveTo(0, 34, -56, 66); q.closePath(); }, '#fffdf6', 8); } : null });
    banana(c, mix(mix(-200, 330, cap), 1300, voa), mix(mix(200, 590, cresce(cap)), 200, sai(voa)), cap * 6.28 + voa * 9);
    if (g > te && g < te + .5) { const q = g - te; c.fillStyle = `rgba(42,33,80,${.5 * (1 - q * 2)})`; for (let i = 0; i < 9; i++) { const an = -.7 + i * .17, r = 60 + sai(q * 2) * (260 + i % 3 * 50); c.beginPath(); c.arc(800 + Math.cos(an) * r, 720 + Math.sin(an) * r, 18, 0, 7); c.fill(); } }
  });
  onomatopeia(c, 'atchim', 800, 420, g - te, 84, .08); onomatopeia(c, 'ATCHIM!', 440, 330, g - tf, 130, -.08);
}
// 3. BU! e o Caio nem pisca
function bu(c, t) {
  const tb = .3, p = chave(t, [[tb, 0], [tb + .16, 1, mola]]);
  camera(c, { z: 1.08 + t * .03, x: 560 }, c => {
    fundo(c, 'praca', k => praca(k));
    boneco(c, NICO, { x: 800, y: 1760 - p * 260 - (t > tb ? Math.abs(Math.sin((t - tb) * 9)) * 70 * lim(1.3 - t) : 0), s: 1.2, t, boca: t > 1.05 ? 'triste' : 'aberta', sobr: -1, bE: [-2.5, .4 + Math.sin(t * 24) * .3], bD: [2.5, -.4 + Math.sin(t * 24) * .3], incl: Math.sin(t * 22) * .08 * (t < 1), olhos: t < 1 ? 'abertos' : 'feliz' }); if (t > tb) for (let i = 0; i < 16; i++) { const u = lim((t - tb) / .9), a = -2.9 + i * .18; c.save(); c.translate(805 + Math.cos(a) * u * 620, 1290 + Math.sin(a) * sai(u) * 760 + u * u * 700); c.rotate(t * 9 + i); c.fillStyle = ['#ffd84d', '#7fd0e0', '#ff7a6b'][i % 3]; c.fillRect(-18, -11, 36, 22); c.restore(); }
    caixa(c, 620, 1290, 370, 330, 14, '#c98a52'); for (const y of [1390, 1500]) linha(c, [[624, y], [986, y]], 8, TINTA); linha(c, [[640, 1310], [970, 1600]], 26, '#a86b3c');
    noChao(c, 330, 1600, 160);
    boneco(c, CAIO, { x: 330, y: 1600, s: 1.35, t, palpebra: .48, olhar: [t > .75 ? .9 : 0, .4], boca: 'reta', bE: [-.5, .9], bD: [.7, 1.6], mao: k => { k.rotate(.8); caixa(k, -34, -96, 68, 96, 10, '#fff6ea', 7); forma(k, q => { q.moveTo(-30, -96); q.quadraticCurveTo(0, -150, 30, -96); q.closePath(); }, '#ffb3c4', 7); } });
  });
  onomatopeia(c, 'BU!', 780, 520, t - tb, 190, .08);
}
// 4. Gelo no chá
function cha(c, t) {
  camera(c, { z: 1.02 + t * .05 }, c => {
    fundo(c, 'cozinha', k => { k.fillStyle = P.degrade(k, 0, 1900, '#bfe5dc', '#8fcabd'); k.fillRect(-300, -300, 1700, 2500); for (let i = -2; i < 9; i++) { linha(k, [[i * 170, -300], [i * 170, 1500]], 7, 'rgba(255,255,255,.5)'); linha(k, [[-300, i * 190], [1400, i * 190]], 7, 'rgba(255,255,255,.5)'); } caixa(k, 90, 330, 900, 34, 8, '#c98a52'); for (const [x, q] of [[200, '#ff7a6b'], [350, '#ffd84d'], [830, '#9d8be0']]) caixa(k, x, 220, 100, 110, 16, q); }, 9);
    busto(c, CAIO, 540, 1250, 2.0, { t, palpebra: .4, olhar: [0, .9], boca: t > .6 ? 'sorriso' : 'reta' });
    caixa(c, -300, 1510, 1700, 700, 0, '#e9c79a', 10); P.xicara(c, 540, 1270);
    c.globalAlpha = .7 * (1 - suave((t - .4) / .3)); for (const i of [-1, 0, 1]) forma(c, k => { k.moveTo(540 + i * 70, 1210); for (let y = 0; y < 150; y += 10) k.lineTo(540 + i * 70 + Math.sin(y / 24 + t * 8 + i) * 16, 1210 - y); }, null, 12, '#fff'); c.globalAlpha = 1;
    for (let i = 0; i < 3; i++) { const q = lim((t - .12 - i * .12) / .26); if (q > 0 && q < 1) { c.save(); c.translate(480 + i * 60, mix(720, 1270, q * q)); c.rotate(q * 4 + i); caixa(c, -38, -38, 76, 76, 12, '#d9f4ff', 8); c.restore(); } }
  });
}
// 5a. Seu Abílio vê a sombra do cliente
function abilio(c, t, g, d) {
  const tv = T(5, 'vê') - T(5) + .05, viu = suave((t - tv) / .2);
  camera(c, { z: chave(t, [[0, 1], [tv, 1.05], [tv + .3, 1.18], [d, 1.26]]), x: chave(t, [[0, 520], [tv, 540], [tv + .3, 600], [d, 640]]), y: 960 }, c => {
    fundo(c, 'padaria', P.padaria);
    c.save(); c.beginPath(); c.rect(700, 464, 250, 856); c.clip(); const sx = chave(t, [[tv - .5, 1150], [tv + .3, 830, sai]]);
    sombra(c, k => boneco(k, NICO, { x: sx, y: 1330, s: 1.12, t, ...(t < tv + .3 ? anda(t) : { bD: [2.3, .5 + Math.sin(t * 14) * .3] }) }), { alfa: .55 }); c.restore();
    boneco(c, ABILIO, { x: 330, y: 1560, s: 1.35, t, olhar: [viu, 0], sobr: viu, boca: t > tv ? 'sorriso' : 'reta', cab: Math.sin(t * 5) * .03, olhos: t < tv - .2 ? 'feliz' : 'abertos', bE: [-.4 - Math.sin(t * 6) * .1, -.1], bD: [.4, .1] });
    P.balcao(c); forma(c, k => k.ellipse(560, 1290, 130, 26, 0, 0, 7), '#fff', 8); caixa(c, 470, 1160, 180, 120, 18, '#8a4a2c'); forma(c, k => { k.moveTo(466, 1190); k.bezierCurveTo(470, 1120, 650, 1120, 654, 1190); k.quadraticCurveTo(630, 1230, 608, 1194); k.quadraticCurveTo(580, 1240, 556, 1194); k.quadraticCurveTo(520, 1236, 466, 1190); }, '#ffd0da', 8); circ(c, 560, 1120, 20, '#e8443f', 8);
  });
}
// 5b. Laço pronto antes de o cliente entrar
function embrulha(c, t, g, d) {
  const n = lim(t / .5), tb = T(5, 'bolo') - .12, entra = mola((g - tb) / .28) * (g > tb);
  camera(c, { z: 1 + t * .05 }, c => {
    fundo(c, 'padariaD', P.padaria, 10);
    if (entra) busto(c, NICO, mix(1500, 700, entra), 1000, 1.6, { t, boca: 'o', olhar: [-.4, .9], sobr: 1.4, cab: -.08 });
    P.balcao(c); c.save(); c.translate(mix(480, 560, entra), 1330); const amassa = 1 + Math.sin(t * 34) * .03 * (1 - n * .8); c.scale(2.1 * amassa, 2.1 / amassa); P.bolo(c, 0, 0); c.restore();
    const ma = Math.sin(t * 30) * 60 * (1 - n), some = suave((t - .55) / .25) * 700;
    mao(c, 300 - some + ma, 1040 - ma, .7, { pele: ABILIO.pele, manga: ABILIO.roupa, aberta: .6, s: 1.15 }); mao(c, 740 + some - ma, 1040 + ma, -.7, { pele: ABILIO.pele, manga: ABILIO.roupa, aberta: .6, s: 1.15, lado: -1 });
    if (t > .45 && t < .9) P.riscos(c, 480, 960, 10, 200 + (t - .45) * 300, 260 + (t - .45) * 400);
  });
}
// 6. A etiqueta entrega
function receita(c, t, g) {
  const tt = T(6, 'ele') - .05, tapa = mola((g - tt) / .2) * (g > tt), v = g > tt - .1;
  const tf = T(6, 'família'); camera(c, { z: chave(g, [[T(6), 1.03], [tf, 1.1], [tf + .22, 2.3, mola], [tt - .16, 2.4], [tt + .02, 1.1, sai], [tt + 2, 1.2]]), x: chave(g, [[tf, 540], [tf + .22, 690, sai], [tt - .16, 690], [tt + .02, 540, sai]]), y: chave(g, [[tf, 960], [tf + .22, 1200, sai], [tt - .16, 1200], [tt + .02, 960, sai]]) }, c => {
    fundo(c, 'padariaD', P.padaria, 10);
    busto(c, ABILIO, 540, 1090, 1.9, { t, olhos: v ? 'abertos' : 'feliz', olhar: v ? [.8, .8] : [0, 0], boca: v ? 'dentes' : 'aberta', sobr: v ? 1.6 : .4, cab: v ? 0 : Math.sin(t * 9) * .05,
      mais: v ? c => forma(c, k => { const y = -190 + (g - tt) * 90; k.moveTo(116, y - 26); k.quadraticCurveTo(134, y + 6, 116, y + 10); k.quadraticCurveTo(98, y + 6, 116, y - 26); }, '#9fdcf5', 5) : null });
    P.balcao(c); c.save(); c.translate(560, 1310); c.scale(1.35, 1.35); P.bolo(c, 0, 0, c => { c.save(); c.translate(98, -82); c.rotate(.14 + Math.sin(t * 7) * .06); caixa(c, -68, -46, 146, 88, 8, '#ffe14d', 7); texto(c, 'MERCADO', 5, -17, 25, '#c1272d', null); texto(c, 'R$ 9,90', 5, 15, 25, '#c1272d', null); c.restore(); }); c.restore();
    if (tapa) mao(c, mix(1500, 780, tapa), 1215, -1.45, { pele: ABILIO.pele, manga: ABILIO.roupa, aberta: .25, s: 1.35 });
  });
}
// 7a. Voltando pra casa: a sombra já ergue algo
function mania(c, t, g, d) {
  camera(c, { x: 540 + t * 14, z: 1.05 }, c => {
    fundo(c, 'poente', k => { P.rua(k, ['#5b4b9a', '#ff9e7a', '#e8937e', '#a85a74', '#b07a8c', '#6d4a72'], { venez: '#6a5aa8' }); });
    const x = mix(90, 520, t / d), e = suave((t - d * .45) / .4);
    naParede(c, CAIO, { x: x + 60, y: 1480, s: 1.3, ...anda(t), t, ...(e > .02 ? { bD: [mix(.35, 1.9, e), mix(.1, .7, e)] } : {}) }, 260, 1.15, .5);
    noChao(c, x, 1580, 150); boneco(c, CAIO, { x, y: 1580, s: 1.32, t, ...anda(t), incl: .06, bE: [-.9, 1.5], maoE: k => { k.save(); k.rotate(-.1); k.scale(.62, .62); P.bolo(k, 60, 40); k.restore(); }, olhar: [chave(t, [[.7, .3], [.9, 1]]), 0], sobr: t > .9 ? .8 : 0, boca: t > .9 ? 'reta' : 'sorriso' });
  });
}
// 7b. A sombra acende a lanterna
function acende(c, t, g, d) {
  const ta = T(7, 'acende') - T(7, 'toda') + .05, l = t > ta ? (t < ta + .12 && Math.sin(t * 120) > 0 ? .3 : 1) : 0, er = suave((t - ta + .5) / .35);
  camera(c, { z: chave(t, [[0, 1.02], [ta - .3, 1.06], [ta + .25, 1.16, mola], [d, 1.22]]), x: chave(t, [[0, 500], [d, 590]]), y: 930 }, c => {
    fundo(c, 'quarto', P.quarto);
    if (l) P.feixe(c, 842, 740, .22, 900, 30, 260, .85 * l);
    sombra(c, k => boneco(k, CAIO_P, { x: 640, y: 1490, s: 1.5, t, cab: Math.sin(t * 3) * .05, bD: [mix(.35, 1.7, er), mix(.1, 1.15, er)], mao: k => { k.rotate(Math.PI); P.lanterna(k, 0, .55); } }), { alfa: .62, cor: '#1c1747' });
    noChao(c, 330, 1600, 160);
    boneco(c, CAIO_P, { x: 330, y: 1600, s: 1.35, t, olhar: [chave(t, [[.4, 0], [.55, .95]]), 0], sobr: t > ta ? .8 : .2, boca: t > ta ? 'sorriso' : 'reta', cab: t > .5 ? .08 : 0, bE: [-.45, .8], bD: [.45, -.8] });
  });
  onomatopeia(c, 'clic', 900, 340, t - ta, 84, .08);
}
// 8. Medo do escuro: dois olhos (a mesma imagem volta no apagão)
export function olhos(c, t, { x = 0, med = false, brava = false, pisca = false, y = 760 } = {}) {
  c.fillStyle = '#090719'; c.fillRect(0, 0, W, H); c.save(); c.translate(540 + (med ? Math.sin(t * 60) * 4 : 0), y); c.scale(2.1, 2.1);
  for (const l of [-1, 1]) if (!pisca) { c.save(); c.beginPath(); if (brava) { c.moveTo(l * 56 - 44, l > 0 ? -28 : -54); c.lineTo(l * 56 + 44, l > 0 ? -54 : -28); c.lineTo(l * 56 + 44, 50); c.lineTo(l * 56 - 44, 50); c.clip(); }
    forma(c, k => k.ellipse(l * 56, 0, 36, 45, 0, 0, 7), '#fffaf0', 0); c.fillStyle = '#090719'; c.beginPath(); c.arc(l * 56 + x * 14, 0, med ? 11 : 17, 0, 7); c.fill(); c.restore(); }
  c.restore();
}
function abajur(c, x, y, s, q) { c.save(); c.translate(x, y); c.scale(s, s); const g = c.createRadialGradient(0, -130, 20, 0, -130, 330); g.addColorStop(0, 'rgba(255,214,110,.6)'); g.addColorStop(1, 'rgba(255,214,110,0)'); c.fillStyle = g; c.fillRect(-340, -470, 680, 680); caixa(c, -14, -80, 28, 90, 6, '#c98a52', 7); caixa(c, -58, 0, 116, 24, 12, '#c98a52', 7); forma(c, k => { k.moveTo(-54, -200); k.lineTo(54, -200); k.lineTo(92, -74); k.lineTo(-92, -74); k.closePath(); }, q, 8); c.restore(); }
function cama(c, cx, y, q = '#e8574a') { caixa(c, cx - 320, y - 260, 640, 330, 40, '#a86b3c', 10); caixa(c, cx - 250, y - 170, 500, 200, 60, '#fff6ea', 9); }
function medo(c, t, g, d) {
  const tc = T(8, 'medo') - T(8), n = t - tc;
  if (n < 0) return olhos(c, t, { x: Math.sin(t * 8), med: false, pisca: t > .3 && t < .38 });
  camera(c, { z: chave(n, [[0, 1.35], [.35, 1, sai], [2, 1.04]]) }, c => {
    fundo(c, 'quarto', P.quarto); cama(c, 540, 1080);
    const cr = [[120, 1330, 1.1, '#ffb3a7'], [960, 1330, 1.1, '#8fd0c4'], [170, 790, .8, '#ffe39a'], [930, 800, .8, '#c9a0dc'], [540, 560, .75, '#ff9e7a']];
    cr.forEach(([x, y, s, q], i) => { const k = mola((n - .1 - i * .11) / .16) * (n > .1 + i * .11); if (k > 0) abajur(c, x, y, s * k, q); });
    c.save(); c.translate(540, 1120); c.scale(1.5, 1.5); cabeca(c, CAIO_P, { t, boca: 'dentes', olhar: [Math.sin(t * 5) * .6, 0], sobr: 1.4 }); c.restore();
    forma(c, k => { k.moveTo(200, 1140); k.quadraticCurveTo(540, 1070, 880, 1140); k.lineTo(980, 2300); k.lineTo(100, 2300); k.closePath(); }, '#e8574a', 10); for (const y of [1240, 1420, 1600]) linha(c, [[180, y], [900, y]], 20, 'rgba(255,240,210,.45)');
    for (const l of [-1, 1]) circ(c, 540 + l * 170, 1120, 40, CAIO.pele, 9);
  });
}
// 9. Lia de ponta-cabeça no lustre, com sanduíche e aranha
function lia1(c, t, g, d) {
  const ta = T(9, 'Lia') - .1, k = mola((g - ta) / .3) * (g > ta), n = T(9, 'medo');
  camera(c, { z: chave(g, [[T(9), 1.04], [n - .1, 1.1], [n + .2, 1.42, mola], [n + 2, 1.48]]), x: chave(g, [[n - .1, 540], [n + .2, 620, sai]]), y: chave(g, [[n - .1, 960], [n + .2, 960, sai]]) }, c => {
    fundo(c, 'quartoB', k => { P.quarto(k); caixa(k, 620, 900, 420, 520, 20, '#8a5a9a'); for (const y of [1070, 1240]) linha(k, [[624, y], [1036, y]], 8, TINTA); });
    c.save(); c.translate(650, -200 - (1 - k) * 900); c.rotate(Math.sin(g * 2.4) * .06); linha(c, [[0, -300], [0, 380]], 14, TINTA); linha(c, [[-170, 380], [170, 380]], 34, TINTA); linha(c, [[-170, 380], [170, 380]], 18, '#ffd84d');
    c.translate(0, 400); c.rotate(Math.PI); boneco(c, LIA_P, { x: 0, y: 0, s: 1.35, t: g, olhos: 'feliz', boca: Math.sin(g * 16) > 0 ? 'sorriso' : 'aberta', pE: [-.1, 0], pD: [.1, 0], bE: [-2.4, -.6], bD: [.8, 2.0], mao: q => { q.rotate(2.6); forma(q, z => { z.moveTo(-60, 10); z.lineTo(60, 10); z.lineTo(0, -80); z.closePath(); }, '#f0c98a', 8); linha(q, [[-50, 0], [50, 0]], 12, '#7cc46a'); } });
    if (g > n - .1) { const a = mola((g - n + .1) / .4), y = -531 * 1.35; c.save(); c.translate(0, y - (1 - a) * 600); linha(c, [[0, 0], [0, -900]], 5, 'rgba(255,255,255,.7)'); for (const l of [-1, 1]) for (let i = 0; i < 4; i++) linha(c, [[0, 0], [l * 44, -24 + i * 16 + Math.sin(g * 20 + i) * 5], [l * 62, 6 + i * 18]], 7, TINTA); circ(c, 0, 0, 25, '#5a3a6a', 7); for (const l of [-1, 1]) circ(c, l * 8, 4, 6, '#fff', 0); c.restore(); }
    c.restore();
    boneco(c, CAIO_P, { x: 210, y: 1960, s: 1.15, t: g, olhar: [.6, -1], boca: g > n ? 'dentes' : 'o', sobr: 1.3, bE: [-.5, .5], bD: [.5, -.5], cab: .08 });
  });
}
// 10. A mesma queda, agora de colante
function trapezista(c, t, g, d) {
  const q = lim(t / .45), ps = q >= 1;
  camera(c, { z: chave(t, [[.42, 1.0], [.52, 1.1, sai], [d, 1.04]]) }, c => {
    fundo(c, 'circo', P.picadeiro);
    if (ps) { P.feixe(c, 540, -420, Math.PI, 2050, 70, 420, .5, '255,240,190'); forma(c, k => k.ellipse(540, 1500, 400, 90, 0, 0, 7), 'rgba(255,240,190,.45)', 0); }
    if (!ps) for (let i = 0; i < 16; i++) linha(c, [[(i * 173) % 1080, (i * 331 + g * 4000) % 2300 - 300], [(i * 173) % 1080, (i * 331 + g * 4000) % 2300]], 10, 'rgba(255,255,255,.55)');
    const a = mola((t - .45) / .2), y = ps ? 1500 : mix(-300, 1500, q), e = ps && t < .6 ? .9 : 1;
    c.save(); c.translate(540, y); c.scale(2 - e, e); boneco(c, LIA, { s: 1.38, t, rot: ps ? 0 : mix(-6.28, 0, q), boca: 'aberta', olhos: 'feliz', sobr: .5, bE: ps ? [-2.3 * a, -.3] : [-1.6, 0], bD: ps ? [2.3 * a, .3] : [1.6, 0], pE: ps ? [-.28, .1] : [-.9, 1], pD: ps ? [.28, -.1] : [.9, -1] }); c.restore();
    if (ps && t < 1) { for (let i = 0; i < 12; i++) { const an = Math.PI + i / 11 * Math.PI, r = 200 + sai((t - .45) * 2) * 420; P.estrela(c, 540 + Math.cos(an) * r, 1450 + Math.sin(an) * r * .9, 34 * (1 - lim((t - .6) / .4)), ['#ffd84d', '#fff3dc', '#7fd0e0'][i % 3], 6, t * 4 + i); } }
  });
}
// 11. Voo: aberto, giros contados, agarrão
function alto(c, t, g, d) {
  camera(c, { z: chave(t, [[0, .98], [d, 1.12]]), y: chave(t, [[0, 1040], [d, 860]]) }, c => {
    fundo(c, 'circo', P.picadeiro); for (const [x, r] of [[60, .3], [1020, -.3]]) { P.feixe(c, x, 1300, r * 1.2, 1300, 30, 190, .4); }
    P.plateia(c, { t: g, y: 1240, filas: 1, esc: .5, f: i => ({ costas: 1, bE: [-2.6, 0], bD: [2.6, 0], dy: Math.abs(Math.sin(g * 6 + i)) * -14 }) });
    P.trapezio(c, 540, -500, 830, Math.sin(g * 2.6) * .42, (barra, L) => { c.save(); c.translate(0, L); boneco(c, LIA, { y: 690 * .8, s: .8, t: g, ...P.PEND, boca: 'sorriso', pE: [-.1 + Math.cos(g * 2.6) * .5, 0], pD: [.1 + Math.cos(g * 2.6) * .5, 0] }); c.restore(); barra(c); });
  });
}
function giros(c, t, g, d) {
  const ts = [T(11, 'gira'), T(11, 'três'), T(11, 'vezes')], a = T(11, 'solta');
  const r = chave(g, [[a + .25, 0], [ts[0], 2], [ts[1], 8.28], [ts[2], 14.56], [ts[2] + .45, 18.85, sai]]), solto = g > a + .3;
  camera(c, { z: chave(g, [[a, 1.05], [ts[2] + .4, 1.22]]), rot: -r * .03 + .2 }, c => {
    fundo(c, 'lonaB', k => P.lona(k), 7); c.save(); c.translate(540, 700); c.rotate(-r * .25); P.riscos(c, 0, 0, 16, 560, 900, 'rgba(255,240,200,.35)', 16); c.restore();
    if (!solto) P.trapezio(c, 540, -500, 700, .1 - t * .3, (barra, L) => { c.save(); c.translate(0, L); boneco(c, LIA, { y: 690 * 1.3, s: 1.3, t: g, ...P.PEND, boca: 'sorriso', olhar: [.8, -.5] }); c.restore(); barra(c); });
    else { P.trapezio(c, mix(540, 100, lim((g - a - .3) * 1.4)), -500, 700, -.5, null); c.save(); c.translate(540, mix(560, 740, lim(t / d))); c.rotate(r); boneco(c, LIA, { y: 420 * 1.25, s: 1.25, t: 0, olhos: 'feliz', boca: 'aberta', pE: [-1.5, 2.3], pD: [1.5, -2.3], bE: [-.9, 1.6], bD: [.9, -1.6] }); c.restore(); }
  });
  ts.forEach((q, i) => onomatopeia(c, String(i + 1), 230 + i * 310, 330, g - q, 230, -.1 + i * .1));
}
export function agarra(c, t, tg, forte = 1) { // detalhe das duas mãos
  const k = sai((t - tg + .3) / .3), b = t > tg, tr = b ? Math.exp(-(t - tg) * 9) * 22 * forte : 0;
  c.save(); c.translate(Math.sin(t * 90) * tr, Math.cos(t * 77) * tr);
  mao(c, mix(1250, 610, k), mix(80, 660, k), Math.PI + .62, { pele: PARCEIRO.pele, manga: PARCEIRO.roupa, aberta: b ? .15 : 1, s: 1.75 });
  mao(c, mix(-200, 490, k), mix(1700, 900, k), .62, { pele: LIA.pele, manga: LIA.roupa, aberta: b ? .15 : 1, s: 1.75 });
  if (b) { const e = lim((t - tg) / .3); if (e < 1) P.riscos(c, 550, 780, 14, 190 + e * 260, 260 + e * 420, `rgba(255,240,170,${1 - e})`, 18); }
  c.restore();
}
function agarrao(c, t, g) { camera(c, { z: 1 + t * .05 }, c => { fundo(c, 'lonaB', k => P.lona(k), 7); agarra(c, g, T(11, 'mão')); }); onomatopeia(c, 'PÁ!', 820, 420, g - T(11, 'mão'), 150, .1); }
// 12. Sem rede
function semRede(c, t, g, d) { camera(c, { z: chave(t, [[0, 1.5], [d, 1, sai]]), rot: t * .1 }, c => {
  c.fillStyle = '#5b2a5e'; c.fillRect(-900, -900, 3000, 3800); for (let r = 1100; r > 330; r -= 130) { circ(c, 540, 900, r, ['#8c3a5c', '#7d3355'][(r / 130 | 0) % 2], 7); for (let i = 0; i < r / 26; i++) { const a = i / (r / 26 | 0) * 6.283 + r; circ(c, 540 + Math.cos(a) * (r - 62), 900 + Math.sin(a) * (r - 62), 24, gente(i + r).cabelo, 6); } }
  circ(c, 540, 900, 320, '#f0c890', 14); for (let i = 0; i < 20; i++) circ(c, 540 + Math.cos(i * .314) * 320, 900 + Math.sin(i * .314) * 320, 13, '#ffe39a', 5);
  circ(c, 540, 900, 46, '#5cc0b0', 8); circ(c, 540, 900, 32, '#3b7f78', 6); circ(c, 526, 892, 13, '#fff', 0); circ(c, 552, 906, 15, '#fff', 0);
  }); for (const l of [-1, 1]) { linha(c, [[540 + l * 90, 1450 + Math.sin(g * 3) * 20], [540 + l * 110, 2100]], 120, TINTA); linha(c, [[540 + l * 90, 1450 + Math.sin(g * 3) * 20], [540 + l * 110, 2100]], 102, LIA.calca); forma(c, k => k.ellipse(540 + l * 88, 1400 + Math.sin(g * 3) * 20, 66, 100, 0, 0, 7), LIA.sapato, 10); }
}
// 13-14. Ignora a sombra
function semOlhar(c, t, g, d) {
  const td = T(14), fala = g > td, z = chave(g, [[td - .05, 1.02], [td + .25, 1.24, mola], [td + 3, 1.3]]);
  camera(c, { z, x: chave(g, [[td - .05, 540], [td + .25, 480, sai]]), y: chave(g, [[td - .05, 960], [td + .25, 900, sai]]) }, c => {
    fundo(c, 'lona', k => P.lona(k)); const ps = { s: 1.3, t: g, pE: [-.5, .5], pD: [.5, -.5] };
    c.save(); c.translate(540, -400); c.rotate(Math.sin(g * 1.8) * .04); for (const l of [-1, 1]) linha(c, [[l * 210, -200], [l * 210, 1300]], 10, '#fff3dc');
    sombra(c, k => boneco(k, LIA, { ...ps, x: 230, y: 1520, s: 1.45, ...(fala ? { bE: [-.6, 1.5], bD: [.6, -1.5], cab: .15 } : { bE: [-2.4, -.4 + Math.sin(g * 16) * .5], bD: [2.4, .4 - Math.sin(g * 16) * .5] }) }), { alfa: .5 });
    const des = g > T(14, 'distrai') ? Math.sin(lim((g - T(14, 'distrai')) / .4) * 3.14) : 0;
    boneco(c, LIA, { ...ps, y: 1580, olhos: fala ? 'abertos' : 'fechados', palpebra: fala ? .35 : 0, boca: fala ? (Math.sin(g * 22) > 0 && g < Tf(14) - .7 ? 'aberta' : 'sorriso') : 'sorriso', cab: fala ? -.08 : -.14, bE: [-.9, .5], bD: fala ? [1.1 + des * .5, .8 + des * .8] : [.9, -.5] });
    linha(c, [[-250, 1330], [250, 1330]], 36, TINTA); linha(c, [[-250, 1330], [250, 1330]], 20, '#ffd84d'); c.restore();
  });
}
// 15. Cartaz rasga
function noiteFora(k) { k.fillStyle = P.degrade(k, 0, 1500, '#1f1d57', '#8a4a8e'); k.fillRect(-300, -300, 1700, 2600); for (let i = 0; i < 50; i++) circ(k, (i * 271) % 1500 - 200, (i * 193) % 900, 3 + i % 3, '#fff3c4', 0); circ(k, 860, 260, 80, '#ffeeb0', 0);
  k.fillStyle = '#4b2f5e'; k.fillRect(-300, 1400, 1700, 900); for (let i = 0; i < 8; i++) forma(k, q => { const x = 90 + i * 112.5; q.moveTo(540, 560); q.lineTo(x, 900); q.lineTo(x, 1420); q.lineTo(x + 112.5, 1420); q.lineTo(x + 112.5, 900); q.closePath(); }, i % 2 ? '#f6dfb4' : '#c93a3c', 8); forma(k, q => { q.moveTo(540, 900); q.lineTo(660, 1420); q.lineTo(420, 1420); q.closePath(); }, '#2a1838', 9); linha(k, [[540, 560], [540, 440]], 10, TINTA); forma(k, q => { q.moveTo(540, 440); q.lineTo(640, 470); q.lineTo(540, 505); q.closePath(); }, '#ffd84d', 8); for (let i = 0; i < 9; i++) circ(k, 90 + i * 112.5, 905, 14, '#ffe39a', 6); }
function cartaz(c, t, g, d) {
  const e = mola((t - .1) / .25) * (t > .1);
  camera(c, { z: 1 + t * .04 }, c => { fundo(c, 'fora', noiteFora);
    P.plateia(c, { t: g, y: 1400, filas: 1, esc: .62, f: i => ({ costas: 1, ...anda(g + i, 8), dy: Math.abs(Math.sin(g * 8 + i)) * -10 }) });
    c.save(); c.translate(540, 800); c.rotate(-.05 + Math.sin(t * 3) * .015); c.scale(e, e); caixa(c, -370, -500, 740, 960, 8, '#f6dfb4', 11); caixa(c, -336, -466, 672, 892, 6, '#c93a3c', 8);
    texto(c, 'HOJE', 0, -360, 130); texto(c, 'ÚLTIMA', 0, -210, 150, '#ffd84d'); texto(c, 'NOITE', 0, -60, 150, '#ffd84d'); c.save(); c.translate(0, 400); boneco(c, LIA, { s: .56, t, bE: [-2.3, -.3], bD: [2.3, .3], pE: [-.4, 0], pD: [.4, 0], olhos: 'feliz', boca: 'aberta' }); c.restore(); c.restore(); });
}
function cheia(c, t, g, d) { camera(c, { z: chave(t, [[0, 1.3], [d, 1.0, sai]]), y: 960 }, c => { fundo(c, 'lona', k => P.lona(k));
  P.plateia(c, { t: g, y: 560, filas: 4, passo: 290, esc: .66, f: (i, r) => ({ olhos: i % 3 ? 'abertos' : 'feliz', boca: 'aberta', olhar: [0, -.6], bE: i % 2 ? [-2.5, Math.sin(g * 9 + i) * .4] : [-.4, 0], bD: i % 3 ? [2.5, Math.sin(g * 9 + i) * .4] : [.4, 0], dy: -Math.abs(Math.sin(g * 7 + i * 1.7)) * 24 }), som: () => 1 }); });
  for (let i = 0; i < 26; i++) { const y = (i * 137 + t * 520) % 2000 - 60; c.save(); c.translate((i * 211) % 1080 + Math.sin(t * 4 + i) * 30, y); c.rotate(t * 5 + i); c.fillStyle = ['#ffd84d', '#7fd0e0', '#ff7a6b', '#a9d6b0'][i % 4]; c.fillRect(-12, -7, 24, 14); c.restore(); } }
// 17. Lia sobe
function sobe(c, t, g, d) { const p = g * 7, y = mix(1500, 1180, t / d); camera(c, { z: 1.05 }, c => { c.save(); c.translate(0, (t * 300) % 170 - 170); fundo(c, 'lona', k => P.lona(k)); c.restore();
  P.feixe(c, 1200, 1900, -.75, 2300, 40, 330, .35); for (const l of [-1, 1]) linha(c, [[540 + l * 130, -300], [540 + l * 130, 2300]], 16, '#fff3dc'); for (let i = -2; i < 16; i++) { const Y = i * 150 + (t * 260) % 150; linha(c, [[410, Y], [670, Y]], 28, TINTA); linha(c, [[410, Y], [670, Y]], 13, '#ffd84d'); }
  sombra(c, k => boneco(k, LIA, { x: 780, y: y - 60, s: 1.35, costas: 1, t: g, bE: [-2.6 - Math.sin(p) * .3, .2], bD: [2.6 - Math.sin(p) * .3, -.2], pE: [-.4 - Math.sin(p) * .4, .5], pD: [.4 - Math.sin(p) * .4, -.5] }), { alfa: .4 });
  boneco(c, LIA, { x: 540, y, s: 1.25, costas: 1, t: g, bE: [-2.6 - Math.sin(p) * .3, .2], bD: [2.6 - Math.sin(p) * .3, -.2], pE: [-.4 - Math.sin(p) * .4, .5], pD: [.4 - Math.sin(p) * .4, -.5], cab: Math.sin(p) * .05 }); }); }
// 18. A do pipoqueiro some
const sombraChao = (c, v, p, a) => a > .01 && sombra(c, k => { k.translate(p.x + 20, p.y); k.transform(1, 0, -.75, .62, 0, 0); boneco(k, v, { ...p, x: 0, y: 0 }); }, { alfa: .5 * a, cor: '#3a1a40' });
export function apaga(t, t0, d = .5) { const q = (t - t0) / d; return q < 0 ? 1 : q > 1 ? 0 : (1 - q) * (Math.sin(q * 38) > -.2 ? 1 : .25); }
function pipoqueiro(c, t, g, d) {
  const ts = T(18, 'sumiu') - .05, a = apaga(g, ts), n = T(18, 'sombra') - .1;
  camera(c, { z: chave(g, [[T(18), 1], [n, 1.03], [n + .35, 1.25, mola], [ts + 2, 1.3]]), y: chave(g, [[n, 960], [n + .35, 1130, sai]]), x: chave(g, [[n, 540], [n + .35, 520]]) }, c => {
    fundo(c, 'circo', P.picadeiro);
    const v = { x: 640, y: 1440, s: 1.2, t: g }; if (a > .01) sombra(c, k => { k.translate(300, 1430); k.transform(1, 0, -.4, .55, 0, 0); P.carrinho(k, 0, 0, 1.15); }, { alfa: .5 * a, cor: '#3a1a40' }); sombraChao(c, PIPO, v, a);
    P.carrinho(c, 300, 1430, 1.15);
    const viu = g > ts + .25; boneco(c, PIPO, { ...v, olhar: viu ? [-.4, 1] : [-.5, 0], boca: viu ? 'o' : 'aberta', olhos: viu || g > n ? 'abertos' : 'feliz', sobr: viu ? 1.5 : .2, bE: [-1.6, -.6 + (viu ? 0 : Math.sin(g * 12) * .3)], bD: [.5, .3], cab: viu ? -.1 : 0 });
    for (let i = 0; i < 12; i++) { const q = viu ? .5 + i * .02 : ((g * 1.3 + i * .083) % 1); P.pipoca(c, 230 + i * 17 + Math.sin(i * 5) * 40, 800 - Math.sin(q * 3.14) * (190 + i % 4 * 50), 1.6); }
  });
  if (g > ts && g < ts + .6) onomatopeia(c, '?', 860, 560, g - ts - .2, 200, .15);
}
// 19. A da mãe
function daMae(c, t, g, d) { const ts = T(19, 'mãe') - .1, a = apaga(g, ts, .4), v = g > ts + .2;
  camera(c, { z: 1.06 + t * .04 }, c => { fundo(c, 'circoB', P.fundoArq);
    if (a > .01) sombra(c, k => { boneco(k, MAE, { x: 700, y: 1500, s: 1.5, t: g, bE: [-.6, 1.2], bD: [.6, -1.2] }); }, { alfa: .55 * a });
    if (true) sombra(c, k => boneco(k, CAIO, { x: 1040, y: 1640, s: 1.1, t: g }), { alfa: .55 });
    boneco(c, MAE, { x: 400, y: 1590, s: 1.4, t: g, bE: [-.6, 1.2], bD: v ? [1.2, 1.3] : [.6, -1.2], olhar: v ? [1, .1] : [0, -.7], boca: v ? 'grito' : 'sorriso', susto: v, sobr: v ? 2 : .3, cab: v ? .2 : -.05, incl: v ? .1 : 0 });
    boneco(c, CAIO, { x: 820, y: 1640, s: 1.05, t: g, olhar: v ? [-1, -.2] : [0, -.9], boca: v ? 'o' : 'sorriso', sobr: v ? 1.4 : 0 }); }); }
// 20. A minha: do chão ao rosto
function aMinha(c, t, g, d) { const ts = T(20, 'minha') - .05, a = apaga(g, ts, .45), sob = suave((g - ts - .5) / .5);
  camera(c, { y: mix(960, 700, 0), z: 1.02 + t * .03 }, c => { fundo(c, 'chao', P.chaoCirco);
    if (a > .01) sombra(c, k => boneco(k, CAIO, { x: 560, y: 1060, s: 1.25, t: g, bE: [-.4, 0], bD: [.4, 0] }), { alfa: .5 * a, cor: '#3a1a40' });
    tenis(c, 370, 1380, 1.1, -.05); tenis(c, 730, 1380, 1.1, .05); }); if (g > ts && g < ts + .7) onomatopeia(c, '...', 560, 640, g - ts - .1, 170, 0); }
// 21-22. Oitocentas pessoas, onda de sombras apagando
function oitocentas(c, t, g, d) { const ts = T(22) - .1;
  camera(c, { z: chave(t, [[0, 1.12], [d, .99, suave]]) }, c => { fundo(c, 'lona', k => P.lona(k));
    P.plateia(c, { t: g, y: 440, filas: 5, passo: 285, esc: .62, f: (i, r) => { const v = g > ts + (4 - r) * .15 + .1; return { olhar: v ? [i % 2 ? 1 : -1, .4] : [0, -.8], boca: v ? (i % 2 ? 'grito' : 'aflita') : 'sorriso', susto: v, sobr: v ? 2 : 0, incl: v ? Math.sin(g * 14 + i) * .12 : 0, dy: v ? -Math.abs(Math.sin(g * 12 + i)) * 26 : -Math.abs(Math.sin(g * 5 + i)) * 10, bE: v ? [-2.5, Math.sin(g * 17 + i) * .5] : [-.4, 0], bD: v && i % 2 ? [2.5, .3] : [.4, 0] }; }, som: r => apaga(g, ts + (4 - r) * .15, .3) }); });
  tinge(c, `rgba(150,130,210,${.75 * suave((g - ts) / 1)})`); }
// 23. Lousa: o raciocínio errado
export function lousa(c, t, g) {
  const tv = T(23, 'você') - .1, tm = T(23, 'minuto') - .35, ts = T(23, 'tinha') - .35, gz = 'rgba(245,245,235,.92)', ap = suave((g - ts) / .55);
  const fig = (c, x, y, s) => { circ(c, x, y - 250 * s, 62 * s, null, 12); };
  camera(c, { z: 1 + t * .02, rot: Math.sin(t) * .006 }, c => { fundo(c, 'lousa', k => { k.fillStyle = '#c98a52'; k.fillRect(-300, -300, 1700, 2600); caixa(k, 40, 220, 1000, 1180, 14, '#2f5a50', 14); k.save(); k.beginPath(); k.rect(48, 228, 984, 1164); k.clip(); for (let i = 0; i < 9; i++) { k.fillStyle = 'rgba(255,255,255,.035)'; k.beginPath(); k.ellipse((i * 311) % 1000, 300 + (i * 197) % 1000, 260, 70, -.4, 0, 7); k.fill(); } k.restore(); });
    const fr = Math.floor(g * 8), bo = (p, i) => [p[0] + Math.sin(i * 7 + fr * 3.1) * 5, p[1] + Math.cos(i * 5 + fr * 2.3) * 5]; const giz = (pts, k0) => { pts = pts.map(bo); const n = Math.max(2, Math.ceil(pts.length * lim(k0))); if (k0 > 0) linha(c, pts.slice(0, n), 13, gz); };
    const pes = (x, k0, ch) => { if (k0 <= 0) return; const cx = x, cy = 640; giz([...Array(25)].map((_, i) => [cx + Math.sin(i * .262) * 74, cy - Math.cos(i * .262) * 74]), k0 * 2); giz([[cx, cy + 74], [cx, cy + 200], [cx, cy + 290]], k0 * 2 - .5); giz([[cx - 90, cy + 190], [cx, cy + 130], [cx + 90, cy + 190]], k0 * 2 - .7); giz([[cx - 70, cy + 430], [cx, cy + 290], [cx + 70, cy + 430]], k0 * 2 - .9); if (ch && k0 > .5) { c.save(); c.globalAlpha = .5 * lim(k0 * 2 - 1); for (let i = 0; i < 9; i++) linha(c, [[cx - 60, cy - 50 + i * 50], [cx + 60, cy - 90 + i * 50]], 16, gz); c.restore(); } };
    pes(290, lim((g - tv) / .5)); pes(790, lim(t / .5), 1);
    if (g > tm) { const k = lim((g - tm) / .4); giz([[410, 800], [500, 800], [590, 800], [670, 800]], k); if (k >= 1) giz([[630, 760], [675, 800], [630, 840]], 1); c.globalAlpha = k; texto(c, '1 MIN', 540, 720, 72, gz, null); c.globalAlpha = 1; }
    const kd = t < .5 ? [790, t / .5] : g > tv && g < tv + .5 ? [290, (g - tv) / .5] : g > tm && g < tm + .45 ? [mix(410, 670, (g - tm) / .45), -1] : null; if (kd) { const [x, q] = kd, X = q < 0 ? x : x + Math.sin(q * 19) * 80, Y = q < 0 ? 800 : 580 + q * 480; mao(c, X + 70, Y + 150, -.3, { manga: CAIO.roupa, aberta: .3, s: 1.0 }); caixa(c, X - 6, Y - 6, 26, 70, 8, '#fffdf6', 6); }
    // apagador: some a sombra, depois a pessoa
    if (ap > 0) { const l2 = suave((g - ts - .5) / .45); for (const [x, k] of [[790, ap], [290, l2]]) if (k > 0) { c.save(); c.globalAlpha = .96; c.beginPath(); c.rect(x - 250, 500, 510, 640 * k); c.clip(); c.fillStyle = '#2f5a50'; c.fillRect(x - 250, 500, 510, 640); c.fillStyle = 'rgba(255,255,255,.09)'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(x, 560 + i * 100, 180, 40, -.25, 0, 7); c.fill(); } c.restore(); }
      const x = mix(790, 290, l2), y = 500 + 640 * (l2 > 0 ? l2 : ap), w = Math.sin(g * 40) * 40; if (g < ts + 1.1) { caixa(c, x - 110 + w, y - 40, 220, 96, 12, '#e8c79a'); caixa(c, x - 110 + w, y + 30, 220, 34, 6, '#5a3a4a', 8); mao(c, x + w + 30, y + 90, -.15, { pele: CAIO.pele, manga: CAIO.roupa, aberta: .2, s: 1.0 }); } }
  });
}

export const cenas = () => [
  { ini: 0, desenha: abertura },
  { ini: T(0, 'toda') + .12, entra: 'chicote', desenha: confere },
  { ini: T(0, 'vive') + .3, entra: 'mergulho', ponto: [540, 500], desenha: adiantada },
  { ini: T(1) - .1, entra: 'ponte', ponte: pBanana, desenha: pes },
  { ini: T(2) - .08, entra: 'vertical', sentido: -1, desenha: nico, levaT: [.3, .12], leva: (c, u, g) => { c.translate(mix(900, 330, u), mix(500, 420, u) - Math.sin(u * 3.14) * 330); c.scale(2.6 - u * 1.2, 2.6 - u * 1.2); banana(c, 0, 0, u * 14); } },
  { ini: T(3) - .1, entra: 'chicote', desenha: bu, levaT: [.3, .4], leva: (c, u) => { c.translate(mix(300, 1400, u), 820 - Math.sin(u * 7) * 160); c.rotate(u * 7); c.scale(3 - u, 3 - u); forma(c, q => { q.moveTo(-70, -40); q.quadraticCurveTo(0, -70, 70, -36); q.lineTo(56, 60); q.quadraticCurveTo(0, 34, -56, 66); q.closePath(); }, '#fffdf6', 6); } },
  { ini: T(4) - .06, desenha: cha },
  { ini: T(5) - .08, desenha: abilio, levaT: [.34, .4], leva: (c, u) => { const y = mix(2500, -900, u); P.nuvem(c, [...Array(14)].map((_, i) => [(i * 173) % 1200 - 60, y + (i * 97) % 520 - 260 + Math.sin(u * 9 + i) * 30, 170 + i % 3 * 50]), '#fffaf2', 8); } },
  { ini: T(5, 'cliente') - .15, entra: 'mergulho', ponto: [820, 860], desenha: V.porta },
  { ini: T(5, 'já') - .05, entra: 'chicote', desenha: embrulha },
  { ini: T(6) - .06, desenha: receita },
  { ini: T(7) - .08, entra: 'chicote', desenha: mania },
  { ini: T(7, 'toda') - .05, entra: 'chicote', desenha: acende, levaT: [.4, .45], leva: (c, u) => { const a = u * 3.14, x = mix(1200, -120, u), y = 760 - Math.sin(a) * 420; c.fillStyle = u < .5 ? 'rgba(255,190,110,.35)' : 'rgba(210,220,255,.25)'; c.beginPath(); c.arc(x, y, 210, 0, 7); c.fill(); circ(c, x, y, 120, u < .5 ? '#ffb45a' : '#ffeeb0', 10); if (u >= .5) for (const [i, j, r] of [[-36, -30, 22], [30, 20, 30], [-20, 50, 14]]) circ(c, x + i, y + j, r, '#ead08a', 0); } },
  { ini: T(8) - .04, desenha: medo },
  { ini: T(9) + .02, entra: 'vertical', sentido: -1, desenha: lia1 },
  { ini: T(10) - .1, entra: 'vertical', desenha: trapezista },
  { ini: T(11) - .06, entra: 'chicote', desenha: alto },
  { ini: T(11, 'solta') - .1, entra: 'mergulho', ponto: [540, 420], desenha: giros },
  { ini: T(11, 'agarra') - .06, desenha: agarrao },
  { ini: T(12) - .06, entra: 'mergulho', desenha: semRede },
  { ini: T(13) + .05, entra: 'vertical', sentido: -1, desenha: V.distrai },
  { ini: T(15) - .08, entra: 'chicote', desenha: cartaz },
  { ini: T(16) - .06, desenha: cheia, levaT: [.36, .4], leva: (c, u) => { for (let i = 0; i < 42; i++) P.pipoca(c, (i * 197) % 1140 - 30, mix(-700, 2700, u) + (i * 311) % 1100 - 550, 6 + i % 3); } },
  { ini: T(17) - .06, entra: 'vertical', desenha: sobe },
  { ini: T(18) - .08, entra: 'vertical', desenha: pipoqueiro },
  { ini: T(19) + .1, entra: 'chicote', desenha: daMae },
  { ini: T(20) - .05, desenha: aMinha },
  { ini: T(21) - .1, entra: 'vertical', sentido: -1, desenha: oitocentas },
  { ini: T(22) - .1, entra: 'chicote', desenha: V.nenhuma },
  { ini: T(23) - .1, entra: 'flash', corFlash: '#f5f5eb', desenha: lousa },
];
export const eventos = () => [
  { t: .04, som: 'escorrega' }, { t: .72, som: 'tombo', vol: 1.5 }, { t: .76, som: 'baque', vol: .6 }, { t: T(0, 'minuto'), som: 'tic', vol: 1.4 }, { t: T(0, 'minuto') + .1, som: 'pop' }, { t: T(1, 'escorrega') + .1, som: 'escorrega', vol: .6 }, { t: T(1, 'desvia') - .1, som: 'pop' }, { t: T(1, 'casca'), som: 'toc' },
  { t: T(2) + .25, som: 'pop', vol: .7 }, { t: T(2, 'espirra') + .1, som: 'atchim', vol: .5 }, { t: Tf(2) - .14, som: 'atchim' }, { t: T(3) + .2, som: 'pop', vol: 1.4 }, ...[.32, .44, .56].map(x => ({ t: T(4) - .06 + x, som: 'gota' })),
  { t: T(5, 'vê'), som: 'plim' }, { t: T(5, 'cliente') - .1, som: 'plim', vol: .9 }, { t: T(5, 'cliente') + .15, som: 'pop', vol: .6 }, { t: T(5, 'embrulha') + .1, som: 'pop' }, { t: T(5, 'bolo') - .1, som: 'plim', vol: .7 }, { t: T(6, 'ele') - .05, som: 'toc' }, { t: T(7, 'acende') + .05, som: 'clic' },
  ...[0, 1, 2, 3, 4].map(i => ({ t: T(8, 'medo') + .1 + i * .11, som: 'clic', vol: .8 })), { t: T(9, 'Lia') - .1, som: 'escorrega', vol: .7 }, { t: T(9, 'medo') - .05, som: 'pop', vol: .8 }, { t: T(10) - .05, som: 'queda' }, { t: T(10) + .35, som: 'tombo', vol: .8 }, { t: T(10) + .4, som: 'estrela' },
  ...['gira', 'três', 'vezes'].map(w => ({ t: T(11, w), som: 'chicote', vol: .8 })), { t: T(11, 'mão'), som: 'toc', vol: 1.4 }, { t: T(14, 'distrai'), som: 'chicote', vol: .4 }, { t: T(15) + .05, som: 'pop' }, { t: T(17) - .1, som: 'tambor', vol: .8 },
  { t: T(18, 'sumiu') - .05, som: 'some', vol: 1.3 }, { t: T(19, 'mãe') - .1, som: 'some', vol: 1.3 }, { t: T(20, 'minha') - .05, som: 'some', vol: 1.5 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ t: T(22) - .1 + i * .13, som: 'some', vol: .8 })), { t: T(22) + .75, som: 'baque', vol: .8 },
  { t: T(23, 'tinha') - .35, som: 'rasga', vol: .5 }, { t: T(23, 'tinha') + .1, som: 'rasga', vol: .5 },
];
