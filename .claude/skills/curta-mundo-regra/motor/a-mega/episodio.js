// "A Mega da Virada": curta avulso, não é série.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js'; import * as a2 from './ato2.js'; import * as a3 from './ato3.js';
export const luxo = 1;
export const cenas = () => [...a1.cenas(), ...a2.cenas(), ...a3.cenas()];
export const eventos = () => [...a1.eventos(), ...a2.eventos(), ...a3.eventos()];
export const borrao = () => [[T(0, 'mega') - .12, T(0, 'já') + .25], [T(5, 'cima') - .25, T(5, 'cima') - .22], [T(35), T(35) + .7], [T(36) - .05, T(36) + .35], ...[47, 48, 49, 52, 53, 57].map(n => [T(n) - .06, T(n) + .12]), [T(70) + .08, T(70) + .42], [T(104) - .06, T(104) + .5], [Tf(128) - .1, 1e4]];
/** Trilha: brinca nos sonhos, aperta no sorteio, some à meia-noite, volta na casa do vovô e cala no bilhete. */
export const trilha = () => [{ ini: 0, modo: 'leve' }, { ini: T(13), modo: 'calma', vol: .8 }, { ini: T(18), modo: 'circo', vol: .85 }, { ini: T(23), modo: 'circo', vol: .6 }, { ini: T(29), modo: 'nada' }, { ini: T(30), modo: 'circo', vol: .8 }, { ini: T(33), modo: 'nada' }, { ini: T(34), modo: 'leve', vol: .8 }, { ini: T(37), modo: 'nada' }, { ini: T(38), modo: 'circo', vol: .8 }, { ini: T(40), modo: 'calma', vol: .9 }, { ini: T(44), modo: 'tensa', vol: .9 }, { ini: T(50), modo: 'nada' }, { ini: T(52), modo: 'tensa', vol: 1.05 }, { ini: T(57) - .05, modo: 'nada' }, { ini: T(61), modo: 'conta' }, { ini: T(67), modo: 'nada' }, { ini: T(81), modo: 'caixinha', vol: .8 }, { ini: T(86), modo: 'leve', vol: .7 }, { ini: T(89), modo: 'nada' }, { ini: T(91), modo: 'caixinha' }, { ini: T(93), modo: 'vitoria', vol: .9 }, { ini: T(101), modo: 'tensa', vol: .7 }, { ini: T(104), modo: 'nada' }, { ini: T(107), modo: 'tensa', vol: .8 }, { ini: T(116), modo: 'nada' }, { ini: T(120), modo: 'caixinha', vol: .8 }, { ini: T(124), modo: 'calma', vol: .9 }, { ini: T(127), modo: 'leve', vol: .8 }, { ini: T(128) - .05, modo: 'nada' }, { ini: Tf(128) + .2, modo: 'leve' }];
/** Acabamento de luz: brilho macio nas partes claras e poeirinha no ar. Zera nas pontas para o laço fechar. */
let mini;
export function sobre(c, t) {
  const W = 1080, H = 1920, fim = Tf(128) + 1.8, k = Math.max(0, Math.min(1, t * 2, (fim - .25 - t) * 2));
  if (!mini) { mini = new OffscreenCanvas(135, 240); mini.x = mini.getContext('2d'); }
  mini.x.filter = 'blur(3px) brightness(.85) contrast(1.25)'; mini.x.drawImage(c.canvas, 0, 0, 135, 240);
  c.globalCompositeOperation = 'soft-light'; c.globalAlpha = .2; c.imageSmoothingQuality = 'high'; c.drawImage(mini, 0, 0, W, H);
  c.globalCompositeOperation = 'screen'; c.fillStyle = '#fff6d8';
  for (let i = 0; i < 16; i++) { const v = 14 + (i * 7) % 22, y = H - ((t * v + i * 211) % (H + 60)), x = (i * 397) % W + Math.sin(t * .6 + i * 2) * 40; c.globalAlpha = k * (.12 + .12 * Math.sin(t * 1.3 + i)); c.beginPath(); c.arc(x, y, 4 + i % 4 * 1.6, 0, 7); c.fill(); }
}
