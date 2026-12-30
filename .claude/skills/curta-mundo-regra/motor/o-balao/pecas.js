// Elenco, balões e cenários de "O balão". Curta avulso, não é série.
import { W, H, TINTA, lim, suave, sai, mola, mix, chave, forma, circ, caixa, linha, boneco, fundo, vivo, texto, emSombra } from '../motor.js';
import * as P from '../a-sombra/pecas.js';
const s = Math.sin, co = Math.cos;
export const CORES = ['#ffcf3f', '#4fb6d8', '#ff8fb0', '#7bc96f', '#a884e0', '#ff9f4a'], VERM = '#e23b3b';
const claro = (q, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(q.slice(i, i + 2), 16) * (k < 0 ? 1 + k : 1 - k) + (k > 0 ? 255 * k : 0)))).toString(16).padStart(2, '0')).join('');
export const AVO = { pele: '#c08457', cabelo: '#f1ece2', roupa: '#5f8f6a', calca: '#6b5544', sapato: '#7d879c', olho: '#5a3a22', fase: .8,
  cabeloTras: (c, y) => P.nuvem(c, [[-136, y - 6, 44], [136, y - 6, 44], [-120, y - 50, 36], [120, y - 50, 36]], '#f1ece2', 8),
  cabeloFrente: (c, y) => { forma(c, k => { k.moveTo(-146, y - 46); k.bezierCurveTo(-140, y - 186, 140, y - 186, 146, y - 46); k.quadraticCurveTo(0, y - 92, -146, y - 46); }, '#8a6a4a', 9); forma(c, k => { k.moveTo(-60, y - 84); k.quadraticCurveTo(90, y - 118, 196, y - 40); k.quadraticCurveTo(70, y - 62, -60, y - 66); k.closePath(); }, '#75583c', 9);
    P.nuvem(c, [[-34, y + 66, 26], [34, y + 66, 26], [-62, y + 74, 17], [62, y + 74, 17]], '#f1ece2', 7); },
  detalhe: c => { c.fillStyle = '#f3e3c4'; c.beginPath(); c.moveTo(-30, -240); c.lineTo(30, -240); c.lineTo(0, -130); c.fill(); for (const y of [-110, -70, -30]) { c.fillStyle = '#f3e3c4'; c.beginPath(); c.arc(0, y, 7, 0, 7); c.fill(); } } };
export const DENTISTA = { pele: '#f0c39c', cabelo: '#3b3f5a', roupa: '#f4fbff', calca: '#5fb8b4', sapato: '#ffffff', olho: '#3f6aa8', fase: 1.7,
  cabeloFrente: (c, y) => { forma(c, k => { k.moveTo(-142, y - 10); k.bezierCurveTo(-170, y - 190, 60, y - 210, 150, y - 120); k.quadraticCurveTo(150, y - 60, 140, y - 16); k.quadraticCurveTo(110, y - 92, 20, y - 96); k.quadraticCurveTo(-90, y - 92, -142, y - 10); }, '#3b3f5a', 9); linha(c, [[-140, y - 86], [140, y - 86]], 20, TINTA); circ(c, 0, y - 96, 42, '#dfe8f2', 9); circ(c, 0, y - 96, 15, '#8fa3b8', 6); },
  detalhe: c => { c.fillStyle = '#5fb8b4'; c.fillRect(-9, -230, 18, 260); } };
export const PREFEITO = { pele: '#e9b48e', cabelo: '#5a3a2a', roupa: '#3d4a78', calca: '#3d4a78', sapato: '#2b2f45', olho: '#4a6a3a', fase: 2.2,
  cabeloFrente: (c, y) => { caixa(c, -160, y - 112, 320, 34, 16, '#2f3658', 9); caixa(c, -104, y - 262, 208, 160, 14, '#2f3658', 9); caixa(c, -104, y - 142, 208, 32, 4, '#e8574a', 7); forma(c, k => { k.moveTo(0, y + 62); k.bezierCurveTo(-30, y + 46, -84, y + 50, -96, y + 86); k.quadraticCurveTo(-40, y + 92, 0, y + 74); k.quadraticCurveTo(40, y + 92, 96, y + 86); k.bezierCurveTo(84, y + 50, 30, y + 46, 0, y + 62); }, '#5a3a2a', 7); },
  detalhe: c => { linha(c, [[-90, -230], [90, 0]], 44, '#ffd84d'); linha(c, [[-90, -230], [90, 0]], 15, '#4fae7c'); } };

/** Balão com volume. x, y = nó; o corpo fica acima. a = achatamento (-1 a 1). */
export function balao(c, x, y, r, cor, { a = 0, rot = 0, tr = 9 } = {}) {
  if (r < 2) return; c.save(); c.translate(x, y); c.rotate(rot); c.scale(1 + a * .16, 1 - a * .16);
  forma(c, k => { k.moveTo(0, -r * .1); k.lineTo(-r * .13, r * .07); k.lineTo(r * .13, r * .07); k.closePath(); }, claro(cor, -.18), tr * .8);
  const g = c.createRadialGradient(-r * .34, -r * 1.55, r * .1, 0, -r * 1.1, r * 1.35); g.addColorStop(0, claro(cor, .32)); g.addColorStop(.45, cor); g.addColorStop(1, claro(cor, -.3));
  c.beginPath(); c.moveTo(0, -r * .06); c.bezierCurveTo(-r * .55, -r * .3, -r, -r * .72, -r, -r * 1.25); c.bezierCurveTo(-r, -r * 2.5, r, -r * 2.5, r, -r * 1.25); c.bezierCurveTo(r, -r * .72, r * .55, -r * .3, 0, -r * .06); c.closePath();
  c.fillStyle = emSombra() ? '#2a2150' : g; c.fill(); c.lineWidth = tr; c.strokeStyle = emSombra() ? '#2a2150' : TINTA; c.lineJoin = 'round'; c.stroke();
  if (!emSombra()) { c.save(); c.clip(); c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = r * .07; c.beginPath(); c.arc(0, -r * 1.18, r * .86, .25, 1.35); c.stroke(); c.restore(); c.fillStyle = 'rgba(255,255,255,.72)'; c.beginPath(); c.ellipse(-r * .47, -r * 1.68, r * .13, r * .27, .55, 0, 7); c.fill(); c.beginPath(); c.arc(-r * .62, -r * 1.24, r * .06, 0, 7); c.fill(); }
  c.restore();
}
export function corda(c, a, b, folga = 0, l = 6) { const m = [(a[0] + b[0]) / 2 + folga, (a[1] + b[1]) / 2 + Math.abs(folga) * .5]; for (const [w, f] of [[l + 7, TINTA], [l, '#fff3dc']]) forma(c, k => { k.moveTo(...a); k.quadraticCurveTo(...m, ...b); }, null, w, f); }
/** Guarda um ponto do corpo (pulso, tornozelo) em coordenadas da cena, para a corda nascer exatamente nele. */
export function ancora(c, dx = 0, dy = 0) { const o = { p: null, cb: k => { const q = k.getTransform().transformPoint(new DOMPoint(dx, dy)); o.p = [q.x, q.y]; } }; o.pos = () => { const q = c.getTransform().inverse().transformPoint(new DOMPoint(...o.p)); return [q.x, q.y]; }; return o; }
/** Pulseira de corda com nó: sempre por cima do pulso (ou do tornozelo). l = meia largura do membro. */
export function pulseira(c, l = 24) { linha(c, [[-l, 0], [l, 0]], 17, TINTA); linha(c, [[-l, 0], [l, 0]], 9, '#fff3dc'); circ(c, l * .5, 0, 9, '#fff3dc', 5); }
/** Boneco com balões amarrados num pulso. bs = [[dx, dy, raio, cor], ...]. O braço vai para o lado, para a mão aparecer. Devolve os nós dos balões. */
export function amarrado(c, v, p, bs, { t = 0, lado = 'D', puxa = 0 } = {}) {
  const o = ancora(c, 12, -30), D = lado === 'D', q = { alc: 1.28, ...p }, extra = D ? 'mao' : 'maoE', ant = p[extra]; if (!p.livre) q[D ? 'bD' : 'bE'] = D ? [1.98, .66] : [-1.98, -.66];
  q[extra] = k => { o.cb(k); ant?.(k); k.save(); k.translate(0, -30); if (bs.length) pulseira(k, 21); k.restore(); };
  boneco(c, v, q); const [hx, hy] = o.pos(), z = p.s || 1, nos = [], frente = bs.length < 4;
  bs.forEach(([dx, dy, r, cor], i) => nos.push([hx + dx + s(t * 1.7 + i * 1.3) * r * .16, hy + dy + co(t * 2.1 + i) * r * .07, r, cor, i]));
  const fio = ([X, Y, r, , i]) => corda(c, [hx, hy], [X, Y + r * .05], s(t * 2.4 + i) * 16 * (1 - puxa), 5 * z), bola = ([X, Y, r, cor, i]) => balao(c, X, Y, r, cor, { rot: s(t * 1.7 + i * 1.3 + .6) * .1, tr: 8 });
  if (frente) { nos.forEach(bola); boneco(c, v, q); nos.forEach(fio); } else { nos.forEach(n => { fio(n); bola(n); }); boneco(c, v, q); }
  return nos;
}
export const cacho = (n, R, r, alt, seed = 0) => [...Array(n)].map((_, i) => { const a = i * 2.39996, q = Math.sqrt((i + .5) / n) * R; return [co(a) * q, -alt + s(a) * q * .8, r * (.82 + (i * 7 + seed) % 5 * .08), CORES[(i + seed) % 6]]; }).sort((a, b) => a[1] - b[1]);

function casa(k, x, y, w, h, q, tel, n = 0) { caixa(k, x, y - h, w, h + 40, 4, q, 8); for (let i = 0; i < Math.floor(h / 170); i++) for (let j = 0; j < Math.floor(w / 110); j++) { const X = x + 34 + j * 104, Y = y - h + 40 + i * 150; caixa(k, X, Y, 54, 76, 6, (i + j + n) % 3 ? '#bfe4f4' : '#ffe9a8', 6); linha(k, [[X + 27, Y + 4], [X + 27, Y + 72]], 4, TINTA); linha(k, [[X - 7, Y + 82], [X + 61, Y + 82]], 9, tel); }
  forma(k, c => { c.moveTo(x - 24, y - h + 6); c.lineTo(x + w / 2, y - h - w * .42); c.lineTo(x + w + 24, y - h + 6); c.closePath(); }, tel, 9); caixa(k, x + w * .68, y - h - w * .34, 34, 74, 3, '#a85a4a', 7); }
export const ceu = (a = '#6cc3e8', b = '#ffeccb') => k => { k.fillStyle = P.degrade(k, -300, 1700, a, b); k.fillRect(-300, -300, W + 600, H + 600); circ(k, 860, 260, 92, '#fff0b8', 0); k.fillStyle = 'rgba(255,240,184,.35)'; k.beginPath(); k.arc(860, 260, 150, 0, 7); k.fill(); };
const PAL = [['#ffd9a0', '#d9694f'], ['#f7b2a8', '#7a5cc0'], ['#bfe3c8', '#3f8f8a'], ['#ffe6b8', '#c9544c'], ['#c9d4f5', '#5567a8'], ['#f9c9d8', '#b85a7a']];
export const fileira = (y, z, seed, veu) => k => { let x = -280; for (let i = 0; x < 1380; i++) { const w = (190 + (i * 53 + seed * 31) % 110) * z, h = (330 + (i * 97 + seed * 57) % 260) * z, [a, b] = PAL[(i + seed) % 6]; casa(k, x, y, w, h, a, b, i); x += w + 6; } k.globalCompositeOperation = 'source-atop'; k.fillStyle = veu; k.fillRect(-300, -300, 1700, 2600); k.globalCompositeOperation = 'source-over'; };
export function nuvens(c, t, y0 = 200, v = 40, n = 5) { for (let i = 0; i < n; i++) { const x = ((i * 397 + t * v * (1 + i % 3 * .4)) % 1700) - 300, y = y0 + (i * 173) % 420; P.nuvem(c, [[x, y, 46], [x + 60, y - 22, 60], [x + 126, y, 48]], '#fffdf6', 0); } }
/** Sala: papel de parede, rodapé, piso de tábuas, janela e quadros. */
export const sala = (a, b, piso, { janela = [130, 420], quadros = 1 } = {}) => k => { k.fillStyle = P.degrade(k, 0, 1300, a, b); k.fillRect(-300, -300, 1700, 2600); k.fillStyle = 'rgba(255,255,255,.13)'; for (let x = -300; x < 1400; x += 120) k.fillRect(x, -300, 60, 1700);
  k.fillStyle = piso; k.fillRect(-300, 1380, 1700, 900); caixa(k, -320, 1336, 1740, 50, 0, '#fff3dc', 8); for (let y = 1470; y < 2200; y += 110) linha(k, [[-300, y], [1400, y]], 6, 'rgba(60,30,40,.25)'); for (let i = 0; i < 14; i++) linha(k, [[-200 + i * 173 % 1500, 1390 + (i % 6) * 110 - 30], [-200 + i * 173 % 1500, 1470 + (i % 6) * 110]], 6, 'rgba(60,30,40,.2)');
  if (janela) { const [x, y] = janela; caixa(k, x, y, 250, 330, 14, '#aee0f2', 11); linha(k, [[x + 125, y + 6], [x + 125, y + 324]], 10, '#fff3dc'); linha(k, [[x + 6, y + 165], [x + 244, y + 165]], 10, '#fff3dc'); caixa(k, x - 24, y + 326, 298, 26, 8, '#fff3dc', 8); for (const l of [0, 1]) forma(k, q => { const X = x + l * 250; q.moveTo(X, y - 16); q.quadraticCurveTo(X + (l ? -90 : 90), y + 100, X + (l ? -10 : 10), y + 320); q.lineTo(X + (l ? 56 : -56), y + 320); q.lineTo(X + (l ? 56 : -56), y - 16); q.closePath(); }, '#e8778a', 8); }
  if (quadros) for (const [x, y, w, h, q] of [[620, 420, 150, 190, '#ffe6b8'], [820, 500, 190, 140, '#c9e8d8']]) { caixa(k, x, y, w, h, 6, '#a06a45', 9); caixa(k, x + 18, y + 18, w - 36, h - 36, 4, q, 5); circ(k, x + w / 2, y + h / 2 + 6, 24, '#c08457', 5); } };
export const azulejo = k => { k.fillStyle = '#c9f0ea'; k.fillRect(-300, -300, 1700, 2600); for (let x = -300; x < 1400; x += 130) linha(k, [[x, -300], [x, 1390]], 5, 'rgba(70,150,150,.25)'); for (let y = -300; y < 1390; y += 130) linha(k, [[-300, y], [1400, y]], 5, 'rgba(70,150,150,.25)'); caixa(k, -320, -320, 1740, 420, 0, '#f3fffc', 10); k.fillStyle = '#8fcfc8'; k.fillRect(-300, 1390, 1700, 900); linha(k, [[-300, 1390], [1400, 1390]], 10, TINTA);
  k.save(); k.translate(72, -60); caixa(k, 700, 620, 270, 340, 10, '#fff', 9); texto(k, 'SORRIA!', 835, 670, 46, '#e8574a', null); forma(k, c => { c.moveTo(770, 760); c.bezierCurveTo(770, 700, 830, 716, 835, 730); c.bezierCurveTo(840, 716, 900, 700, 900, 760); c.bezierCurveTo(900, 820, 880, 900, 860, 900); c.quadraticCurveTo(836, 820, 812, 900); c.bezierCurveTo(790, 900, 770, 820, 770, 760); }, '#fffaf0', 8); k.restore(); };
vivo('ceuB ceuC', (c, t) => { nuvens(c, t); for (let i = 0; i < 5; i++) { const x = (t * 150 + i * 90) % 1700 - 300, y = 520 + i * 34 + s(t + i) * 20, b = s(t * 12 + i) * 13; linha(c, [[x - 20, y - b], [x, y], [x + 20, y - b]], 6, TINTA); } });
