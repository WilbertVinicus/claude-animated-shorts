// "O segredo": curta avulso, não é série.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js'; import * as a2 from './ato2.js'; import * as a3 from './ato3.js';
export const luxo = 1;
export const cenas = () => [...a1.cenas(), ...a2.cenas(), ...a3.cenas()];
export const eventos = () => [...a1.eventos(), ...a2.eventos(), ...a3.eventos()];
export const borrao = () => [[T(6, 'pedra') - .05, T(6, 'muda') + .3], [T(17, 'quebrou') - .4, T(17, 'quebrou') - .12], [T(58) + .45, T(58) + 1.45], [T(71) + .45, T(71) + 1.0], [T(109) + .2, T(110) - .12], [T(119) - .04, T(119) + .5], [Tf(119) + .9, 1e4]];
/** Trilha: brinca na regra, desconfia na investigação, some na ponte, cresce nas confissões, some de novo na pedrinha. */
export const trilha = () => [{ ini: 0, modo: 'leve' }, { ini: T(15, 'crime') - .1, modo: 'tensa', vol: .8 }, { ini: T(22), modo: 'circo', vol: .8 }, { ini: T(23), modo: 'tensa', vol: .9 }, { ini: T(26), modo: 'circo', vol: .8 }, { ini: T(27), modo: 'tensa', vol: .8 }, { ini: T(32), modo: 'leve' }, { ini: T(37), modo: 'nada' }, { ini: T(44), modo: 'conta', vol: .9 }, { ini: T(53), modo: 'nada' }, { ini: T(54), modo: 'calma' }, { ini: T(57), modo: 'tensa' }, { ini: T(64), modo: 'nada' }, { ini: T(69) - .1, modo: 'caixinha' }, { ini: T(72) - .1, modo: 'nada' }, { ini: T(74), modo: 'circo', vol: .85 }, { ini: T(84), modo: 'nada' }, { ini: T(86), modo: 'vitoria' }, { ini: T(93), modo: 'calma', vol: .8 }, { ini: T(96), modo: 'nada' }, { ini: T(101), modo: 'caixinha', vol: .9 }, { ini: T(110) - .1, modo: 'nada' }, { ini: T(111), modo: 'circo', vol: .8 }, { ini: T(114), modo: 'nada' }, { ini: T(115), modo: 'leve' }, { ini: T(118) - .05, modo: 'nada' }, { ini: T(119), modo: 'vitoria', vol: 1.1 }];
/** Acabamento de luz: brilho macio nas partes claras e poeirinha no ar. Zera nas pontas para o laço fechar. */
let mini;
export function sobre(c, t) {
  const W = 1080, H = 1920, fim = Tf(119) + 1.55, k = Math.max(0, Math.min(1, t * 2, (fim - .25 - t) * 2));
  if (!mini) { mini = new OffscreenCanvas(135, 240); mini.x = mini.getContext('2d'); }
  mini.x.filter = 'blur(3px) brightness(.85) contrast(1.25)'; mini.x.drawImage(c.canvas, 0, 0, 135, 240);
  c.globalCompositeOperation = 'soft-light'; c.globalAlpha = .2; c.imageSmoothingQuality = 'high'; c.drawImage(mini, 0, 0, W, H);
  c.globalCompositeOperation = 'screen'; c.fillStyle = '#fff6d8';
  for (let i = 0; i < 16; i++) { const v = 14 + (i * 7) % 22, y = H - ((t * v + i * 211) % (H + 60)), x = (i * 397) % W + Math.sin(t * .6 + i * 2) * 40; c.globalAlpha = k * (.12 + .12 * Math.sin(t * 1.3 + i)); c.beginPath(); c.arc(x, y, 4 + i % 4 * 1.6, 0, 7); c.fill(); }
}
