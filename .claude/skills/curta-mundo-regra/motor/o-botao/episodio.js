// "O botão", vídeo completo. Curta avulso, não é série. Voz gravada; tempos de cada palavra em tempos.json.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js';
import * as a2 from './ato2.js';
import * as a3 from './ato3.js';
import { REG } from './pecas.js';
const atos = [a1, a2, a3];
export const luxo = 1;
export const cenas = () => REG.cenas = atos.flatMap(a => a.cenas());
export const eventos = () => atos.flatMap(a => a.eventos());
export const borrao = () => [[T(37) - .05, T(37) + .5], [T(63), T(63) + .5]];
export const trilha = () => [{ ini: 0, modo: 'nada', vol: 1 }, { ini: T(1) - .06, modo: 'leve', vol: 0.9 }, { ini: T(3) - .06, modo: 'circo', vol: 0.8 }, { ini: T(9) - .06, modo: 'leve', vol: 0.9 }, { ini: T(13) - .06, modo: 'leve', vol: 1 }, { ini: T(14) - .06, modo: 'tensa', vol: 0.8 }, { ini: T(18) - .06, modo: 'leve', vol: 0.9 }, { ini: T(19) - .06, modo: 'circo', vol: 0.8 }, { ini: T(22) - .06, modo: 'conta', vol: 0.9 }, { ini: T(23) - .06, modo: 'nada', vol: 1 }, { ini: T(24) - .06, modo: 'leve', vol: 0.8 }, { ini: T(26) - .06, modo: 'circo', vol: 0.9 }, { ini: T(29) - .06, modo: 'tensa', vol: 0.9 }, { ini: T(33) - .06, modo: 'circo', vol: 0.8 }, { ini: T(34) - .06, modo: 'tensa', vol: 0.8 }, { ini: T(36) - .06, modo: 'nada', vol: 1 }, { ini: T(39) - .06, modo: 'vitoria', vol: 1 }, { ini: T(45) - .06, modo: 'nada', vol: 1 }, { ini: T(50) - .06, modo: 'tensa', vol: 0.7 }, { ini: T(51) - .06, modo: 'nada', vol: 1 }, { ini: T(52) - .06, modo: 'conta', vol: 1 }, { ini: T(56) - .06, modo: 'nada', vol: 1 }, { ini: T(57) - .06, modo: 'tensa', vol: 0.9 }, { ini: T(60) - .06, modo: 'circo', vol: 0.9 }, { ini: T(64) - .06, modo: 'nada', vol: 1 }, { ini: T(67) - .06, modo: 'leve', vol: 0.6 }, { ini: T(69) - .06, modo: 'calma', vol: 0.7 }, { ini: T(75) - .06, modo: 'nada', vol: 1 }, { ini: T(81) - .06, modo: 'caixinha', vol: 0.8 }, { ini: T(84) - .06, modo: 'nada', vol: 1 }, { ini: T(88) - .06, modo: 'caixinha', vol: 0.8 }, { ini: T(90) - .06, modo: 'calma', vol: 0.9 }, { ini: T(94) - .06, modo: 'nada', vol: 1 }, { ini: T(95) - .06, modo: 'calma', vol: 0.6 }, { ini: T(98) - .06, modo: 'caixinha', vol: 1 }, { ini: T(100) - .06, modo: 'leve', vol: 0.9 }, { ini: T(102) - .06, modo: 'vitoria', vol: 0.8 }, { ini: T(104) - .06, modo: 'circo', vol: 0.9 }, { ini: T(105) - .06, modo: 'nada', vol: 1 }];
/** Acabamento de luz: brilho macio nas partes claras e poeirinha no ar. Zera nas pontas para o laço fechar. */
let mini;
export function sobre(c, t) {
  const W = 1080, H = 1920, fim = Tf(105) + .02, k = Math.max(0, Math.min(1, t * 2, (fim - .25 - t) * 2));
  if (!mini) { mini = new OffscreenCanvas(135, 240); mini.x = mini.getContext('2d'); }
  mini.x.filter = 'blur(3px) brightness(.85) contrast(1.25)'; mini.x.drawImage(c.canvas, 0, 0, 135, 240);
  c.globalCompositeOperation = 'soft-light'; c.globalAlpha = .2; c.imageSmoothingQuality = 'high'; c.drawImage(mini, 0, 0, W, H);
  c.globalCompositeOperation = 'screen'; c.fillStyle = '#fff6d8';
  for (let i = 0; i < 16; i++) { const v = 14 + (i * 7) % 22, y = H - ((t * v + i * 211) % (H + 60)), x = (i * 397) % W + Math.sin(t * .6 + i * 2) * 40; c.globalAlpha = k * (.12 + .12 * Math.sin(t * 1.3 + i)); c.beginPath(); c.arc(x, y, 4 + i % 4 * 1.6, 0, 7); c.fill(); }
}
