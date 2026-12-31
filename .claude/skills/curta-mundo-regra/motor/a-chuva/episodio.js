// "A chuva", vídeo completo. Curta avulso, não é série. Voz gravada; tempos de cada palavra em tempos.json.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js';
import * as a2 from './ato2.js';
import * as a3 from './ato3.js';
const atos = [a1, a2, a3];
export const luxo = 1;
export const cenas = () => atos.flatMap(a => a.cenas());
export const eventos = () => atos.flatMap(a => a.eventos());
export const borrao = () => [[T(8, 'testa') - .18, T(8, 'testa')], [T(64, 'quebrou') - .1, T(64, 'quebrou') + .12], [T(73, 'segurou') - .15, T(73, 'segurou') + .05], [T(111) + .72, T(111) + 1.1]];
export const trilha = () => [{ ini: 0, modo: 'leve' }, { ini: T(4) - .06, modo: 'circo', vol: 0.8 }, { ini: T(7) - .06, modo: 'leve' }, { ini: T(10) - .06, modo: 'circo', vol: 0.8 }, { ini: T(14) - .06, modo: 'leve' }, { ini: T(16) - .06, modo: 'caixinha', vol: 0.9 }, { ini: T(20) - .06, modo: 'leve' }, { ini: T(23) - .06, modo: 'tensa', vol: 0.8 }, { ini: T(27) - .06, modo: 'caixinha', vol: 0.8 }, { ini: T(29) - .06, modo: 'nada' }, { ini: T(30) - .06, modo: 'tensa' }, { ini: T(31) - .06, modo: 'circo', vol: 0.8 }, { ini: T(33) - .06, modo: 'nada' }, { ini: T(35) - .06, modo: 'conta' }, { ini: T(40) - .06, modo: 'nada' }, { ini: T(43) - .06, modo: 'calma', vol: 0.8 }, { ini: T(48) - .06, modo: 'nada' }, { ini: T(49) - .06, modo: 'caixinha', vol: 0.8 }, { ini: T(53) + .3, modo: 'nada' }, { ini: T(55) - .06, modo: 'calma', vol: 0.8 }, { ini: T(57) - .06, modo: 'nada' }, { ini: T(58) - .06, modo: 'tensa' }, { ini: T(61) - .06, modo: 'calma' }, { ini: T(62) - .06, modo: 'conta' }, { ini: T(64, 'quebrou') - .04, modo: 'nada' }, { ini: T(68) - .06, modo: 'conta' }, { ini: T(70) - .06, modo: 'vitoria' }, { ini: T(77) - .06, modo: 'calma', vol: 0.7 }, { ini: T(78) - .06, modo: 'nada' }, { ini: T(80) - .06, modo: 'caixinha' }, { ini: T(87) - .06, modo: 'caixinha', vol: 0.9 }, { ini: T(93) - .06, modo: 'calma' }, { ini: T(95) - .06, modo: 'leve', vol: 0.9 }, { ini: T(97) - .06, modo: 'nada' }, { ini: T(100) - .06, modo: 'caixinha', vol: 0.7 }, { ini: T(103) - .06, modo: 'caixinha' }, { ini: T(106) - .06, modo: 'leve' }, { ini: T(108) - .06, modo: 'vitoria', vol: 0.9 }, { ini: T(109) - .06, modo: 'circo', vol: 0.8 }, { ini: T(111) - .06, modo: 'nada' }];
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
