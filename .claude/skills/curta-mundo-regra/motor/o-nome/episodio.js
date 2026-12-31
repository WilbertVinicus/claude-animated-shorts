// "O nome", vídeo completo. Curta avulso, não é série. Voz gravada; tempos de cada palavra em tempos.json.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js';
import * as a2 from './ato2.js';
import * as a3 from './ato3.js';
const atos = [a1, a2, a3];
export const luxo = 1;
export const cenas = () => atos.flatMap(a => a.cenas());
export const eventos = () => atos.flatMap(a => a.eventos());
export const borrao = () => [[T(33), T(33) + .3], [T(35, 'chutou') - .1, T(35, 'chutou') + .2], [T(70), T(70, 'desbloqueei') - .1], [T(87) - .05, T(87) + .25]];
export const trilha = () => [{ ini: 0, modo: 'leve' }, { ini: T(1) - .1, modo: 'circo', vol: .8 }, { ini: T(3) - .1, modo: 'calma' }, { ini: T(4) - .05, modo: 'leve' }, { ini: T(8) - .1, modo: 'nada' }, { ini: T(9) - .05, modo: 'vitoria', vol: .9 }, { ini: T(10) - .1, modo: 'leve' }, { ini: T(16) - .1, modo: 'nada' }, { ini: T(17) - .1, modo: 'tensa' }, { ini: T(22) - .1, modo: 'circo', vol: .8 }, { ini: T(26) - .1, modo: 'leve' }, { ini: T(29) - .05, modo: 'conta' }, { ini: T(30, 'bloqueou'), modo: 'nada' }, { ini: T(31) - .05, modo: 'tensa', vol: .8 }, { ini: T(32) - .1, modo: 'nada' }, { ini: T(33) - .05, modo: 'vitoria' }, { ini: T(35, 'chutou'), modo: 'nada' }, { ini: T(36), modo: 'tensa' }, { ini: T(42) - .05, modo: 'conta' }, { ini: T(43, 'Nico'), modo: 'nada' }, { ini: T(46) - .1, modo: 'calma' }, { ini: T(51) - .1, modo: 'conta' }, { ini: T(52) - .05, modo: 'nada' }, { ini: T(54) - .05, modo: 'calma' }, { ini: T(58, 'não') - .05, modo: 'tensa', vol: .8 }, { ini: T(61) - .1, modo: 'conta' }, { ini: T(65) - .05, modo: 'nada' }, { ini: T(67) - .05, modo: 'calma', vol: .8 }, { ini: T(68) - .1, modo: 'nada' }, { ini: T(70) - .1, modo: 'conta' }, { ini: T(73) - .05, modo: 'nada' }, { ini: T(75) - .05, modo: 'tensa' }, { ini: T(78) - .05, modo: 'nada' }, { ini: T(79), modo: 'tensa' }, { ini: T(80, 'brava') - .05, modo: 'nada' }, { ini: T(83) - .05, modo: 'vitoria' }, { ini: T(88) - .1, modo: 'calma', vol: .8 }, { ini: T(89, 'fundo'), modo: 'nada' }, { ini: T(91) - .02, modo: 'vitoria', vol: .8 }, { ini: T(97) - .05, modo: 'calma' }, { ini: T(101) - .05, modo: 'nada' }, { ini: T(103) - .1, modo: 'vitoria' }, { ini: T(106) - .05, modo: 'leve' }, { ini: T(109) - .05, modo: 'circo', vol: .8 }, { ini: T(111) - .05, modo: 'nada' }];
/** Acabamento de luz: brilho macio nas partes claras e poeirinha no ar. Zera nas pontas para o laço fechar. */
let mini;
export function sobre(c, t) {
  const W = 1080, H = 1920, fim = Tf(111) + .02, k = Math.max(0, Math.min(1, t * 2, (fim - .25 - t) * 2));
  if (!mini) { mini = new OffscreenCanvas(135, 240); mini.x = mini.getContext('2d'); }
  mini.x.filter = 'blur(3px) brightness(.85) contrast(1.25)'; mini.x.drawImage(c.canvas, 0, 0, 135, 240);
  c.globalCompositeOperation = 'soft-light'; c.globalAlpha = .2; c.imageSmoothingQuality = 'high'; c.drawImage(mini, 0, 0, W, H);
  c.globalCompositeOperation = 'screen'; c.fillStyle = '#fff6d8';
  for (let i = 0; i < 16; i++) { const v = 14 + (i * 7) % 22, y = H - ((t * v + i * 211) % (H + 60)), x = (i * 397) % W + Math.sin(t * .6 + i * 2) * 40; c.globalAlpha = k * (.12 + .12 * Math.sin(t * 1.3 + i)); c.beginPath(); c.arc(x, y, 4 + i % 4 * 1.6, 0, 7); c.fill(); }
}
