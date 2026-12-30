// Ato 2: a contagem, o engano, a descoberta, a lanterna que falha (frases 24 a 57)
import { W, H, TINTA, lim, suave, sai, mola, cresce, mix, chave, forma, circ, caixa, linha, boneco, cabeca, sombra, fundo, camera, onomatopeia, escuro, tinge, texto, T, Tf } from '../motor.js';
import * as P from './pecas.js';
import { olhos } from './ato1.js';
const { CAIO, LIA, MAE, NICO, ABILIO, PIPO, PALHACO, PARCEIRO, mao, busto, noChao, gente } = P;
import * as V from './v2.js';
const roxo = (c, a = .55) => tinge(c, `rgba(150,130,215,${a})`);
const arq = P.fundoArq; const arqAntigo = k => { P.lona(k); k.fillStyle = '#7d3355'; k.fillRect(-300, 1150, 1700, 1200); linha(k, [[-300, 1150], [1400, 1150]], 10, TINTA); linha(k, [[-300, 1200], [1400, 1200]], 7, 'rgba(255,220,170,.4)'); };

/** Relógio da contagem: fica no alto até o apagão. */
export function contagem(c, g) {
  const a = T(24) - .05, f = T(57, 'apagou'); if (g < a || g > f || (g > T(42) - .1 && g < T(44) - .1)) return;
  const n = Math.ceil(chave(g, [[a, 50], [a + .9, 50], [T(32), 30, x => x], [T(32) + .7, 30], [T(44), 15, x => x], [T(44) + .6, 15], [T(54), 3, x => x], [T(55), 2, x => x], [T(56), 1, x => x], [f, 0, x => x]]) - .001);
  const forte = [24, 32, 44].reduce((m, i) => Math.max(m, chave(g, [[T(i) - .08, 0], [T(i) + .12, 1, mola], [T(i) + .95, 1], [T(i) + 1.25, 0]])), 0), fim = g > T(54) - .05, pul = fim ? [54, 55, 56].reduce((m, i) => Math.max(m, g > T(i) ? Math.exp(-(g - T(i)) * 6) : 0), 0) : 0;
  const s = 1 + forte * 2.1 + (fim ? .7 : 0) + pul * .8, y = mix(235, 760, forte) + (fim ? 40 : 0); c.translate(540, y); c.scale(s, s); c.rotate(Math.sin(g * 30) * .015 * (n < 16 ? 1 : 0));
  caixa(c, -112, -70, 224, 140, 30, '#2a1838', 11); caixa(c, -96, -54, 192, 108, 20, '#43182f', 0); texto(c, '0:' + String(Math.max(0, n)).padStart(2, '0'), 0, 5, 80, n < 16 ? '#ff5a5a' : '#ffd84d', null);
}
function numero(c, t, g) { camera(c, { z: 1.05 + t * .06 }, c => { fundo(c, 'lonaB', k => P.lona(k), 7); P.plateia(c, { t: g, y: 1130, filas: 2, passo: 285, esc: .66, f: i => ({ olhar: [0, -1], boca: 'o', sobr: 1.5 }) }); }); roxo(c, .7); c.save(); c.translate(540, 760); c.rotate(t * .4); P.riscos(c, 0, 0, 18, 480, 1200, 'rgba(255,220,120,.18)', 40); c.restore(); }
// 25-26. Tela dividida
function dividida(c, t, g) {
  const ps = [T(25) - .3, T(25) + .12, T(25) + .42]; c.fillStyle = TINTA; c.fillRect(0, 0, W, H); const G = lim((g - T(26, 'perdão') - .1) / .3);
  const faixa = (i, q, d) => { const e = sai((g - ps[i]) / .25); if (e <= 0) return; c.save(); c.translate((i % 2 ? 1 : -1) * (1 - e) * W, 0); const y0 = [0, 700, 1190][i], y1 = [730, 1220, 1920][i], r = i === 2 ? 0 : 60; c.beginPath(); c.moveTo(0, y0 + (i ? (i === 1 ? 30 : -30) : 0)); c.lineTo(W, y0 - (i ? (i === 1 ? 30 : -30) : 0)); c.lineTo(W, y1 - 30 * (i ? -1 : 1) - 12); c.lineTo(0, y1 + 30 * (i ? -1 : 1) - 12); c.closePath(); c.save(); c.clip(); c.fillStyle = q; c.fillRect(0, y0 - 60, W, 1100); d(c, (y0 + y1) / 2); c.restore(); c.restore(); };
  faixa(0, '#c9607a', (c, y) => { c.save(); c.translate(Math.sin(g * 5) * 8, 0); busto(c, gente(4), 370, y + 125, 1.05, { t: g, olhos: 'fechados', boca: 'triste', cab: .2, lagrima: 1 }); busto(c, gente(13), 680, y + 125, 1.05, { t: g, olhos: 'forca', boca: 'triste', cab: -.22, lagrima: 1 }); linha(c, [[830, y + 390], [500, y + 300]], 92, TINTA); linha(c, [[830, y + 390], [500, y + 300]], 74, gente(13).roupa); circ(c, 480, y + 294, 44, gente(13).pele, 8); c.restore(); });
  faixa(1, '#5a78b8', (c, y) => { boneco(c, gente(9), { x: 250, y: y + 480, s: 1.0, t: g, bE: [-1.7, .5], bD: [1.7, -.5], olhos: 'feliz', boca: 'aberta', olhar: [1, 0] }); boneco(c, gente(16), { x: mix(1000, 470, sai((g - ps[1]) / .5)), y: y + 480, s: 1.0, t: g, bE: [-1.9, .3], bD: [1.9, -.3], boca: 'aberta', olhos: 'feliz' }); boneco(c, gente(22), { x: 860, y: y + 500, s: .95, t: g, boca: 'reta', palpebra: .4, olhar: [-1, 0], bE: [-.4, 1.2], bD: [.4, -1.2] }); });
  faixa(2, '#7a5cc0', (c, y) => { const tira = suave((g - T(26, 'perdão')) / .3); busto(c, PALHACO, 480, 1460, 1.2, { t: g, boca: 'triste', sobr: 1.6, lagrima: 1, olhar: [0, .8], cab: .06, mais: c => { if (tira < 1) c.save(), c.translate(tira * 150, tira * 90), P.nariz(c), c.restore(); } }); mao(c, mix(800, 700, 1 - tira * .4), 1460 + tira * 40, -.8, { pele: PALHACO.pele, manga: PALHACO.roupa, aberta: .3, s: .8 }); if (tira >= 1) P.nariz((c.save(), c.translate(690, 1380), c)), c.restore(); });
}
// 27. Confissão
function confissao(c, t, g) {
  const tb = T(27, 'O', 1), grita = g > T(27, 'bolo') - .25, tm = T(27, 'mercado'), bo = grita ? Math.sin(g * 26) > 0 : 0;
  camera(c, { z: chave(g, [[T(27), 1], [T(27, 'gritou'), 1.06], [T(27, 'bolo'), 1.22, mola], [tm + 1, 1.3]]), y: chave(g, [[T(27, 'gritou'), 960], [T(27, 'bolo'), 800, sai]]), rot: grita ? Math.sin(g * 40) * .004 : 0 }, c => {
    fundo(c, 'lona', k => P.lona(k)); const sb = suave(t / .5);
    P.plateia(c, { t: g, y: 900, filas: 1, esc: .62, f: () => ({ olhar: [0, -.6], boca: 'o' }) });
    P.cadeira(c, 540, 1560, 1.35); boneco(c, ABILIO, { x: 540, y: mix(1560, 1250, sb), s: 1.12, t: g, susto: grita, bE: grita ? [-2.7, Math.sin(g * 20) * .4 - .2] : [-1.4, .4], bD: grita ? [2.7, Math.sin(g * 20) * .4 + .2] : [1.4, -.4], boca: grita ? (bo ? 'aberta' : 'o') : 'dentes', olhos: grita ? 'forca' : 'abertos', sobr: 1.6, cab: grita ? Math.sin(g * 30) * .04 : 0 });
    if (grita) { c.save(); c.translate(540, 1080 - Math.abs(Math.sin(g * 9)) * 40); c.rotate(Math.sin(g * 18) * .06); c.scale(1.15, 1.15); P.bolo(c, 0, 60, c => { c.save(); c.translate(120, 10); c.rotate(.15 + Math.sin(g * 11) * .15); caixa(c, -78, -52, 164, 100, 8, '#ffe14d', 7); texto(c, 'MERCADO', 4, -20, 28, '#c1272d', null); texto(c, 'R$ 9,90', 4, 17, 28, '#c1272d', null); c.restore(); }); c.restore(); }
    P.plateia(c, { t: g, y: 1400, filas: 1, esc: .7, ini: 30, f: i => ({ costas: 1 }) });
  }); roxo(c, .4);
  const e = lim((g - tm + .05) / .2); if (e > 0) { c.save(); c.translate(540, 560); c.rotate(-.08); c.scale(mola(e), mola(e)); caixa(c, -430, -95, 860, 190, 24, '#ffe14d', 13); texto(c, 'DE MERCADO!', 0, 4, 118, '#c1272d', null); c.restore(); }
}
function silencioConstrangido(c, t, g) { camera(c, { z: 1.05 + t * .05 }, c => { fundo(c, 'lona', k => P.lona(k)); P.plateia(c, { t: g, y: 520, filas: 4, passo: 290, esc: .74, f: i => ({ olhar: [0, 0], palpebra: .4, boca: 'reta', sobr: i % 2 ? 1 : 0 }) }); }); roxo(c, .4); }
// 28-29. Só a sombra da Lia
const sombraLia = (c, g, x, y, s, giro = g * 3.2, alfa = .72) => sombra(c, k => { k.translate(x, y); k.rotate(giro); boneco(k, LIA, { y: 420 * s, s, t: 0, pE: [-1.5, 2.3], pD: [1.5, -2.3], bE: [-.9, 1.6], bD: [.9, -1.6] }); }, { alfa, cor: '#2a1040' });
function soUma(c, t, g, d) { camera(c, { z: chave(t, [[0, 1.0], [d, 1.12]]), y: 900 }, c => { fundo(c, 'lona', k => P.lona(k)); const h = c.createRadialGradient(540, 700, 60, 540, 700, 560); h.addColorStop(0, 'rgba(255,236,170,.75)'); h.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = h; c.fillRect(-300, -100, 1700, 1700); sombraLia(c, g, 540, 700, 1.15);
  P.plateia(c, { t: g, y: 1290, filas: 1, esc: .7, f: () => ({ costas: 1 }) }); }); roxo(c, .45); }
// 30-31. A mãe
function escapar(c, t, g, d) { const s = g > T(31) - .1; camera(c, { z: 1.0 + t * .035 }, c => { fundo(c, 'lonaB', k => P.lona(k), 7);
  busto(c, CAIO, 900, 1500, 1.35, { t: g, olhar: [-.8, -.9], boca: 'triste', sobr: 1.5 }); busto(c, MAE, 470, 1130, 1.85, { t: g, olhar: s ? [.7, .7] : [0, -1], boca: s ? 'sorriso' : (Math.sin(g * 20) > 0 && g < T(30, 'disse') ? 'o' : 'reta'), sobr: 1.7, lagrima: g > T(30, 'minha'), cab: s ? .08 : -.05, olhos: s && g > T(31, 'chorando') ? 'feliz' : 'abertos' }); }); roxo(c, .4); }
// 33-34. Cabeça baixa → a cadeira
function abaixa(c, t, g, d) { const k = suave((g - T(33, 'abaixei')) / .45); camera(c, { z: 1.02 + t * .05, y: mix(960, 1010, k) }, c => { fundo(c, 'circoC', arq, 6); busto(c, CAIO, 540, mix(1080, 1190, k), 1.95, { t: g, olhar: [0, k], palpebra: k * .3, cab: k * .1, boca: 'triste', sobr: 1.5 }); }); roxo(c, .5); }
const chaoR = c => fundo(c, 'chao', P.chaoCirco);
function viCadeira(c, t, g, d) { camera(c, { z: chave(t, [[0, 1.45], [d, 1.05, sai]]), rot: mix(.12, 0, sai(t / d)) }, c => { chaoR(c); P.cadeira(c, 540, 1240, 1.75); }); roxo(c, .5); }
// 35-37. Três chãos limpos
const lupa = (c, x, y, t, r = 190) => { if (t < 0) return; const k = mola(t / .25); c.save(); c.translate(x, y); c.scale(k, k); c.setLineDash([34, 22]); c.lineDashOffset = -t * 60; circ(c, 0, 0, r, null, 14); c.setLineDash([]); c.restore(); };
function semSombra(c, t, g, d) { const n = T(35, 'não'); camera(c, { z: chave(g, [[T(35), 1.05], [n - .1, 1.1], [n + .2, 1.4, mola], [n + 2, 1.46]]), y: chave(g, [[n - .1, 960], [n + .2, 1140, sai]]), x: chave(g, [[n - .1, 540], [n + .2, 620, sai]]) }, c => { chaoR(c); P.cadeira(c, 480, 1240, 1.7); c.save(); c.scale(1, 1); lupa(c, 850, 1200, g - n, 150); c.restore(); }); roxo(c, .5); onomatopeia(c, '?', 860, 640, g - T(35, 'sombra'), 240, .15); }
function obj(qual) { return (c, t, g, d) => { camera(c, { z: chave(t, [[0, 1.25], [.25, 1.05, mola], [d, 1.12]]) }, c => { chaoR(c); if (qual) P.carrinho(c, 500, 1290, 1.5); else P.balde(c, 480, 1230, 2.6); lupa(c, qual ? 900 : 860, 1240, t - .45, 120); }); roxo(c, .5); onomatopeia(c, qual ? '??' : '?', 860, 480, t - .55, 240, .15); }; }
// 38. Plano parado
function naoMorre(c, t, g, d) { c.save(); fundo(c, 'chao', P.chaoCirco); camera(c, { z: 1.02 + t * .008 }, c => P.cadeira(c, 540, 1200, 1.5)); c.restore(); roxo(c, .6); const v = c.createRadialGradient(540, 860, 200, 540, 860, 1050); v.addColorStop(0, 'rgba(20,10,40,0)'); v.addColorStop(1, 'rgba(20,10,40,.75)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
// 39. Entende
function entende(c, t, g, d) { const k = suave((g - T(39, 'gente')) / .3); camera(c, { z: chave(t, [[0, 1.1], [d, 1.42]]), y: 880 }, c => { fundo(c, 'circoC', arq, 6); busto(c, CAIO, 540, 1130, 2.2, { t: g % 2.4 + .05, olhar: [0, mix(.9, -.9, k)], boca: k > .5 ? 'o' : 'reta', sobr: 1 + k }); }); roxo(c, .45 * (1 - k * .4)); }
// 40. Era a luz
export const pisca = g => { const q = (Math.sin(g * 47) + Math.sin(g * 71 + 1)) * .5; return q > .1 ? 1 : q > -.4 ? .35 : .05; };
function eraLuz(c, t, g, d) { const l = g < T(40, 'luz') - .1 ? 1 : pisca(g); camera(c, { z: chave(t, [[0, 1.5], [.3, 1.1, mola], [d, 1.25]]) }, c => { fundo(c, 'lonaB', k => P.lona(k), 7); tinge(c, `rgba(60,40,110,${.75 - l * .5})`); P.refletor(c, 540, 820, 1.55, l, Math.sin(g * 60) * .012 * (l < 1)); if (l < 1) for (let i = 0; i < 9; i++) { const a = i * .7 + Math.floor(g * 12), r = 300 + (i * 47) % 160; linha(c, [[540 + Math.cos(a) * r, 820 + Math.sin(a) * r], [540 + Math.cos(a) * (r + 50), 820 + Math.sin(a) * (r + 50) + 16]], 11, '#ffe39a'); } }); if (l < 1) onomatopeia(c, 'TZZT!', 760, 430, g - T(40, 'luz') + .1, 150, .1); }
// 41. A previsão: mãos que não se acham
function previsao(c, t, g, d) { c.fillStyle = '#0f1440'; c.fillRect(0, 0, W, H); const s = g > T(41, 'soltar'), q = lim((g - T(41, 'soltar')) / .5), e = T(41, 'escuro') - .1, tr = x => { c.setLineDash([26, 18]); c.lineDashOffset = -g * 50; x(); c.setLineDash([]); };
  camera(c, { z: 1.22 + t * .04, y: 740 }, c => { for (let i = -3; i < 12; i++) { linha(c, [[i * 110, -100], [i * 110, 2000]], 3, 'rgba(140,170,255,.16)'); linha(c, [[-100, i * 170], [1200, i * 170]], 3, 'rgba(140,170,255,.16)'); }
    const fig = (v, x, y, rot, ps) => { sombra(c, k => { k.translate(x, y); k.rotate(rot); boneco(k, v, { s: 1.0, t: 0, ...ps }); }, { alfa: .95, cor: '#8fb0ff' }); };
    tr(() => { linha(c, [[230, -100], [230, 330]], 10, '#bcd0ff'); linha(c, [[850, -100], [850, 330]], 10, '#bcd0ff'); linha(c, [[120, 330], [340, 330]], 16, '#bcd0ff'); linha(c, [[740, 330], [960, 330]], 16, '#bcd0ff'); });
    fig(PARCEIRO, 850, 330, Math.PI, { s: .8, alc: 1.6, bE: [-2.6, -.3], bD: [2.6, .3], pE: [-.1, 0], pD: [.1, 0] });
    if (!s) fig(LIA, 230, 330 + 690 * .8, 0, { ...P.PEND, s: .8 }); else fig(LIA, mix(230, 400, q), mix(880, 1000, q) + cresce(lim((g - T(41, 'no')) / .8)) * 900, mix(0, .5, q) + lim((g - T(41, 'no')) / .8), { s: .8, alc: 1.6, bE: [-2.6, 0], bD: [2.6, 0] });
    if (g > T(41, 'no') - .1) { c.save(); c.translate(650, 820); const k = mola((g - T(41, 'no') + .1) / .2); c.scale(k, k); for (const l of [-1, 1]) linha(c, [[-80 * l, -80], [80 * l, 80]], 40, '#ff5a5a'); c.restore(); } });
  if (g > e) { c.globalAlpha = suave((g - e) / .3) * .8; c.fillStyle = '#05040f'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; } }
// 42-43. O grito e a tuba
function grita(c, t, g, d) { const tr = Math.sin(g * 70) * 6; camera(c, { z: 1.1 + t * .1 }, c => { fundo(c, 'circoC', arq, 6); c.save(); c.translate(540, 700); c.rotate(g); P.riscos(c, 0, 0, 20, 440, 1300, 'rgba(255,240,200,.25)', 26); c.restore(); busto(c, CAIO, 540 + tr, 1230, 2.0, { t: g, olhos: 'forca', boca: 'aberta', sobr: 1.6 }); for (const l of [-1, 1]) mao(c, 540 + l * 400, 1290, l * .35 - l * .6, { manga: CAIO.roupa, aberta: .9, s: .95, lado: -l }); });
  'LIAAA!'.split('').forEach((h, i) => { const q = g - T(42) - .05 - i * .05; if (q > 0) { c.save(); c.translate(170 + i * 150, 420 - Math.sin(i * .6 + .3) * 90 - q * 40); const k = mola(q / .15) * (1 + i * .05); c.scale(k, k); c.rotate((i - 2.5) * .07 + Math.sin(g * 40 + i) * .04); texto(c, h, 0, 0, 220, '#fff3c4'); c.restore(); } }); }
function banda(c, t, g, d) { const p = Math.abs(Math.sin(g * 9)), v = [gente(11), gente(6), gente(20)].map(q => ({ ...q, roupa: '#c1373a', calca: '#2f2a5e', cabeloFrente: (c, y) => { caixa(c, -124, y - 230, 248, 150, 20, '#c1373a', 9); caixa(c, -150, y - 96, 300, 30, 14, '#2a1838', 8); P.estrela(c, 0, y - 160, 40); }, cabeloTras: null }));
  camera(c, { z: 1.05 + p * .03 }, c => { fundo(c, 'lona', k => P.lona(k)); caixa(c, -300, 1420, 1700, 900, 0, '#5b2a5e', 10);
    boneco(c, v[0], { x: 190, y: 1560, s: 1.05, t: g, olhos: 'feliz', boca: 'reta', bE: [-.9, 2], bD: [.9, .9 + p * .5] }); boneco(c, v[2], { x: 900, y: 1560, s: 1.05, t: g, olhos: 'feliz', boca: 'o', bE: [-.9, 1.4 + p * .5], bD: [.9, -1.4] }); circ(c, 900, 1290, 130 + p * 6, '#fff3dc', 12); circ(c, 900, 1290, 96, '#f3d9a8', 6);
    boneco(c, v[1], { x: 520, y: 1600, s: 1.3, t: g, olhos: 'forca', boca: 'o', bE: [-.8, 1.4], bD: [.8, .6] }); c.save(); c.translate(560, 1230); c.scale(1 + p * .06, 1 + p * .06); forma(c, k => k.ellipse(0, 60, 150, 190, 0, 0, 7), null, 86, TINTA); forma(c, k => k.ellipse(0, 60, 150, 190, 0, 0, 7), null, 66, '#f0b93a'); forma(c, k => { k.moveTo(110, -60); k.quadraticCurveTo(140, -380, 20, -520); k.lineTo(390, -590); k.quadraticCurveTo(230, -340, 200, -40); k.closePath(); }, '#f0b93a', 12); forma(c, k => k.ellipse(205, -560, 200, 74, -.18, 0, 7), '#8a5a1a', 12); c.restore(); });
  // as notas empurram o grito para fora
  'LIAAA!'.split('').forEach((h, i) => { const q = lim((t - .12) / .7); c.save(); c.translate(120 + i * 110 - cresce(q) * 1200, 330 + q * q * 500 * (i % 2 ? 1 : .5)); c.rotate(-q * 4 * (i % 2 ? 1 : -1)); texto(c, h, 0, 0, 130, '#fff3c4'); c.restore(); });
  for (let i = 0; i < 8; i++) { const q = (t * 1.5 + i / 8) % 1, x = 800 - q * 1000, y = 560 - Math.sin(q * 5 + i) * 150 - i * 12; c.save(); c.translate(x, y); c.scale(1.3 + q, 1.3 + q); linha(c, [[16, 0], [16, -76], [50, -58]], 20, TINTA); forma(c, k => k.ellipse(0, 2, 24, 18, -.3, 0, 7), '#ffd84d', 7); linha(c, [[16, -4], [16, -76], [50, -58]], 9, '#ffd84d'); c.restore(); } }
// 45. Por que a sombra dela continuava lá?
function porque(c, t, g, d) { const tl = T(45, 'luz') - .1, ts = T(45, 'sombra') - .2, l = g < tl ? 1 : g < tl + .45 ? pisca(g) : 1, z = chave(g, [[ts - .1, 1], [ts + .3, 1.3, mola], [ts + 3, 1.42]]);
  camera(c, { z, y: chave(g, [[ts - .1, 960], [ts + .3, 760, sai]]) }, c => { fundo(c, 'lona', k => P.lona(k)); const b = suave((g - ts) / .4), h = c.createRadialGradient(540, 660, 60, 540, 660, 600); h.addColorStop(0, `rgba(255,236,170,${.55 + b * .4})`); h.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = h; c.fillRect(-300, -100, 1700, 1700); sombraLia(c, g, 540, 660, 1.0); if (g < tl + .5) tinge(c, `rgba(40,30,90,${.7 * (1 - l)})`);
    boneco(c, CAIO, { x: 540, y: 1960, s: 1.35, costas: 1, t: g, cab: Math.sin(g * 2) * .06, bD: [mix(.35, 2.2, b), mix(.1, 1.2, b)] }); }); roxo(c, .35);
  for (const [i, x, y] of [[0, 190, 420], [1, 890, 360], [2, 860, 1000]]) onomatopeia(c, '?', x, y, g - T(45, 'continuava') - i * .13, 200, i % 2 ? .2 : -.2); }
// 46. A linha de luz liga a sombra à mochila
const alvo = [[540, 520], [560, 760], [300, 960], [250, 1200], [470, 1420], [560, 1700], [520, 2050], [540, 2380]];
function pontoEm(k) { const n = alvo.length - 1, q = lim(k) * n, i = Math.min(n - 1, Math.floor(q)), f = q - i, h = f * f * (3 - 2 * f); return [mix(alvo[i][0], alvo[i + 1][0], h), mix(alvo[i][1], alvo[i + 1][1], f)]; }
function alguem(c, t, g, d) { const k = suave((t - .25) / (d - .5)), pt = [...Array(60)].map((_, i) => pontoEm(k * i / 59)), [px, py] = pt[59];
  camera(c, { z: 1.12, y: Math.max(860, py + 60), x: mix(540, px, .3) }, c => { c.save(); c.translate(0, 0); fundo(c, 'lona', q => P.lona(q)); c.fillStyle = '#7d3355'; c.fillRect(-400, 1900, 2000, 1600); sombraLia(c, g, 540, 470, .85); P.plateia(c, { t: g, y: 1000, filas: 3, passo: 290, esc: .66, f: () => ({ olhar: [0, -.8], boca: 'o' }) }); c.restore();
    tinge(c, 'rgba(110,90,190,.7)'); boneco(c, CAIO, { x: 540, y: 2820, s: 1.5, costas: 1, t: g });
    linha(c, pt, 46, 'rgba(255,214,110,.35)'); linha(c, pt, 17, '#ffe9a0'); circ(c, px, py, 34, '#fff6d0', 0); P.riscos(c, px, py, 8, 48, 80, '#fff0b8', 9); }); }
// 47. Mochila
function mochila(c, t, g, d) { const ab = mola((g - T(47, 'mochila')) / .3) * (g > T(47, 'mochila')); camera(c, { z: chave(t, [[0, 1.0], [d, 1.12]]) }, c => { fundo(c, 'circoC', arq, 6); tinge(c, 'rgba(120,100,200,.6)');
  if (ab) { const h = c.createRadialGradient(540, 640, 20, 540, 640, 520); h.addColorStop(0, `rgba(255,225,130,${.9 * lim(ab)})`); h.addColorStop(1, 'rgba(255,225,130,0)'); c.fillStyle = h; c.fillRect(0, 60, 1080, 1160); c.save(); c.translate(540, 800 - ab * 150); c.rotate(.1); P.lanterna(c, 0, 1.6); c.restore(); }
  forma(c, k => k.arc(540, 640, 90, Math.PI, 0), null, 34, TINTA); forma(c, k => k.arc(540, 640, 90, Math.PI, 0), null, 16, '#357f8f');
  c.save(); if (!ab) caixa(c, 230, 640, 620, 760, 150, CAIO.mochila, 12); else { forma(c, k => { k.moveTo(230, 800); k.quadraticCurveTo(540, 900, 850, 800); k.lineTo(850, 1250); k.quadraticCurveTo(850, 1400, 700, 1400); k.lineTo(380, 1400); k.quadraticCurveTo(230, 1400, 230, 1250); k.closePath(); }, CAIO.mochila, 12); } caixa(c, 330, 1030, 420, 290, 60, '#5fbccd', 10); linha(c, [[360, 1100], [720, 1100]], 9, TINTA); P.estrela(c, 540, 1210, 60); c.restore();
  mao(c, mix(1100, 880, sai(t / .3)), 900, -.9, { manga: CAIO.roupa, aberta: .4, s: 1.1 }); if (!ab) mao(c, mix(-100, 210, sai(t / .3)), 900, .9, { manga: CAIO.roupa, aberta: .4, s: 1.1, lado: -1 }); }); }
// 48. Era eu
function eraEu(c, t, g, d) { const k = suave((g - T(48, 'eu') + .1) / .25); camera(c, { z: chave(t, [[0, 1.25], [d, 1.5]]), y: 900 }, c => { fundo(c, 'circoC', arq, 6); tinge(c, `rgba(110,90,190,${.75 - k * .3})`); const h = c.createRadialGradient(540, 1150, 60, 540, 1000, 800); h.addColorStop(0, `rgba(255,214,110,${.8 * k})`); h.addColorStop(1, 'rgba(255,214,110,0)'); c.fillStyle = h; c.fillRect(-200, 0, 1500, 1900); busto(c, CAIO, 540, 1130, 2.1, { t: .3, olhar: [0, .1], boca: k > .5 ? 'o' : 'reta', sobr: 1.8 }); }); }
// 49-53. Visão das mãos com a lanterna
export function maosLanterna(c, g, { x = 0, y = 0, rot = 0, on = 0, tapa = 0, dedo = 0 } = {}) { c.save(); c.translate(540 + x, 860 + y); c.rotate(rot); P.lanterna(c, on, 2.1); mao(c, 60, 560, -.22, { manga: CAIO.roupa, aberta: .2, s: 1.35 }); if (dedo) mao(c, -190 + dedo * 40, 330 - dedo * 10, .95, { manga: CAIO.roupa, aberta: .3, s: 1.25, lado: -1 }); c.restore(); if (tapa !== null) mao(c, mix(-160, 250, tapa), mix(560, 900, tapa), 1.1, { manga: CAIO.roupa, aberta: .8, s: 1.3, lado: -1 }); }
function pega(c, t, g, d) { const k = mola(t / .35); camera(c, { z: 1.02 + t * .04 }, c => { fundo(c, 'chaoE', P.chaoCirco, 6); maosLanterna(c, g, { y: (1 - k) * 1100, rot: Math.sin(g * 30) * .02, tapa: null }); }); roxo(c, .6); }
function aperta(c, t, g, d) { const a = T(50) + .1, n = T(51), q = g > a ? Math.exp(-(g - a) * 9) : 0, m = g > n - .05; camera(c, { z: chave(g, [[a - .1, 1.1], [a + .05, 1.25, mola], [n + 1, 1.3]]), y: 1010 }, c => { fundo(c, 'chaoE', P.chaoCirco, 6); maosLanterna(c, g, { dedo: g > a - .15 ? 1 - q * 2 : 0, rot: Math.sin(g * 34) * .02, tapa: null }); if (m) { P.nuvem(c, [[540, 560 - (g - n) * 160, 40], [580, 540 - (g - n) * 160, 30], [506, 545 - (g - n) * 160, 26]], 'rgba(200,200,220,.9)', 6); } }); roxo(c, .6); onomatopeia(c, 'clic', 830, 520, g - a, 100, .1); }
function bate(c, t, g, d) { const bs = [T(52) + .05, T(52, 'nela'), T(52, 'nela') + .28], k = bs.reduce((m, b) => Math.max(m, chave(g, [[b - .16, 0], [b, 1, cresce], [b + .14, .1, sai]])), 0), im = bs.reduce((m, b) => Math.max(m, g > b ? Math.exp(-(g - b) * 12) : 0), 0), n = g > T(53) - .05;
  camera(c, { z: 1.08 + im * .08, x: 540 + Math.sin(g * 90) * im * 26 }, c => { fundo(c, 'chaoE', P.chaoCirco, 6); maosLanterna(c, g, { rot: im * .14, x: im * 30, tapa: n ? null : k, on: g > bs[2] && g < bs[2] + .09 ? 1 : 0 }); }); roxo(c, .6); bs.forEach((b, i) => onomatopeia(c, 'TOC', 230 + i * 300, 440 - (i % 2) * 120, g - b, 120, -.1 + i * .1)); if (n) onomatopeia(c, 'nada', 540, 500, g - T(53), 130, 0); }
// 54-56. Três, dois, solta
function tresDois(c, t, g, d) { const l = pisca(g * .8); camera(c, { z: chave(t, [[0, 1.0], [d, 1.15]]), y: 820, rot: Math.sin(g * 2) * .02 }, c => { fundo(c, 'circo', P.picadeiro); P.feixe(c, 60, 1500, .35, 1500, 30, 220, .4 * l); P.feixe(c, 1020, 1500, -.35, 1500, 30, 220, .4 * l);
  const s = Math.sin((g - T(54)) * 3.2 - 1.6); P.trapezio(c, 330, -500, 860, -.02 - s * .16, (b, L) => { c.save(); c.translate(0, L); boneco(c, LIA, { y: 690 * .95, s: .95, t: g, ...P.PEND, boca: 'reta', olhar: [1, -.2], pE: [-.1 + s * .5, 0], pD: [.1 + s * .5, 0] }); c.restore(); b(c); });
  P.trapezio(c, 930, -500, 700, -.03 + s * .05, (b, L) => { b(c); c.save(); c.translate(0, L); c.rotate(Math.PI); boneco(c, PARCEIRO, { y: 130, s: .85, t: g, alc: 1.5, bE: [-2.7, -.2], bD: [2.7, .2], olhar: [1, 0], boca: 'reta' }); c.restore(); }); }); tinge(c, `rgba(60,40,120,${.65 * (1 - l) + .2})`); }
function solta(c, t, g, d) { const ts = T(56, 'soltou'), k = suave((g - ts) / .4), q = Math.max(0, g - ts); camera(c, { z: chave(t, [[0, 1.1], [d, 1.02]]), rot: -t * .02 }, c => { fundo(c, 'lonaB', q => P.lona(q), 7); linha(c, [[-100, 690 - q * 90], [1200, 690 - q * 90]], 84, TINTA); linha(c, [[-100, 690 - q * 90], [1200, 690 - q * 90]], 62, '#ffd84d'); linha(c, [[-100, 676 - q * 90], [1200, 676 - q * 90]], 10, 'rgba(255,255,255,.5)');
    for (const l of [-1, 1]) mao(c, 540 + l * (240 + q * 30), 800 + q * 330, l * q * .12, { pele: LIA.pele, manga: LIA.roupa, aberta: mix(.12, 1, k), s: 1.55, lado: -l }); }); const l = pisca(g); tinge(c, `rgba(50,35,110,${.3 + .5 * (1 - l)})`); }
function apagou(c, t, g, d) { const e = T(57, 'apagou') + .05; if (g < e - .35) return solta(c, t + 1.4, g, d); const k = lim((e - g) / .35); camera(c, { z: 1.1 }, c => { fundo(c, 'lona', q => P.lona(q)); P.plateia(c, { t: g, y: 700, filas: 3, passo: 290, esc: .74, f: () => ({ olhar: [0, -.9], boca: 'o', sobr: 1.6 }) }); }); const n = g > e ? 1 : k < .25 ? .85 : k < .5 ? .2 : k < .75 ? .7 : 0; escuro(c, n, null); }

export const cenas = () => [
  { ini: T(24) - .08, entra: 'flash', corFlash: '#ff7a6b', desenha: V.panico(0) },
  { ini: T(25) - .06, entra: 'chicote', desenha: V.abraco },
  { ini: T(26) - .06, entra: 'chicote', sentido: -1, desenha: V.perdao },
  { ini: T(27) - .08, entra: 'vertical', desenha: confissao },
  { ini: Tf(27) - .12, desenha: silencioConstrangido },
  { ini: T(28) + .12, entra: 'vertical', sentido: -1, desenha: V.soUma },
  { ini: T(30) - .1, entra: 'vertical', desenha: V.escapar },
  { ini: T(32) - .1, entra: 'flash', corFlash: '#ff7a6b', desenha: V.panico(1) },
  { ini: T(33) - .1, desenha: abaixa },
  { ini: T(34) + .1, entra: 'vertical', desenha: V.viCadeira, levaT: [.3, .3], leva: V.gota },
  { ini: T(35) - .04, desenha: V.semSombra },
  { ini: T(36) - .04, entra: 'chicote', desenha: V.objeto(0) },
  { ini: T(37) - .04, entra: 'chicote', desenha: V.objeto(1) },
  { ini: T(38) - .06, desenha: naoMorre },
  { ini: T(39) - .1, desenha: entende },
  { ini: T(40) - .1, entra: 'mergulho', ponto: [540, 700], desenha: eraLuz },
  { ini: T(41) - .12, entra: 'mergulho', ponto: [540, 820], desenha: previsao },
  { ini: T(42) - .02, entra: 'flash', desenha: grita },
  { ini: T(43) - .08, entra: 'chicote', desenha: banda },
  { ini: T(44) - .1, entra: 'flash', corFlash: '#ff4a4a', desenha: V.panico(2) },
  { ini: T(45) - .1, entra: 'vertical', sentido: -1, desenha: porque },
  { ini: T(46) - .1, desenha: alguem },
  { ini: T(47) - .1, entra: 'mergulho', desenha: mochila },
  { ini: T(48) - .08, desenha: V.eraEu },
  { ini: T(49) - .06, entra: 'vertical', desenha: pega },
  { ini: T(50) - .06, desenha: aperta },
  { ini: T(51) - .06, desenha: V.naoLiga },
  { ini: T(52) - .12, entra: 'chicote', desenha: V.bateForte },
  { ini: T(53) - .06, desenha: bate },
  { ini: T(54) - .08, entra: 'vertical', sentido: -1, desenha: tresDois },
  { ini: T(56) - .06, entra: 'mergulho', ponto: [330, 400], desenha: solta },
  { ini: T(57) - .04, desenha: apagou },
];
export const eventos = () => [
  ...[24, 32, 44].map(i => ({ t: T(i) - .05, som: 'baque', vol: .7 })), ...[...Array(Math.max(0, Math.floor(T(54) - T(24))))].map((_, i) => ({ t: T(24) + i + .5, som: 'tic', vol: .9 })).filter(e => e.t < T(38) - .2 || e.t > T(39) - .2),
  { t: T(25), som: 'chicote', vol: .6 }, { t: T(26), som: 'chicote', vol: .6 }, { t: T(25) + .22, som: 'tombo', vol: .6 }, { t: T(26, 'perdão') - .1, som: 'pop', vol: 1.3 }, { t: T(27, 'mercado') - .05, som: 'tombo' }, { t: T(28) + .3, som: 'estrela', vol: .6 },
  { t: T(35, 'não') - .05, som: 'pop' }, { t: T(36) + .5, som: 'pop' }, { t: T(37) + .5, som: 'pop' }, { t: T(39, 'gente'), som: 'coracao' }, { t: T(40, 'luz') - .1, som: 'tzzt', vol: 1.3 }, { t: T(41, 'no') - .1, som: 'tombo', vol: .6 }, { t: T(41, 'soltar'), som: 'queda', vol: .6 },
  ...[0, .3, .6, .9, 1.2].map(x => ({ t: T(43) + x, som: 'tuba', vol: 1.3 })), { t: T(45, 'luz') - .1, som: 'tzzt', vol: .7 }, { t: T(45, 'continuava'), som: 'plim' }, { t: T(46) + .2, som: 'estrela' }, { t: T(47, 'mochila'), som: 'rasga', vol: .6 }, { t: T(48, 'eu') - .1, som: 'coracao', vol: 1.2 },
  { t: T(49) + .1, som: 'pop' }, { t: T(50) + .1, som: 'clic', vol: 1.3 }, { t: T(51), som: 'some', vol: .7 }, { t: T(52) + .05, som: 'toc' }, { t: T(52, 'nela'), som: 'toc' }, { t: T(52, 'nela') + .28, som: 'toc', vol: 1.3 }, { t: T(53), som: 'some', vol: .7 },
  ...[54, 55, 56].map(i => ({ t: T(i), som: 'coracao', vol: 1.3 })), { t: T(56, 'soltou'), som: 'queda', vol: .8 }, { t: T(57, 'apagou') - .3, som: 'tzzt', vol: 1.2 }, { t: T(57, 'apagou') + .05, som: 'baque', vol: 1.6 },
];
