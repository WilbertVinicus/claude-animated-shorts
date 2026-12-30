// Ato 3: o escuro, a luz, o aplauso, o quarto, a piada final e a emenda (frases 58 a 79)
import { W, H, TINTA, lim, suave, sai, mola, cresce, mix, chave, forma, circ, caixa, linha, boneco, cabeca, sombra, fundo, camera, onomatopeia, escuro, tinge, texto, T, Tf } from '../motor.js';
import * as P from './pecas.js';
import { olhos, agarra, abertura } from './ato1.js';
import * as V from './v2.js';
import { maosLanterna } from './ato2.js';
const { CAIO, CAIO_P, LIA, LIA_P, MAE, NICO, ABILIO, PIPO, PARCEIRO, CHAO, banana, mao, busto, noChao, gente } = P;

// 58. Os mesmos dois olhos da cena 8
function medo(c, t, g) { const m = g > T(58, 'medo'); olhos(c, t, { x: m ? 0 : Math.sin(t * 8), med: m, pisca: t > .3 && t < .38 }); }
// 59. Ela caindo no escuro
function caindo(c, t, g, d) { c.fillStyle = '#090719'; c.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { const y = 2000 - (i * 173 + t * 700) % 2200; linha(c, [[(i * 197) % 1080, y], [(i * 197) % 1080, y + 120]], 5, 'rgba(120,130,220,.28)'); }
  const b = suave((g - T(59, 'estava') + .2) / .3); c.save(); c.translate(540, 760 + Math.sin(t * 3) * 14); c.rotate(-.35 + t * .22); boneco(c, LIA, { y: 420 * 1.1, s: 1.1, t: g, alc: 1.4, bE: [-2.5, -.2], bD: [2.5, .2], pE: [-.5, .7], pD: [.3, .5], olhar: [0, -1], boca: 'grito', susto: 1, sobr: 2 }); c.restore(); tinge(c, 'rgba(118,126,225,1)'); }
// 60. Olhos bravos, tapas
function decide(c, t, g) { const bs = [T(60, 'de'), Tf(60) - .1], im = bs.reduce((m, b) => Math.max(m, g > b ? Math.exp(-(g - b) * 11) : 0), 0); c.fillStyle = '#090719'; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .55; maosLanterna(c, g, { y: 330, rot: im * .16, tapa: bs.reduce((m, b) => Math.max(m, chave(g, [[b - .16, 0], [b, 1, cresce], [b + .14, .1, sai]])), 0), on: im > .6 ? 1 : 0 }); c.restore(); tinge(c, `rgba(${90 + im * 160},${90 + im * 120},${170 + im * 40},1)`); olhosSobre(c, suave((t - .1) / .15), g, im); bs.forEach((b, i) => onomatopeia(c, 'TOC!', 270 + i * 520, 400 + i * 60, g - b, 150, i ? .1 : -.1)); }
function olhosSobre(c, t, g, im) { c.save(); c.translate(540 + Math.sin(g * 90) * im * 22, 620); c.scale(2.1, 2.1); for (const l of [-1, 1]) { c.save(); c.beginPath(); c.moveTo(l * 56 - 44, l > 0 ? mix(-54, 4, t) : mix(-54, -40, t)); c.lineTo(l * 56 + 44, l > 0 ? mix(-54, -40, t) : mix(-54, 4, t)); c.lineTo(l * 56 + 44, 50); c.lineTo(l * 56 - 44, 50); c.clip(); forma(c, k => k.ellipse(l * 56, 0, 36, 45, 0, 0, 7), '#fffaf0', 0); c.fillStyle = '#090719'; c.beginPath(); c.arc(l * 56, 6, 17, 0, 7); c.fill(); c.restore(); } c.restore(); }
// 61. Clic
function clic(c, t, g) { const k = sai(t / .3), h = c.createRadialGradient(540, 800, 20, 540, 800, 1100); c.fillStyle = '#090719'; c.fillRect(0, 0, W, H); h.addColorStop(0, '#fffbe6'); h.addColorStop(.35 * k + .01, `rgba(255,226,130,${.95 * k})`); h.addColorStop(1, 'rgba(255,200,90,0)'); c.fillStyle = h; c.fillRect(0, 0, W, H); c.save(); c.translate(540, 800); c.rotate(g * .6); P.riscos(c, 0, 0, 20, 330 * k, 900 * k, 'rgba(255,240,180,.4)', 24); c.restore(); circ(c, 540, 800, 300 * k, '#fff6cf', 22); circ(c, 540, 800, 240 * k, '#fffdf0', 0); if (t > .02) { c.save(); c.translate(540, 800); const s = mola(t / .15); c.scale(s, s); texto(c, 'CLIC', 0, 0, 150, '#e8574a', null); c.restore(); } }
// 62. O risco de luz atravessa o circo
const cone = (x0, y0, x1, y1, l0, l1) => k => { const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a), ny = Math.cos(a); k.beginPath(); k.moveTo(x0 + nx * l0, y0 + ny * l0); k.lineTo(x1 + nx * l1, y1 + ny * l1); k.arc(x1, y1, l1, a + Math.PI / 2, a - Math.PI / 2, true); k.lineTo(x0 - nx * l0, y0 - ny * l0); k.closePath(); k.fill(); };
const poeira = (c, g, x0, y0, x1, y1) => { for (let i = 0; i < 40; i++) { const q = (i * .137 + g * .05) % 1, d = ((i * 53) % 100 / 50 - 1) * mix(20, 190, q); c.fillStyle = `rgba(255,246,210,${.25 + .5 * Math.abs(Math.sin(g * 2 + i))})`; c.beginPath(); c.arc(mix(x0, x1, q) + d * .7, mix(y0, y1, q) + d * .7, 3 + i % 4, 0, 7); c.fill(); } };
function risco(c, t, g, d) { const k = suave((g - T(62, 'risco') + .1) / .6), x1 = mix(200, 700, k), y1 = mix(1360, 520, k);
  camera(c, { z: chave(t, [[0, 1.12], [d, 1.0]]), y: 900 }, c => { fundo(c, 'lona', q => P.lona(q)); P.plateia(c, { t: g, y: 960, filas: 2, passo: 290, esc: .66, f: (i, r, j) => ({ olhar: [(j < 3 ? 1 : -1) * .5, -1], boca: 'o', sobr: 1.5 }) });
    const f = cone(150, 1420, x1, y1, 22, 60 + 170 * k); c.save(); f && escuro(c, .97, f, { luz: 'rgba(255,214,110,.42)' }); c.restore(); if (k > .5) poeira(c, g, 150, 1420, x1, y1); boneco(c, CAIO, { x: 130, y: 1960, s: 1.15, costas: 1, t: g, bD: [2.0, .5], mao: k => { k.rotate(Math.PI - .3); P.lanterna(k, 1, .55); } }); }); }
// 63. Na ponta dele, duas mãos (cena parada até o agarrão)
function maosNaLuz(c, t, g, d) { const ta = T(64, 'agarrou') - .02, b = g > ta, k = chave(g, [[T(63), 0], [T(63, 'mãos'), .72, suave], [ta - .12, .8, x => x], [ta, 1, cresce]]), tr = b ? Math.exp(-(g - ta) * 8) * 30 : 0, treme = Math.sin(g * 50) * 3 * (1 - (b ? 1 : 0));
  camera(c, { z: chave(g, [[T(63), 1], [ta - .1, 1.1], [ta + .05, 1.25, mola], [ta + 2, 1.3]]), y: 860 }, c => { fundo(c, 'lonaB', q => P.lona(q), 7); escuro(c, .97, q => { q.beginPath(); q.arc(540 + treme, 790 + treme, 520, 0, 7); q.fill(); }, { luz: 'rgba(255,214,110,.5)', borda: 40 });
    c.save(); c.translate(Math.sin(g * 90) * tr, Math.cos(g * 77) * tr); mao(c, mix(1020, 610, k), mix(210, 660, k), Math.PI + .62, { pele: PARCEIRO.pele, manga: PARCEIRO.roupa, aberta: b ? .15 : 1, s: 1.75 }); mao(c, mix(60, 490, k), mix(1330, 900, k), .62, { pele: LIA.pele, manga: LIA.roupa, aberta: b ? .15 : 1, s: 1.75 }); if (b) { const e = lim((g - ta) / .4); if (e < 1) P.riscos(c, 550, 780, 16, 200 + e * 260, 270 + e * 460, `rgba(255,246,200,${1 - e})`, 20); } c.restore(); tinge(c, 'rgba(255,232,180,1)'); });
  onomatopeia(c, 'PÁ!', 830, 380, g - ta, 190, .1); }
// 65. Um minuto no escuro
function risco1min(c, t, g, d) { const s = Math.sin(g * 1.7) * .1; camera(c, { z: chave(t, [[0, 1.12], [d, .98]]), y: 900 }, c => { fundo(c, 'circo', P.picadeiro);
  const L = 520, x = 640 - Math.sin(s) * 900, y = 560; escuro(c, .975, cone(170, 1400, x, 700, 18, 330), { luz: 'rgba(255,214,110,.34)' }); poeira(c, g, 170, 1400, x, 700);
  P.trapezio(c, 640, -500, L + 330, s, (b, Z) => { b(c); c.save(); c.translate(0, Z); c.rotate(Math.PI); boneco(c, PARCEIRO, { y: 120, s: .62, t: g, alc: 1.7, bE: [-2.8, -.25], bD: [2.8, .25], boca: 'dentes', olhos: 'forca' }); c.restore(); c.save(); c.translate(0, Z + 500 + 690 * .62); boneco(c, LIA, { s: .62, t: g, ...P.PEND, boca: 'sorriso', olhar: [-.6, .5], pE: [-.1 - s * 2, 0], pD: [.1 - s * 2, 0] }); c.restore(); });
  boneco(c, CAIO, { x: 150, y: 1760, s: .95, costas: 1, t: g, bD: [2.0, .5], mao: k => { k.rotate(Math.PI - .25); P.lanterna(k, 1, .55); } }); }); }
function segura(c, t, g, d) { c.fillStyle = '#090719'; c.fillRect(0, 0, W, H); camera(c, { z: 1 + t * .05, x: 540 + Math.sin(g * 44) * 3 }, c => { const h = c.createRadialGradient(540, 620, 60, 540, 700, 900); h.addColorStop(0, 'rgba(255,214,110,.75)'); h.addColorStop(1, 'rgba(255,214,110,0)'); c.fillStyle = h; c.fillRect(-100, -100, 1300, 2100); P.feixe(c, 540, 1010, 0, 1200, 90, 420, .5);
  busto(c, CAIO, 540 + Math.sin(g * 50) * 4, 1120, 1.9, { t: g, olhar: [0, -1], boca: g > T(65, 'aceso') ? 'sorriso' : 'aflita', sobr: 2, suor: 1, lagrima: g > T(65, 'risco') }); c.save(); c.translate(540, 1230); P.lanterna(c, 1, 1.25); c.restore(); for (const l of [-1, 1]) mao(c, 540 + l * 80, 1510, -l * .5, { manga: CAIO.roupa, aberta: .2, s: 1.05, lado: l }); }); }
// 66. A luz volta, ninguém bate palma
function voltou(c, t, g, d) { const l = T(66, 'luz') - .05, k = suave((g - l) / .18); camera(c, { z: chave(g, [[T(66), 1.02], [T(66, 'ninguém'), 1.04], [Tf(66), 1.12]]) }, c => { fundo(c, 'lona', q => P.lona(q)); P.plateia(c, { t: 0.3, y: 500, filas: 4, passo: 290, esc: .74, f: (i) => ({ olhar: [0, -1], boca: i % 4 ? 'o' : 'dentes', sobr: 1.8, bE: [-.5, 1.4], bD: [.5, -1.4] }) });
  for (let i = 0; i < 7; i++) { const q = lim((g - T(66, 'bater') - i * .09) / .5); if (q > 0) P.pipoca(c, 200 + i * 120, mix(-60, 1500 - (i % 3) * 200, q * q), 2.2); } }); if (k < 1) escuro(c, 1 - k, null); }
// 67-68. As sombras aplaudem
const palmas = (g, i, v = 17) => { const b = Math.sin(g * v + i * 1.3) * .5 + .5; return { alc: 1.25, bE: [-1.5, mix(3.5, 2.3, b) - 0], bD: [1.5, -mix(3.5, 2.3, b)] }; };
function sombrasTiveram(c, t, g, d) { const n = T(68), pul = g > T(68, 'pé') - .1; camera(c, { z: chave(g, [[T(67), 1.25], [n, 1.15], [n + .5, 1.0, suave], [Tf(68), .97]]), y: 930 }, c => { fundo(c, 'lona', q => P.lona(q)); const h = c.createRadialGradient(540, 700, 100, 540, 700, 900); h.addColorStop(0, 'rgba(255,236,170,.7)'); h.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = h; c.fillRect(-300, -200, 1700, 2000);
    const ap = suave((g - T(67) + .1) / .35);
    for (const [r, y, s, n, dx, al] of [[0, 560, .36, 6, 205, .36], [1, 1170, .72, 3, 385, .7]]) sombra(c, k => { for (let j = 0; j < n; j++) { const i = r * 8 + j, v = [CAIO, MAE, NICO, LIA, CAIO, NICO][(j + r * 2) % 6], h = 8 + 95 * Math.abs(Math.sin(g * 11 + i * .9));
      k.save(); k.translate(540 + (j - (n - 1) / 2) * dx, y - (pul ? Math.abs(Math.sin(g * 8 + i)) * 60 : 0) + (1 - ap) * 700); k.scale(s, s); boneco(k, v, { t: 0 });
      for (const l of [-1, 1]) { linha(k, [[l * 80, -360], [l * 270, -590], [l * (h + 34), -870]], 52, TINTA); linha(k, [[l * (h + 30), -880], [l * (h * .8 + 24), -960]], 74, TINTA); } k.restore(); } }, { alfa: al, cor: '#2a1040' });
    P.plateia(c, { t: .3, y: 1230, filas: 1, passo: 290, esc: .78, f: () => ({ olhar: [0, 0], boca: 'o', sobr: 1.8 }) }); });
  if (g > T(68, 'aplaudindo') - .1) for (let i = 0; i < 5; i++) onomatopeia(c, 'CLAP', 150 + (i * 397) % 800, 260 + (i * 211) % 500, g - T(68, 'aplaudindo') + .1 - i * .12, 90, (i % 3 - 1) * .15); }
// 69. A nossa vez
const confete = (c, t, n = 60) => { for (let i = 0; i < n; i++) { const y = (i * 137 + t * (500 + i % 5 * 60)) % 2100 - 80; c.save(); c.translate((i * 211) % 1080 + Math.sin(t * 4 + i) * 36, y); c.rotate(t * 5 + i); c.fillStyle = ['#ffd84d', '#7fd0e0', '#ff7a6b', '#a9d6b0', '#c9a0dc'][i % 5]; c.fillRect(-15, -9, 30, 18); c.restore(); } };
function nossaVez(c, t, g, d) { const v = T(69, 'nossa') - .5; if (g < v) return relogioFinal(c, t, g); const p = i => Math.abs(Math.sin(g * 8.5 + i * 1.1));
  camera(c, { z: chave(g, [[v, 1.25], [v + .4, 1.03, mola], [v + 3, 1.0]]), rot: Math.sin(g * 8.5) * .012 }, c => { fundo(c, 'lona', q => P.lona(q)); P.plateia(c, { t: g, y: 500, filas: 3, passo: 280, esc: .7, f: i => ({ olhos: 'feliz', boca: 'aberta', dy: -p(i) * 46, ...palmas(g, i) }) });
    boneco(c, MAE, { x: 180, y: 1660 - p(1) * 50, s: 1.0, t: g, olhos: 'feliz', boca: 'aberta', lagrima: 1, ...palmas(g, 1) }); boneco(c, PIPO, { x: 900, y: 1660 - p(2) * 50, s: 1.0, t: g, olhos: 'feliz', boca: 'aberta', ...palmas(g, 2) }); boneco(c, CAIO, { x: 540, y: 1700 - p(0) * 90, s: 1.2, t: g, olhos: 'feliz', boca: 'aberta', bE: [-2.6, -.2], bD: [2.6, .2], mao: k => { k.rotate(Math.PI); P.lanterna(k, 1, .5); } }); }); confete(c, t); }
function relogioFinal(c, t, g) { camera(c, { z: 1 + t * .06 }, c => { fundo(c, 'lonaB', q => P.lona(q), 7); P.relogio(c, 540, 800, 330, lim(t / .8) * 1); for (const l of [-1, 1]) busto(c, l < 0 ? NICO : gente(9), 540 + l * 330, 1560, 1.0, { t: g, olhar: [-l * .5, -1], boca: 'o' }); }); }
// 70-74. O quarto
function quartoDois(c, t, g, d, foco) { const z = foco === 0 ? chave(t, [[0, 1.0], [d, 1.08]]) : foco === 1 ? 1.75 + t * .04 : 1.75 + t * .03;
  camera(c, { z, x: foco === 1 ? 320 : foco === 2 ? 770 : 540, y: foco ? 1010 : 960 }, c => { fundo(c, 'quartoN', k => { P.quarto(k); k.fillStyle = 'rgba(15,12,60,.35)'; k.fillRect(-300, -300, 1700, 2600); });
    for (const [x, q] of [[290, '#e8574a'], [800, '#5fa8c4']]) { caixa(c, x - 230, 960, 460, 300, 36, '#a86b3c', 10); caixa(c, x - 185, 1010, 370, 160, 60, '#fff6ea', 9); }
    const ch = g < T(70, 'dormir') - .3; const lx = 800;
    c.save(); c.translate(290, 1150); c.scale(1.02, 1.02); cabeca(c, CAIO_P, { t: g, olhar: [.9, 0], boca: foco === 1 && g < T(72, 'eu') ? (Math.sin(g * 20) > 0 ? 'o' : 'reta') : g > T(73) ? 'o' : 'sorriso', sobr: g > T(72) ? 1.1 : .2 }); c.restore();
    if (ch) boneco(c, LIA_P, { x: mix(1250, 800, lim(t / .8)), y: 1660 - Math.abs(Math.sin(t * 9)) * 50, ...P.anda(t, 11), s: 1.1, t: g, olhar: [-1, 0], boca: 'sorriso', bE: [-.8, 1.7], bD: [.6, .3], maoE: k => caixa(k, -120, -60, 240, 130, 60, '#fff6ea', 9) });
    else { c.save(); c.translate(lx, 1150); c.scale(1.02, 1.02); cabeca(c, LIA_P, { t: g, olhar: [g > T(73) && g < T(74, 'minha') - .1 ? -.2 : -.9, g > T(73) && g < T(74, 'minha') - .1 ? .9 : 0], boca: foco === 2 && g < Tf(74) ? (Math.sin(g * 18) > .2 ? 'o' : 'reta') : g > Tf(74) ? 'sorriso' : 'reta', sobr: 1.0 }); c.restore(); }
    for (const [x, q] of [[290, '#e8574a'], ...(ch ? [] : [[800, '#5fa8c4']])]) { forma(c, k => { k.moveTo(x - 235, 1170); k.quadraticCurveTo(x, 1120, x + 235, 1170); k.lineTo(x + 262, 2300); k.lineTo(x - 262, 2300); k.closePath(); }, q, 10); for (const y of [1260, 1420, 1580]) linha(c, [[x - 236, y], [x + 236, y]], 16, 'rgba(255,240,210,.4)'); for (const l of [-1, 1]) circ(c, x + l * 110, 1164, 28, CAIO.pele, 8); }
    // lanterna no meio
    caixa(c, 490, 1190, 110, 900, 10, '#8a5a9a', 9); const h = c.createRadialGradient(545, 960, 20, 545, 900, 560); h.addColorStop(0, 'rgba(255,220,120,.75)'); h.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = h; c.fillRect(-100, 200, 1300, 1400); P.feixe(c, 545, 1010, 0, 900, 34, 230, .55); c.save(); c.translate(545, 1065); P.lanterna(c, 1, .5); c.restore();
  }); }
const q0 = (c, t, g, d) => quartoDois(c, t, g, d, 0), q1 = (c, t, g, d) => quartoDois(c, t, g, d, 1), q2 = (c, t, g, d) => quartoDois(c, t, g, d, 2);
// 74b. As duas mãos na lanterna
function maosJuntas(c, t, g, d) { c.fillStyle = '#1c1747'; c.fillRect(0, 0, W, H); camera(c, { z: 1 + t * .04 }, c => { const h = c.createRadialGradient(540, 560, 40, 540, 700, 900); h.addColorStop(0, 'rgba(255,220,120,.9)'); h.addColorStop(1, 'rgba(255,220,120,0)'); c.fillStyle = h; c.fillRect(-100, -100, 1300, 2100); P.feixe(c, 540, 720, 0, 1000, 150, 420, .6); c.save(); c.translate(540, 900); P.lanterna(c, 1, 2.0); c.restore(); mao(c, 470, 1270, .42, { manga: CAIO_P.roupa, aberta: .2, s: 1.15 }); const k = sai((t - .05) / .35); mao(c, mix(1300, 640, k), mix(1500, 1190, k), -.55, { manga: LIA_P.roupa, aberta: .25, s: 1.4, lado: -1 }); }); }
// 75-76. Bolo de mercado
function placa(c, t, g, d) { const tb = T(75, 'trocou') + .1, tm = T(75, 'Bolo') - .05, k = lim((g - tb) / .4), n = mola((g - tm) / .3) * (g > tm);
  camera(c, { z: chave(g, [[T(75), 1.12], [tm + .3, 1.02, suave], [Tf(75), 1.06]]) }, c => { loja(c); if (k < 1) { c.save(); c.translate(540, 560 + cresce(k) * 1300); c.rotate(cresce(k) * 1.4); caixa(c, -400, -90, 800, 180, 20, '#fff3dc', 11); texto(c, 'Receita da família', 0, 4, 76, '#8a4a2c', null); c.restore(); }
    if (n) { c.save(); c.translate(540, 560); c.scale(n, n); caixa(c, -430, -110, 860, 220, 24, '#ffe14d', 13); texto(c, 'BOLO DE MERCADO', 0, 6, 88, '#c1272d', null); c.restore(); }
    boneco(c, ABILIO, { x: 300, y: 1610, s: 1.15, t: g, boca: g > tm ? 'aberta' : 'reta', olhos: g > tm + .4 ? 'feliz' : 'abertos', olhar: [.4, -1], bE: [-.5, .6], incl: Math.sin(g * 11) * .05, bD: [2.35 + Math.sin(g * 16) * .35, .25], mao: k => { k.rotate(Math.PI + .3); linha(k, [[0, 20], [0, -110]], 26, TINTA); linha(k, [[0, 20], [0, -110]], 12, '#c98a52'); caixa(k, -52, -150, 104, 52, 10, '#8fa3b8', 8); }, sobr: .8 }); }); }
function loja(c) { fundo(c, 'loja', k => { k.fillStyle = P.degrade(k, 0, 1400, '#7cc6e8', '#e8f4ea'); k.fillRect(-300, -300, 1700, 2600); for (const x of [120, 760]) P.nuvem(k, [[x, 180, 44], [x + 60, 160, 56], [x + 124, 184, 42]], '#fffdf6', 0); caixa(k, 40, 380, 1000, 1080, 10, '#f7b0a2', 11); for (let i = 0; i < 8; i++) forma(k, q => { const a = 60 + i * 120; q.moveTo(a, 700); q.lineTo(a + 120, 700); q.lineTo(a + 120, 800); q.arc(a + 60, 800, 60, 0, Math.PI); q.closePath(); }, i % 2 ? '#fff6ea' : '#f08aa5', 9); caixa(k, 130, 920, 430, 380, 10, '#cfeefc'); caixa(k, 660, 920, 270, 540, 10, '#8a5a44'); caixa(k, 700, 960, 190, 260, 8, '#cfeefc'); caixa(k, -300, 1460, 1700, 900, 0, '#e8cfa8', 10); }); }
function fila(c, t, g, d) { camera(c, { z: 1.03, x: 540 + t * 60 }, c => { loja(c); c.save(); c.translate(540, 560); caixa(c, -430, -110, 860, 220, 24, '#ffe14d', 13); texto(c, 'BOLO DE MERCADO', 0, 6, 88, '#c1272d', null); c.restore();
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const p = Math.abs(Math.sin(g * 9 + i + r)); boneco(c, gente(i + r * 9 + 3), { x: -260 + i * 200 + r * 90 + t * 70, y: 1520 + r * 150 - p * 16, s: .82, t: g, ...P.anda(g + i, 8), olhos: i % 2 ? 'feliz' : 'abertos', boca: 'aberta', olhar: [.8, -.4], ...(i % 3 === 0 ? { bD: [2.4, .3], mao: k => { k.rotate(Math.PI); k.scale(.55, .55); P.bolo(k, 0, 20); } } : {}) }); } }); }
// 77-79. A sombra escorrega de novo e o vídeo emenda no quadro 1
function final(c, t, g, d) { const te = T(77, 'escorregou') - .3, q = lim((g - te) / .55), sei = g > T(78) - .05, an = g < te, x = chave(g, [[T(77) - .1, -160], [te, 330, sai]]);
  camera(c, { z: chave(g, [[te, 1.04], [te + .6, 1.08], [T(78), 1.1], [T(78) + .2, 1.36, mola], [T(78) + 2, 1.42]]), x: chave(g, [[T(78), 540], [T(78) + .2, 420, sai]]), y: chave(g, [[T(78), 960], [T(78) + .2, 860, sai]]) }, c => { fundo(c, 'tarde', k => P.rua(k, P.TARDE));
    if (an) P.naParede(c, CAIO, { x: x + 90, y: 1500, s: 1.42, t: g, ...P.anda(g, 11) }, 230, 1.15);
    else sombra(c, k => { k.translate(mix(650, 760, q), mix(860, 1330, cresce(q)) - Math.sin(q * 3.14) * 260); k.rotate(-6.28 * q + (q >= 1 ? 7.75 : q * 1.47)); boneco(k, CAIO, { y: 600, s: 1.45, t: 0, bE: [-1.9 + Math.sin(g * 34) * .4, -.6], bD: [1.9, .6], pE: [-.9 + Math.sin(g * 20) * .3, .4], pD: [.9, -.4] }); }, { alfa: .5 });
    if (!an) sombra(c, k => { k.translate(mix(640, 980, q), 1380 - Math.sin(q * 3.14) * 900); k.scale(1.8, 1.8); banana(k, 0, 0, g * 9); }, { alfa: .5 }); noChao(c, x, 1600, 170);
    boneco(c, CAIO, { x, y: 1600, s: 1.42, t: g, ...(an ? P.anda(g, 11) : {}), incl: an ? .08 : 0, olhar: sei ? [0, 0] : [q > .5 ? 1 : 0, 0], palpebra: sei ? .48 : 0, susto: !sei && q > .5, boca: sei ? 'reta' : q > .5 ? 'grito' : 'sorriso', sobr: sei ? .2 : 1.4, ...(sei ? { bE: [-.8, 1.4], bD: [.8, -1.4], cab: Math.sin(g * 5) * .1 } : {}) }); });
  onomatopeia(c, 'PLOFT!', 760, 480, g - te - .55, 160, .1); }
function casca(c, t, g, d) { // a casca vem na lente e revela o quadro 1
  const e = lim((t - (d - .7)) / .6), tc = T(79, 'banana') - .1; const cx = mix(1300, 540, sai(t / .5)); if (e < .5) { camera(c, { z: 1 + t * .05 }, c => { fundo(c, 'calcada', k => { k.fillStyle = '#e6b98c'; k.fillRect(-300, -300, 1700, 2600); for (let y = -300; y < 2300; y += 230) linha(k, [[-300, y], [1400, y]], 8, 'rgba(90,50,60,.3)'); for (const x of [120, 540, 960]) linha(k, [[x, -300], [x, 2300]], 8, 'rgba(90,50,60,.18)'); }); noChao(c, cx, 1000, 330); c.save(); c.translate(cx, 830); c.scale(4, 4); c.rotate(.1 + (1 - sai(t / .5)) * 6 + Math.sin(g * 5) * .03); banana(c, 0, 0, 0); c.restore(); if (g > tc && e <= 0) P.riscos(c, 540, 830, 12, 330, 330 + sai((g - tc) / .3) * 110, '#fff3c4', 14); }); }
  else abertura(c, 0);
  if (e > 0) { c.save(); const fora = lim((e - .5) / .45); c.translate(540 - fora * 900, 900 + cresce(fora) * 5200); c.rotate(e * 5); const s = 4 + 34 * Math.sin(Math.PI * e); if (e < .96) { const z = e < .5 ? s : mix(38, 9, fora); c.scale(z, z); banana(c, 0, -8, 0); } c.restore(); } }

export const cenas = () => [
  { ini: T(58) - .02, desenha: medo },
  { ini: T(59) - .06, desenha: caindo },
  { ini: T(60) - .08, desenha: decide },
  { ini: T(61) - .02, desenha: clic },
  { ini: T(62) - .1, entra: 'flash', desenha: risco },
  { ini: T(63) - .1, entra: 'mergulho', ponto: [690, 460], desenha: maosNaLuz },
  { ini: T(65) - .14, entra: 'flash', desenha: risco1min },
  { ini: T(65, 'minuto') - .15, desenha: V.pendurada },
  { ini: T(65, 'só') - .08, entra: 'vertical', desenha: segura },
  { ini: T(66) - .12, desenha: voltou },
  { ini: T(67) - .12, entra: 'vertical', sentido: -1, desenha: sombrasTiveram },
  { ini: T(68, 'de') - .06, entra: 'mergulho', ponto: [540, 700], desenha: V.dePe },
  { ini: T(69) + .05, desenha: nossaVez },
  { ini: T(70) - .1, entra: 'flash', corFlash: '#1c1747', desenha: q0 },
  { ini: T(71) - .06, desenha: q2 },
  { ini: T(72) - .1, entra: 'chicote', sentido: -1, desenha: q1 },
  { ini: T(73) - .1, entra: 'chicote', desenha: q2 },
  { ini: Tf(74) - .15, desenha: maosJuntas },
  { ini: T(75) - .1, entra: 'flash', corFlash: '#fff3c4', desenha: placa },
  { ini: T(76) - .08, entra: 'chicote', desenha: fila },
  { ini: T(77) - .1, entra: 'chicote', desenha: final },
  { ini: T(79) - .08, desenha: casca },
];
export const eventos = () => [
  { t: T(58) + .1, som: 'coracao', vol: 1.2 }, { t: T(58) + 1.1, som: 'coracao', vol: 1.2 }, { t: T(59) + .3, som: 'coracao', vol: 1.3 }, { t: T(59) + 1.1, som: 'coracao', vol: 1.4 }, { t: T(60, 'de'), som: 'toc', vol: 1.3 }, { t: Tf(60) - .1, som: 'toc', vol: 1.5 },
  { t: T(61), som: 'clic', vol: 1.8 }, { t: T(61) + .03, som: 'estrela', vol: 1.2 }, { t: T(62, 'risco') - .1, som: 'chicote', vol: .7 }, { t: T(64, 'agarrou'), som: 'tombo', vol: 1.3 }, { t: T(64, 'agarrou') + .05, som: 'estrela' },
  { t: T(66, 'luz') - .05, som: 'baque', vol: .7 }, ...[0, 1, 2, 3].map(i => ({ t: T(66, 'bater') + .45 + i * .1, som: 'gota', vol: .8 })), { t: T(67) - .1, som: 'aplauso', vol: .45 }, { t: T(68, 'pé'), som: 'aplauso', vol: .6 }, ...[0, .2, .4, .6].map(x => ({ t: T(69) + .1 + x, som: 'tic' })), { t: T(69, 'nossa') - .5, som: 'aplauso', vol: 1.3 }, { t: T(69, 'nossa') - .5, som: 'estrela', vol: 1.2 },
  { t: T(75) + .2, som: 'toc', vol: .7 }, { t: T(75) + .6, som: 'toc', vol: .7 }, { t: T(75, 'trocou') + .1, som: 'queda', vol: .7 }, { t: T(75, 'Bolo') - .05, som: 'pop', vol: 1.3 }, { t: T(76), som: 'plim' }, { t: T(77, 'escorregou') - .32, som: 'escorrega' }, { t: T(77, 'escorregou') + .27, som: 'tombo' }, { t: T(79, 'banana') - .1, som: 'pop' }, { t: TEMPOS.duracao - .62, som: 'chicote' },
];
