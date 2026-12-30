// "A sombra", vídeo completo. Curta avulso, não é série. Voz gravada; tempos de cada palavra em tempos.json.
import { T, Tf } from '../motor.js';
import * as a1 from './ato1.js';
import * as a2 from './ato2.js';
import * as a3 from './ato3.js';
const atos = [a1, a2, a3];
export const cenas = () => atos.flatMap(a => a.cenas());
export const eventos = () => atos.flatMap(a => a.eventos());
export const sobre = (c, t) => a2.contagem(c, t);
export const borrao = () => [[.1, .8], [T(77, 'escorregou') - .25, T(77, 'escorregou') + .3], [T(11, 'solta') + .3, T(11, 'vezes') + .5], [T(24), T(24) + .3], [T(44), T(44) + .3]];
export const trilha = () => [
  { ini: 0, modo: 'leve' }, { ini: T(10) + .35, modo: 'circo' }, { ini: T(18, 'sumiu') - .1, modo: 'tensa' }, { ini: T(24) - .1, modo: 'conta' },
  { ini: T(38) - .1, modo: 'nada' }, { ini: T(40) - .1, modo: 'conta', vol: 1.15 }, { ini: T(57) + .3, modo: 'nada' }, { ini: T(62) - .1, modo: 'calma', vol: 1.1 },
  { ini: T(66, 'ninguém') - .1, modo: 'nada' }, { ini: T(67) - .1, modo: 'calma' }, { ini: T(69, 'nossa') - .5, modo: 'vitoria', vol: 1.2 }, { ini: T(70) - .1, modo: 'calma' }, { ini: T(75) - .1, modo: 'leve' },
];
