// "A placa": curta avulso, não é série.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js'; import * as a2 from './ato2.js'; import * as a3 from './ato3.js';
export const luxo = 1;
export const cenas = () => [...a1.cenas(), ...a2.cenas(), ...a3.cenas()];
export const eventos = () => [...a1.eventos(), ...a2.eventos(), ...a3.eventos()];
export const borrao = () => [[T(10), T(10) + .6], [T(13), T(13) + .34], [T(24), T(24) + .6], [T(27), T(27) + 1], [T(80) + .05, T(80) + .4], [T(122), T(122) + 1], [Tf(129) - .1, 1e4]];
/** Trilha: leve na viagem, some no silêncio, aperta nas placas, cala na volta e aquece no abraço. */
export const trilha = () => [{ ini: 0, modo: 'leve' }, { ini: T(7), modo: 'nada' }, { ini: T(8), modo: 'leve', vol: .8 }, { ini: T(14), modo: 'circo', vol: .85 }, { ini: T(20), modo: 'nada' }, { ini: T(21), modo: 'calma', vol: .7 }, { ini: T(24), modo: 'leve' }, { ini: T(28), modo: 'calma', vol: .7 }, { ini: T(30), modo: 'nada' }, { ini: T(34), modo: 'circo', vol: .7 }, { ini: T(38), modo: 'nada' }, { ini: T(40), modo: 'tensa', vol: .8 }, { ini: T(45), modo: 'nada' }, { ini: T(47), modo: 'tensa', vol: .8 }, { ini: T(53), modo: 'circo', vol: 1.05 }, { ini: T(56) - .05, modo: 'nada' }, { ini: T(60), modo: 'tensa', vol: .8 }, { ini: T(66), modo: 'nada' }, { ini: T(73), modo: 'calma', vol: .8 }, { ini: T(76), modo: 'conta' }, { ini: T(79, 'voltou') - .1, modo: 'circo' }, { ini: T(85), modo: 'nada' }, { ini: T(93), modo: 'caixinha', vol: .6 }, { ini: T(98), modo: 'nada' }, { ini: T(100), modo: 'caixinha', vol: .8 }, { ini: T(105), modo: 'calma', vol: 1 }, { ini: T(108), modo: 'leve', vol: .7 }, { ini: T(114), modo: 'caixinha', vol: .9 }, { ini: T(115), modo: 'leve' }, { ini: T(126), modo: 'calma', vol: .5 }, { ini: T(127), modo: 'nada' }, { ini: Tf(129) + .2, modo: 'leve' }];
/** Acabamento de luz: brilho macio nas partes claras e poeirinha no ar. Zera nas pontas para o laço fechar. */
let mini;
export function sobre(c, t) {
  const W = 1080, H = 1920, fim = Tf(129) + 1.9, k = Math.max(0, Math.min(1, t * 2, (fim - .25 - t) * 2));
  if (!mini) { mini = new OffscreenCanvas(135, 240); mini.x = mini.getContext('2d'); }
  mini.x.filter = 'blur(3px) brightness(.85) contrast(1.25)'; mini.x.drawImage(c.canvas, 0, 0, 135, 240);
  c.globalCompositeOperation = 'soft-light'; c.globalAlpha = .2; c.imageSmoothingQuality = 'high'; c.drawImage(mini, 0, 0, W, H);
  c.globalCompositeOperation = 'screen'; c.fillStyle = '#fff6d8';
  for (let i = 0; i < 16; i++) { const v = 14 + (i * 7) % 22, y = H - ((t * v + i * 211) % (H + 60)), x = (i * 397) % W + Math.sin(t * .6 + i * 2) * 40; c.globalAlpha = k * (.12 + .12 * Math.sin(t * 1.3 + i)); c.beginPath(); c.arc(x, y, 4 + i % 4 * 1.6, 0, 7); c.fill(); }
}
