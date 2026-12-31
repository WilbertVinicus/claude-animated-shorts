// "O medo", vídeo completo. Curta avulso, não é série. Voz gravada; tempos de cada palavra em tempos.json.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js';
import * as a2 from './ato2.js';
import * as a3 from './ato3.js';
const atos = [a1, a2, a3];
export const luxo = 1;
export const cenas = () => atos.flatMap(a => a.cenas());
export const eventos = () => atos.flatMap(a => a.eventos());
export const borrao = () => [[T(30, 'puxou') - .05, T(30, 'puxou') + .3], [T(45, 'pegou') - .1, T(45, 'pegou') + .15], [T(50) + .05, T(50) + .5], [T(76, 'encolheram') - .1, T(76, 'encolheram') + .3]];
export const trilha = () => [{ ini: 0, modo: 'circo', vol: 0.8 }, { ini: T(4) - .06, modo: 'tensa', vol: 0.7 }, { ini: T(5) - .06, modo: 'circo', vol: 0.8 }, { ini: T(11) - .06, modo: 'leve', vol: 1 }, { ini: T(14) - .06, modo: 'leve', vol: 0.9 }, { ini: T(16) - .06, modo: 'circo', vol: 0.8 }, { ini: T(18) - .06, modo: 'nada', vol: 1 }, { ini: T(20) - .06, modo: 'tensa', vol: 1 }, { ini: T(23) - .06, modo: 'nada', vol: 1 }, { ini: T(24) - .06, modo: 'leve', vol: 0.8 }, { ini: T(28) - .06, modo: 'nada', vol: 1 }, { ini: T(29) - .06, modo: 'tensa', vol: 0.8 }, { ini: T(30) - .06, modo: 'circo', vol: 0.8 }, { ini: T(31) - .06, modo: 'conta', vol: 1 }, { ini: T(33) - .06, modo: 'tensa', vol: 0.8 }, { ini: T(34) - .06, modo: 'circo', vol: 0.8 }, { ini: T(38) - .06, modo: 'leve', vol: 1 }, { ini: T(39) - .06, modo: 'tensa', vol: 1 }, { ini: T(42) - .06, modo: 'conta', vol: 1 }, { ini: T(51) - .06, modo: 'nada', vol: 1 }, { ini: T(53) - .06, modo: 'calma', vol: 0.6 }, { ini: T(55) - .06, modo: 'nada', vol: 1 }, { ini: T(59) - .06, modo: 'caixinha', vol: 0.8 }, { ini: T(64) - .06, modo: 'caixinha', vol: 1 }, { ini: T(65) - .06, modo: 'tensa', vol: 0.7 }, { ini: T(67) - .06, modo: 'nada', vol: 1 }, { ini: T(68) - .06, modo: 'caixinha', vol: 0.9 }, { ini: T(70) - .06, modo: 'nada', vol: 1 }, { ini: T(71) - .06, modo: 'calma', vol: 0.7 }, { ini: T(74) - .06, modo: 'calma', vol: 0.9 }, { ini: T(76) - .06, modo: 'caixinha', vol: 0.9 }, { ini: T(79) - .06, modo: 'nada', vol: 1 }, { ini: T(81) - .06, modo: 'leve', vol: 1 }, { ini: T(84) - .06, modo: 'nada', vol: 1 }, { ini: T(86) - .06, modo: 'calma', vol: 0.9 }, { ini: T(88) - .06, modo: 'vitoria', vol: 0.9 }, { ini: T(89) - .06, modo: 'nada', vol: 1 }, { ini: T(90) - .06, modo: 'caixinha', vol: 1 }, { ini: T(93) - .06, modo: 'vitoria', vol: 0.9 }, { ini: T(95) - .06, modo: 'circo', vol: 0.8 }, { ini: T(99) - .06, modo: 'circo', vol: 0.8 }];
/** Acabamento de luz: brilho macio nas partes claras e poeirinha no ar. Zera nas pontas para o laço fechar. */
let mini;
export function sobre(c, t) {
  const W = 1080, H = 1920, fim = Tf(99) + .02, k = Math.max(0, Math.min(1, t * 2, (fim - .25 - t) * 2));
  if (!mini) { mini = new OffscreenCanvas(135, 240); mini.x = mini.getContext('2d'); }
  mini.x.filter = 'blur(3px) brightness(.85) contrast(1.25)'; mini.x.drawImage(c.canvas, 0, 0, 135, 240);
  c.globalCompositeOperation = 'soft-light'; c.globalAlpha = .2; c.imageSmoothingQuality = 'high'; c.drawImage(mini, 0, 0, W, H);
  c.globalCompositeOperation = 'screen'; c.fillStyle = '#fff6d8';
  for (let i = 0; i < 16; i++) { const v = 14 + (i * 7) % 22, y = H - ((t * v + i * 211) % (H + 60)), x = (i * 397) % W + Math.sin(t * .6 + i * 2) * 40; c.globalAlpha = k * (.12 + .12 * Math.sin(t * 1.3 + i)); c.beginPath(); c.arc(x, y, 4 + i % 4 * 1.6, 0, 7); c.fill(); }
}
