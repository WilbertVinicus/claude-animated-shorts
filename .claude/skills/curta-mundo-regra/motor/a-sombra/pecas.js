// Elenco, cenários e objetos de "A sombra". Curta avulso, não é série.
import { W, H, TINTA, lim, suave, sai, mola, mix, chave, forma, circ, caixa, linha, boneco, cabeca, sombra, fundo, texto, emSombra } from '../motor.js';

export const NICO = { pele: '#f0bf98', cabelo: '#c96a2b', roupa: '#7a5cc0', calca: '#3f5d8a', sapato: '#e8574a', olho: '#3c7a4e', fase: 1.1,
  cabeloFrente: (c, y) => { forma(c, k => { k.moveTo(-142, y - 20); k.bezierCurveTo(-150, y - 160, 150, y - 160, 142, y - 20); k.quadraticCurveTo(0, y - 74, -142, y - 20); }, '#e8574a', 9); caixa(c, -30, y - 82, 200, 34, 17, '#b93c37', 9); } };
export const ABILIO = { pele: '#e2a27a', cabelo: '#efe7dc', roupa: '#fff6ea', calca: '#59739c', sapato: '#6a4438', olho: '#3f6aa8', fase: .5,
  cabeloFrente: (c, y) => {
    forma(c, k => { k.moveTo(-140, y - 20); k.bezierCurveTo(-160, y + 215, 160, y + 215, 140, y - 20); k.bezierCurveTo(116, y + 40, 90, y + 66, 58, y + 62); k.bezierCurveTo(76, y + 150, -76, y + 150, -58, y + 62); k.bezierCurveTo(-90, y + 66, -116, y + 40, -140, y - 20); }, '#efe7dc', 9);
    forma(c, k => { k.moveTo(-140, y - 60); k.bezierCurveTo(-190, y - 200, 120, y - 250, 176, y - 130); k.quadraticCurveTo(170, y - 70, 130, y - 62); k.closePath(); }, '#f08aa5', 9); circ(c, 20, y - 208, 20, '#f08aa5', 8); },
  detalhe: c => { c.fillStyle = '#f08aa5'; c.fillRect(-60, -170, 120, 200); } };

export const degrade = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
export const CHAO = 1420;
const hex = (q, f) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(f(parseInt(q.slice(i, i + 2), 16))))).toString(16).padStart(2, '0')).join('');
export const mescla = q => hex(q, v => v * .8 + 40), escura = q => hex(q, v => v * .55 + 20);
export { fachada as rua } from './cenario.js';
export const TARDE = ['#7cc6e8', '#ffe2ae', '#ffc987', '#e98f5c', '#e6b98c', '#b9806b'], ROSA = ['#7cc6e8', '#d7f0ee', '#f7b0a2', '#d9776e', '#e8cfa8', '#b99a86'], VERDE = ['#7cc6e8', '#d7f0ee', '#a9d6b0', '#5f9f86', '#e8cfa8', '#b99a86'];
export function vaso(c, x, y) { for (const a of [-.7, -.2, .3, .8]) forma(c, k => k.ellipse(x + Math.sin(a) * 60, y - 170 - Math.cos(a) * 40, 28, 74, a, 0, 7), '#4f9a69', 8); forma(c, k => { k.moveTo(x - 70, y - 120); k.lineTo(x + 70, y - 120); k.lineTo(x + 48, y); k.lineTo(x - 48, y); k.closePath(); }, '#c9573f', 9); }
export function banana(c, x, y, r = 0) { c.save(); c.translate(x, y); c.rotate(r); for (const a of [-1.25, 0, 1.25]) { c.save(); c.rotate(a); forma(c, k => { k.moveTo(-14, -34); k.quadraticCurveTo(-34, 20, 0, 58); k.quadraticCurveTo(34, 20, 14, -34); }, '#ffd84d', 8); c.restore(); } caixa(c, -11, -66, 22, 40, 8, '#c99a2e', 7); c.restore(); }
export function xicara(c, x, y) { forma(c, k => k.arc(x + 150, y + 90, 58, -1.5, 1.6), null, 44, TINTA); forma(c, k => k.arc(x + 150, y + 90, 58, -1.5, 1.6), null, 24, '#5fb3c4'); forma(c, k => { k.moveTo(x - 160, y); k.lineTo(x + 160, y); k.quadraticCurveTo(x + 150, y + 220, x + 70, y + 230); k.lineTo(x - 70, y + 230); k.quadraticCurveTo(x - 150, y + 220, x - 160, y); }, '#5fb3c4', 10); forma(c, k => k.ellipse(x, y, 160, 40, 0, 0, 7), '#8a4a2c', 10); }
export function padaria(k) {
  k.fillStyle = degrade(k, 0, 1500, '#ffe3c2', '#ffc6b5'); k.fillRect(-300, -300, 1700, 2500);
  for (let i = -2; i < 12; i += 2) { k.fillStyle = 'rgba(240,138,165,.2)'; k.fillRect(i * 130, -300, 130, 1800); }
  caixa(k, 660, 420, 330, 900, 12, '#8a5a44'); caixa(k, 696, 460, 258, 860, 8, '#cfeefc'); // porta de vidro
  for (const y of [380, 620]) { caixa(k, 50, y, 520, 28, 8, '#a86b3c'); for (let i = 0; i < 4; i++) { const x = 115 + i * 128; caixa(k, x - 42, y - 62, 84, 62, 12, ['#ffd84d', '#c9573f', '#fff6ea', '#9d8be0'][(i + y / 20) % 4 | 0], 8); circ(k, x, y - 74, 14, '#e8443f', 7); } }
}
export const balcao = c => { caixa(c, -300, 1330, 1700, 900, 0, '#d9776e', 10); caixa(c, -300, 1290, 1700, 70, 0, '#fff3dc', 10); for (let i = -1; i < 7; i++) caixa(c, 30 + i * 190, 1420, 150, 420, 18, '#c9605b', 7); };
export function bolo(c, x, y, etiqueta) { caixa(c, x - 130, y - 150, 260, 150, 10, '#fffdf6'); linha(c, [[x, y - 146], [x, y - 4]], 22, '#f08aa5'); for (const l of [-1, 1]) forma(c, k => k.ellipse(x + l * 40, y - 172, 40, 22, l * -.4, 0, 7), '#f08aa5', 8); if (etiqueta) etiqueta(c); }
export function quarto(k) {
  k.fillStyle = degrade(k, 0, 1500, '#3a3f86', '#6a5aa8'); k.fillRect(-300, -300, 1700, 2500);
  for (let i = 0; i < 26; i++) { k.fillStyle = 'rgba(255,240,180,.13)'; k.beginPath(); k.arc((i * 263) % 1400 - 160, (i * 397) % 1300, 12, 0, 7); k.fill(); }
  caixa(k, 60, 300, 330, 420, 14, '#1d2456', 10); circ(k, 280, 420, 48, '#ffeeb0', 0); linha(k, [[225, 300], [225, 720]], 10, '#e8d5bd'); linha(k, [[60, 510], [390, 510]], 10, '#e8d5bd'); caixa(k, 40, 710, 370, 30, 8, '#e8d5bd');
  k.fillStyle = degrade(k, 1440, 2100, '#7a5a7e', '#4b3b68'); k.fillRect(-300, 1440, 1700, 800); caixa(k, -300, 1410, 1700, 34, 0, '#4c4488', 8);
}

// ---------- elenco ----------
/** Vários círculos fundidos num só contorno (cachos, fumaça, nuvem). */
export function nuvem(c, pts, f, tr = 9) { if (!emSombra()) for (const [x, y, r] of pts) circ(c, x, y, r, f, tr * 2); else for (const [x, y, r] of pts) circ(c, x, y, r + tr / 2, f, 0); for (const [x, y, r] of pts) circ(c, x, y, r, f, 0); }
const PELE = '#b87750', CAB = '#3b2234';
const cachos = y => [...Array(9)].map((_, i) => { const a = Math.PI * (.93 + i * .143); return [Math.cos(a) * 128, y - 52 + Math.sin(a) * 104, 50 + (i % 2) * 9]; });
export const CAIO = { pele: PELE, cabelo: CAB, roupa: '#f2b13c', calca: '#3f5d8a', sapato: '#e8574a', olho: '#6b3f1d', sardas: true, mochila: '#4aa3b5',
  cabeloTras: (c, y) => nuvem(c, cachos(y), CAB),
  cabeloFrente: (c, y) => { nuvem(c, [[-104, y - 84, 38], [-52, y - 108, 42], [4, y - 114, 44], [58, y - 108, 42], [106, y - 84, 38]], CAB, 8); if (!emSombra()) for (const [x, q] of [[-60, y - 128], [20, y - 140], [84, y - 116]]) forma(c, k => k.arc(x, q, 20, 2.6, 5), null, 6, '#6a4459'); },
  nuca: (c, y) => { nuvem(c, [...cachos(y), [-70, y + 40, 52], [0, y + 60, 56], [70, y + 40, 52], [-60, y - 40, 70], [60, y - 40, 70], [0, y - 60, 80]], CAB, 8); if (!emSombra()) for (const [a, b] of [[-50, -70], [40, -50], [-10, 10], [70, 10], [-80, 0]]) forma(c, k => k.arc(a, y + b, 22, 2.4, 5.2), null, 6, '#6a4459'); },
  detalhe: c => { c.fillStyle = '#fff3dc'; c.fillRect(-120, -120, 240, 20); } };
export const CAIO_P = { ...CAIO, mochila: null, roupa: '#5fa8a0', calca: '#4d8f89', sapato: '#ffb3a7', detalhe: c => { c.fillStyle = '#d6f2e6'; for (const [x, y] of [[-46, -160], [30, -130], [-20, -80], [50, -50], [-60, -30]]) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); } } };
const rabo = (c, y) => { forma(c, k => { k.moveTo(40, y - 120); k.bezierCurveTo(90, y - 300, 270, y - 270, 262, y - 110); k.bezierCurveTo(262, y - 30, 226, y + 10, 246, y + 62); k.bezierCurveTo(168, y + 40, 150, y - 40, 150, y - 90); k.closePath(); }, CAB, 9); forma(c, k => { k.moveTo(150, y - 190); k.quadraticCurveTo(222, y - 180, 212, y - 60); }, null, 7, '#6a4459'); };
export const LIA = { pele: PELE, cabelo: CAB, roupa: '#e0413f', calca: '#fbead2', sapato: '#e0413f', olho: '#6b3f1d', fase: .8, cabeloTras: rabo,
  cabeloFrente: (c, y) => { forma(c, k => { k.moveTo(-140, y - 14); k.bezierCurveTo(-146, y - 176, 146, y - 176, 140, y - 14); k.quadraticCurveTo(110, y - 80, 30, y - 98); k.quadraticCurveTo(-60, y - 90, -140, y - 14); }, CAB, 9); caixa(c, 66, y - 158, 60, 34, 14, '#ffd84d', 8); },
  detalhe: c => estrela(c, 0, -130, 44, '#ffd84d', 7) };
export const LIA_P = { ...LIA, roupa: '#c79be0', calca: '#a97fcb', sapato: '#fff3dc', detalhe: null };
export const MAE = { nuca: (c, y) => { forma(c, k => { k.moveTo(-150, y + 40); k.bezierCurveTo(-170, y - 200, 170, y - 200, 150, y + 40); k.quadraticCurveTo(0, y + 130, -150, y + 40); }, '#4fae7c', 9); nuvem(c, [[-30, y + 70, 34], [24, y + 62, 38]], '#4fae7c', 8); }, pele: PELE, cabelo: CAB, roupa: '#e88a5a', calca: '#7a4a6a', sapato: '#5a3a4a', olho: '#6b3f1d', fase: 1.6,
  cabeloFrente: (c, y) => { forma(c, k => { k.moveTo(-146, y + 4); k.bezierCurveTo(-160, y - 190, 160, y - 190, 146, y + 4); k.quadraticCurveTo(100, y - 76, 0, y - 80); k.quadraticCurveTo(-100, y - 76, -146, y + 4); }, '#4fae7c', 9); nuvem(c, [[-30, y - 158, 34], [24, y - 166, 38]], '#4fae7c', 8); for (const l of [-1, 1]) circ(c, l * 142, y + 56, 13, '#ffd84d', 7); },
  detalhe: c => { c.fillStyle = '#fff3dc'; for (let i = -2; i < 3; i++) { c.beginPath(); c.arc(i * 38, -190 + (i % 2) * 14, 10, 0, 7); c.fill(); } } };
export const PIPO = { pele: '#f0bf98', cabelo: '#5a3a2a', roupa: '#fff6ea', calca: '#c1373a', sapato: '#3a2a3a', olho: '#3c7a4e', fase: 2,
  cabeloFrente: (c, y) => { caixa(c, -120, y - 210, 240, 110, 14, '#fff3c4'); caixa(c, -120, y - 140, 240, 34, 4, '#c1373a', 7); caixa(c, -182, y - 112, 364, 32, 16, '#fff3c4'); if (!emSombra()) forma(c, k => { k.moveTo(0, y + 64); k.bezierCurveTo(-30, y + 90, -70, y + 84, -78, y + 58); k.bezierCurveTo(-50, y + 66, -30, y + 50, 0, y + 58); k.bezierCurveTo(30, y + 50, 50, y + 66, 78, y + 58); k.bezierCurveTo(70, y + 84, 30, y + 90, 0, y + 64); }, '#5a3a2a', 5); },
  detalhe: c => { c.fillStyle = '#e0413f'; for (let x = -100; x < 110; x += 44) c.fillRect(x, -230, 22, 260); } };
export const PALHACO = { pele: '#ffe9dc', cabelo: '#ff8a3c', roupa: '#5cc0b0', calca: '#ffd84d', sapato: '#e0413f', olho: '#3f6aa8', fase: .3,
  cabeloTras: (c, y) => { for (const l of [-1, 1]) nuvem(c, [[l * 140, y - 40, 46], [l * 168, y - 4, 42], [l * 138, y + 30, 38]], '#ff8a3c'); },
  cabeloFrente: (c, y) => { forma(c, k => { k.moveTo(-34, y - 128); k.lineTo(6, y - 236); k.lineTo(44, y - 126); k.closePath(); }, '#7a5cc0', 8); circ(c, 6, y - 240, 16, '#ffd84d', 7); },
  detalhe: c => { for (const y of [-160, -100, -40]) circ(c, 0, y, 15, '#ff8a3c', 6); } };
export const nariz = (c, y = -128 + 50) => circ(c, 0, y, 22, '#e0413f', 7);
export const PARCEIRO = { pele: '#e2a27a', cabelo: '#2f2a3e', roupa: '#3f6ad0', calca: '#fbead2', sapato: '#3f6ad0', olho: '#3a2a20', fase: 1.3,
  cabeloFrente: (c, y) => forma(c, k => { k.moveTo(-142, y - 6); k.bezierCurveTo(-150, y - 170, 150, y - 170, 142, y - 6); k.quadraticCurveTo(90, y - 96, -20, y - 84); k.quadraticCurveTo(-100, y - 80, -142, y - 6); }, '#2f2a3e', 9), detalhe: c => estrela(c, 0, -130, 40, '#fff3dc', 7) };
// plateia: gente variada, sempre a mesma para o mesmo número
const PEL = ['#f0bf98', '#b87750', '#8a5638', '#e2a27a', '#6d432e'], CBL = ['#3b2234', '#c96a2b', '#5a3a2a', '#d9c7b0', '#2f2a3e', '#8a4a2c'], RPA = ['#5fa8c4', '#e88a5a', '#7a9f5c', '#c9a0dc', '#f0c95a', '#d9606a', '#6f7fc0', '#f3e3c8'];
const _g = {};
export function gente(i) {
  if (_g[i]) return _g[i]; const p = PEL[(i * 7 + 1) % 5], h = CBL[(i * 5 + 2) % 6], e = (i * 3) % 4;
  return _g[i] = { pele: p, cabelo: h, roupa: RPA[(i * 3 + 1) % 8], calca: RPA[(i * 5 + 6) % 8], sapato: '#5a3a4a', olho: ['#6b3f1d', '#3c7a4e', '#3f6aa8'][i % 3], fase: (i * .73) % 2.7,
    cabeloTras: e === 1 ? (c, y) => forma(c, k => k.roundRect(-156, y - 130, 312, 270, 120), h, 9) : e === 3 ? (c, y) => nuvem(c, cachos(y), h) : null,
    cabeloFrente: (c, y) => e === 2 ? (circ(c, 0, y - 168, 48, h, 9), franja(c, y, h)) : franja(c, y, h, e) };
}
const franja = (c, y, h, e = 0) => forma(c, k => { k.moveTo(-142, y - 8); k.bezierCurveTo(-150, y - 172, 150, y - 172, 142, y - 8); k.quadraticCurveTo(e ? 60 : 100, y - 90, e ? 10 : -30, y - 82); k.quadraticCurveTo(-90, y - 86, -142, y - 8); }, h, 9);

// ---------- objetos ----------
export function estrela(c, x, y, r, f = '#ffd84d', tr = 7, rot = 0) { forma(c, k => { for (let i = 0; i < 10; i++) { const a = rot - Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; k[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } k.closePath(); }, f, tr); }
/** Mão grande para closes. Origem no pulso, dedos para cima (rot gira). */
export function mao(c, x, y, rot, { pele = PELE, manga = null, aberta = 1, s = 1, lado = 1, braco = 700 } = {}) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s * lado, s);
  linha(c, [[0, 20], [0, braco]], 96, TINTA); linha(c, [[0, 20], [0, braco]], 78, pele);
  if (manga) { linha(c, [[0, 190], [0, braco + 40]], 146, TINTA); linha(c, [[0, 190], [0, braco + 40]], 126, manga); }
  const ab = aberta, ded = (dx, a, l) => { c.save(); c.translate(dx, -96); c.rotate(a * ab); linha(c, [[0, 0], [0, -l * mix(.35, 1, ab)]], 52, TINTA); linha(c, [[0, 6], [0, -l * mix(.35, 1, ab)]], 36, pele); c.restore(); };
  c.save(); c.translate(-52, -30); c.rotate(-1.0 * mix(.3, 1, ab)); linha(c, [[0, 0], [0, -82]], 54, TINTA); linha(c, [[8, 4], [0, -82]], 38, pele); c.restore();
  ded(-48, -.3, 84); ded(-17, -.1, 104); ded(16, .1, 100); ded(47, .28, 78);
  forma(c, k => k.roundRect(-70, -112, 140, 150, 46), pele, 9); caixa(c, -36, 14, 72, 34, 0, pele, 0);
  for (const d of [-48, -17, 16, 47]) { c.save(); c.translate(d, -96); c.rotate([-.3, -.1, .1, .28][[-48, -17, 16, 47].indexOf(d)] * ab); linha(c, [[0, 12], [0, -20]], 33, pele); c.restore(); }
  if (ab < .5) for (const d of [-32, 0, 32]) linha(c, [[d, -104], [d, -58]], 6, 'rgba(60,30,40,.5)');
  c.restore();
}
export function lanterna(c, on = 0, s = 1) { // aponta para cima
  c.save(); c.scale(s, s); caixa(c, -42, 0, 84, 250, 20, '#e8574a'); for (const y of [150, 180, 210]) linha(c, [[-24, y], [24, y]], 7, 'rgba(60,20,40,.35)'); caixa(c, -15, 50, 30, 54, 12, on ? '#ffe9a0' : '#8c2f35', 7);
  forma(c, k => { k.moveTo(-42, 6); k.lineTo(-74, -78); k.lineTo(74, -78); k.lineTo(42, 6); k.closePath(); }, '#b93c37'); caixa(c, -82, -104, 164, 34, 12, on ? '#fff0b8' : '#8fa3b8'); c.restore();
}
export function feixe(c, x, y, ang, comp, l0, l1, alfa = .8, q = '255,222,120') { c.save(); c.translate(x, y); c.rotate(ang); const g = c.createLinearGradient(0, 0, 0, -comp); g.addColorStop(0, `rgba(${q},${alfa})`); g.addColorStop(1, `rgba(${q},${alfa * .15})`); c.fillStyle = g; c.beginPath(); c.moveTo(-l0, 0); c.lineTo(-l1, -comp); c.lineTo(l1, -comp); c.lineTo(l0, 0); c.fill(); c.restore(); }
export function cadeira(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); const m = '#c98a52', e = '#a86b3c'; for (const q of [-92, 92]) { caixa(c, q - 14, -470, 28, 300, 8, e); } caixa(c, -96, -440, 192, 54, 14, m); caixa(c, -96, -340, 192, 44, 14, m); for (const q of [-104, 76]) caixa(c, q, -190, 28, 200, 8, e); caixa(c, -84, -200, 24, 160, 6, '#8a5530', 7); caixa(c, 58, -200, 24, 160, 6, '#8a5530', 7); forma(c, k => { k.moveTo(-104, -236); k.lineTo(104, -236); k.lineTo(126, -184); k.lineTo(-126, -184); k.closePath(); }, m); c.restore(); }
export function balde(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); forma(c, k => k.arc(0, -190, 104, Math.PI, 0), null, 12); forma(c, k => { k.moveTo(-112, -190); k.lineTo(112, -190); k.lineTo(82, 0); k.lineTo(-82, 0); k.closePath(); }, '#5cc0b0'); estrela(c, 0, -90, 46); forma(c, k => k.ellipse(0, -190, 112, 26, 0, 0, 7), '#3b7f78'); nuvem(c, [[-60, -196, 24], [-20, -206, 30], [28, -204, 28], [66, -194, 22]], '#fff', 6); c.restore(); }
export function pipoca(c, x, y, r = 1) { nuvem(c, [[x - 11 * r, y, 12 * r], [x + 11 * r, y - 3 * r, 12 * r], [x, y - 13 * r, 12 * r]], '#fff3c4', 5); }
export function carrinho(c, x, y, s = 1) { c.save(); c.translate(x, y); c.scale(s, s); for (const q of [-110, 110]) { circ(c, q, -62, 62, '#ffd84d'); circ(c, q, -62, 16, '#c1373a', 7); for (let i = 0; i < 4; i++) linha(c, [[q + Math.cos(i * .785) * 50, -62 + Math.sin(i * .785) * 50], [q - Math.cos(i * .785) * 50, -62 - Math.sin(i * .785) * 50]], 6, TINTA); } caixa(c, -190, -290, 380, 190, 14, '#e0413f'); texto(c, 'PIPOCA', 0, -192, 64, '#fff3c4'); caixa(c, -170, -540, 340, 250, 8, '#d9f0f7'); c.save(); c.beginPath(); c.rect(-164, -430, 328, 136); c.clip(); for (let i = 0; i < 26; i++) pipoca(c, -160 + (i * 61) % 325, -300 - ((i * 37) % 110), 1.7); c.restore(); for (let i = 0; i < 6; i++) forma(c, k => { const a = -200 + i * 67; k.moveTo(a, -600); k.lineTo(a + 67, -600); k.lineTo(a + 67, -540); k.arc(a + 33, -540, 33, 0, Math.PI); k.closePath(); }, i % 2 ? '#fff3dc' : '#e0413f', 7); c.restore(); }
export function refletor(c, x, y, s, on, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); if (on) { const g = c.createRadialGradient(0, 0, 60, 0, 0, 520); g.addColorStop(0, `rgba(255,236,170,${.85 * on})`); g.addColorStop(1, 'rgba(255,236,170,0)'); c.fillStyle = g; c.fillRect(-540, -540, 1080, 1080); } caixa(c, -36, -330, 72, 170, 10, '#5a5a78'); circ(c, 0, 0, 200, '#5a5a78', 12); circ(c, 0, 0, 160, on > .5 ? '#fff2c0' : on > .15 ? '#d9a95a' : '#6d5c6c', 10); forma(c, k => { k.moveTo(-60, 40); k.lineTo(-30, -30); k.lineTo(0, 20); k.lineTo(30, -30); k.lineTo(60, 40); }, null, 9, on > .5 ? '#ffb52e' : '#3a2c40'); c.restore(); }
export function relogio(c, x, y, r, frac) { circ(c, x, y, r, '#fffaf0', 14); for (let i = 0; i < 12; i++) linha(c, [[x + Math.sin(i * .5236) * r * .8, y - Math.cos(i * .5236) * r * .8], [x + Math.sin(i * .5236) * r * .9, y - Math.cos(i * .5236) * r * .9]], 8, TINTA); linha(c, [[x, y], [x + Math.sin(frac * 6.283) * r * .7, y - Math.cos(frac * 6.283) * r * .7]], 12, '#e0413f'); circ(c, x, y, 14, TINTA, 0); }
/** Trapézio que balança em torno do teto. desenha(c) com origem no centro da barra. */
export function trapezio(c, x, y, comp, ang, desenha) { c.save(); c.translate(x, y); c.rotate(ang); for (const l of [-1, 1]) linha(c, [[l * 150, 0], [l * 150, comp]], 9, '#fff3dc'); if (desenha) desenha(k => { linha(k, [[-180, comp], [180, comp]], 30, TINTA); linha(k, [[-180, comp], [180, comp]], 15, '#ffd84d'); }, comp); else { linha(c, [[-180, comp], [180, comp]], 30, TINTA); linha(c, [[-180, comp], [180, comp]], 15, '#ffd84d'); } c.restore(); }
export const PEND = { alc: 2.25, bE: [-2.35, -1.0], bD: [2.35, 1.0] }; // braços agarrando algo no alto; mãos ~690 acima do pé
export const riscos = (c, x, y, n, r0, r1, q = 'rgba(255,255,255,.8)', l = 10) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + .2; linha(c, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]], l, q); } };
export const noChao = (c, x, y, l = 130, a = .3) => { c.fillStyle = `rgba(50,25,70,${a})`; c.beginPath(); c.ellipse(x, y + 14, Math.max(0, l), 26, 0, 0, 7); c.fill(); };
export const naParede = (c, v, p, dx = 170, s = 1.22, alfa = .44) => sombra(c, k => boneco(k, v, { ...p, x: p.x + dx, y: p.y - 60, s: (p.s || 1) * s }), { alfa });
export const anda = (t, v = 9) => ({ pE: [Math.sin(t * v) * .5, -Math.max(0, Math.cos(t * v)) * .6], pD: [-Math.sin(t * v) * .5, -Math.max(0, -Math.cos(t * v)) * .6], bE: [-.2 - Math.sin(t * v) * .5, .35], bD: [.2 + Math.sin(t * v) * .5, .35] });
export function busto(c, v, x, y, s, p) { c.save(); c.translate(x, y); c.scale(s, s); c.rotate(p.rot || 0); forma(c, k => { k.moveTo(-165, 420); k.quadraticCurveTo(-160, 0, -56, -22); k.lineTo(56, -22); k.quadraticCurveTo(160, 0, 165, 420); }, v.roupa); if (v.mochila) for (const l of [-1, 1]) linha(c, [[l * 62, -6], [l * 84, 400]], 26, v.mochila); c.rotate(p.cab || 0); cabeca(c, v, p); if (p.mais) p.mais(c); c.restore(); }

// ---------- circo ----------
export function lona(k, q = ['#c93a3c', '#f6dfb4', '#7a1f33']) { // teto em gomos
  k.fillStyle = degrade(k, -300, 1500, q[2], q[0]); k.fillRect(-300, -300, 1700, 2600); const ax = 540, ay = -520;
  for (let i = -9; i < 9; i++) if (i % 2) { k.beginPath(); k.moveTo(ax, ay); k.lineTo(ax + i * 410, 2420); k.lineTo(ax + (i + 1) * 410, 2420); k.closePath(); k.fillStyle = q[1]; k.fill(); }
  for (let i = -9; i <= 9; i++) linha(k, [[ax, ay], [ax + i * 410, 2420]], 7, TINTA);
  k.fillStyle = degrade(k, -300, 1200, 'rgba(50,15,60,.62)', 'rgba(80,20,60,.12)'); k.fillRect(-300, -300, 1700, 2600);
}
export function fundoGente(k, y, n = 4) { for (let r = 0; r < n; r++) for (let i = 0; i < 26; i++) { const g = gente(i * 3 + r), X = -300 + i * 68 + (r % 2) * 34, Y = y + r * 52; circ(k, X, Y + 46, 36, g.roupa, 6); circ(k, X, Y, 27, g.cabelo, 6); circ(k, X, Y + 7, 21, g.pele, 0); } k.fillStyle = 'rgba(60,25,80,.42)'; k.fillRect(-300, y - 40, 1700, n * 52 + 60); }
export function picadeiro(k) { lona(k); fundoGente(k, 930); caixa(k, -320, 1120, 1750, 90, 0, '#5b2a5e', 9); for (let i = 0; i < 22; i++) { circ(k, -290 + i * 78, 1165, 15, '#ffe39a', 6); }
  k.fillStyle = degrade(k, 1210, 2150, '#f0c890', '#b97a5c'); k.fillRect(-300, 1210, 1700, 1100); forma(k, q => q.ellipse(540, 1560, 900, 260, 0, 0, 7), 'rgba(255,240,200,.25)', 0); for (let i = 0; i < 40; i++) { k.fillStyle = 'rgba(120,70,60,.2)'; k.beginPath(); k.ellipse((i * 263) % 1600 - 260, 1260 + (i * 149) % 760, 16, 6, 0, 0, 7); k.fill(); } }
export function chaoCirco(k) { k.fillStyle = degrade(k, -300, 2200, '#e0ac78', '#c68a62'); k.fillRect(-300, -300, 1700, 2600); for (let y = -200; y < 2200; y += 230) linha(k, [[-300, y], [1400, y]], 7, 'rgba(90,45,60,.35)'); for (let y = -200, i = 0; y < 2200; y += 230, i++) for (let x = -200; x < 1500; x += 480) linha(k, [[x + (i % 2) * 240, y], [x + (i % 2) * 240, y + 230]], 7, 'rgba(90,45,60,.35)'); for (let i = 0; i < 30; i++) linha(k, [[(i * 311) % 1500 - 200, (i * 487) % 2200 - 100], [(i * 311) % 1500 - 100, (i * 487) % 2200 - 100]], 5, 'rgba(90,45,60,.18)'); }
/** Plateia em degraus. f(i, fila) devolve a pose de cada pessoa; som(i, fila) a força da sombra atrás dela. */
export function plateia(c, { t = 0, y = 720, filas = 4, passo = 215, esc = .62, f = () => ({}), som = null, poseSom = null, alfa = .5, ini = 0 } = {}) {
  for (let r = 0; r < filas; r++) { const Y = y + r * passo, n = 6, dx = 1240 / n, off = r % 2 ? dx / 2 : 0;
    if (som) { const a = lim(som(r)); if (a > .01) sombra(c, k => { for (let j = 0; j < n + 1; j++) { const i = ini + r * 7 + j; boneco(k, gente(i), { ...f(i, r, j), ...(poseSom ? poseSom(i, r, j) : {}), x: -60 + j * dx + off + 58, y: Y + 200 - 74, s: esc * 1.08, t }); } }, { alfa: alfa * a }); }
    for (let j = 0; j < n + 1; j++) { const i = ini + r * 7 + j, p = f(i, r, j); boneco(c, gente(i), { x: -60 + j * dx + off, y: Y + 200, s: esc, t, ...p, ...(p.dy ? { y: Y + 200 + p.dy } : {}) }); }
    caixa(c, -300, Y + 78, 1700, r === filas - 1 ? 1600 : passo + 30, 0, ['#8c3a5c', '#7d3355'][r % 2], 9); linha(c, [[-300, Y + 104], [1400, Y + 104]], 6, 'rgba(255,220,170,.35)'); }
}

export const fundoArq = k => { lona(k); fundoGente(k, 1000, 4); k.fillStyle = '#7d3355'; k.fillRect(-300, 1200, 1700, 1200); linha(k, [[-300, 1200], [1400, 1200]], 10, TINTA); };
