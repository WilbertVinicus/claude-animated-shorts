// "O contador", vídeo completo. Curta avulso, não é série. Voz gravada; tempos de cada palavra em tempos.json.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js';
import * as a2 from './ato2.js';
import * as a3 from './ato3.js';
const atos = [a1, a2, a3];
export const cenas = () => atos.flatMap(a => a.cenas());
export const eventos = () => atos.flatMap(a => a.eventos());
export const borrao = () => [[T(3), T(3) + .5], [T(33), T(34) - .1], [T(36, 'caiu'), T(36, 'Cida')], [T(52), T(52) + .8], [T(75, 'bola'), T(75, 'janela') + .1]];
export const trilha = () => [{ ini: 0, modo: 'leve' }, { ini: T(4) - .1, modo: 'nada' }, { ini: T(5) - .1, modo: 'calma' }, { ini: T(6) - .05, modo: 'tensa' }, { ini: T(7), modo: 'calma' }, { ini: T(9) - .1, modo: 'leve' }, { ini: T(12) - .05, modo: 'vitoria', vol: .9 }, { ini: T(13) - .1, modo: 'leve' }, { ini: T(14, 'faltava') - .05, modo: 'tensa' }, { ini: T(26) - .1, modo: 'leve' }, { ini: T(28) - .1, modo: 'nada' }, { ini: T(29) - .05, modo: 'leve' }, { ini: T(31) - .05, modo: 'circo', vol: .9 }, { ini: T(38) - .1, modo: 'conta' }, { ini: T(43) - .03, modo: 'nada' }, { ini: T(45), modo: 'leve' }, { ini: T(48) - .15, modo: 'nada' }, { ini: T(49) - .1, modo: 'calma', vol: 1.1 }, { ini: T(56) - .1, modo: 'tensa' }, { ini: T(57) + .3, modo: 'calma', vol: 1.15 }, { ini: T(64) - .1, modo: 'calma', vol: .8 }, { ini: T(65) - .1, modo: 'leve' }, { ini: T(66) - .1, modo: 'conta' }, { ini: T(67) - .1, modo: 'vitoria' }, { ini: T(68, 'zero') - .02, modo: 'nada' }, { ini: T(69, 'aumentou') + .3, modo: 'vitoria', vol: 1.2 }, { ini: T(73) - .05, modo: 'circo' }, { ini: T(78) - .05, modo: 'calma' }, { ini: T(80) - .05, modo: 'leve' }];
