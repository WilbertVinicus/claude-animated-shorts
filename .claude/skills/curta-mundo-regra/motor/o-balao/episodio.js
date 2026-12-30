// "O balão", vídeo completo. Curta avulso, não é série. Voz gravada; tempos de cada palavra em tempos.json.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js';
import * as a2 from './ato2.js';
import * as a3 from './ato3.js';
const atos = [a1, a2, a3];
export const cenas = () => atos.flatMap(a => a.cenas());
export const eventos = () => atos.flatMap(a => a.eventos());
export const borrao = () => [[T(7, 'estoura') - .02, T(7, 'estoura') + .5], [T(12) + .02, T(12) + .24], [T(12) + .55, T(12) + .8], [T(11), T(11) + .5], [T(28, 'rasgou') + .05, T(28, 'rasgou') + .5], [T(30), T(32, 'prefeito') + .7], [T(48, 'estourava') + .1, T(48, 'estourava') + .5]];
export const trilha = () => [{ ini: 0, modo: 'leve' }, { ini: T(9) - .1, modo: 'calma', vol: 1.1 }, { ini: T(16) - .1, modo: 'leve' }, { ini: T(18) - .1, modo: 'calma' }, { ini: T(23) - .1, modo: 'leve' }, { ini: T(25), modo: 'tensa' }, { ini: T(34) - .1, modo: 'nada' }, { ini: T(38) - .1, modo: 'tensa' }, { ini: T(42) - .1, modo: 'calma' }, { ini: T(46) - .1, modo: 'tensa' }, { ini: Tf(50) + .1, modo: 'nada' }, { ini: T(54) - .1, modo: 'calma', vol: 1.1 }, { ini: T(62) - .1, modo: 'vitoria', vol: .8 }, { ini: T(65) - .1, modo: 'calma', vol: 1.1 }, { ini: T(71) - .05, modo: 'nada' }, { ini: T(73) - .1, modo: 'tensa' }, { ini: T(79) - .15, modo: 'nada' }, { ini: T(82) - .1, modo: 'calma', vol: 1.1 }, { ini: T(84), modo: 'leve' }];
