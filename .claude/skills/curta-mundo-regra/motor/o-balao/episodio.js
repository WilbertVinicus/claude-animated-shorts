// "O balão". Curta avulso, não é série. Por enquanto: ato 1 (frases 0 a 14) com voz-guia.
import { T } from '../motor.js';
import * as a1 from './ato1.js';
const atos = [a1];
export const cenas = () => atos.flatMap(a => a.cenas());
export const eventos = () => atos.flatMap(a => a.eventos());
export const borrao = () => [[T(7, 'estoura') - .02, T(7, 'estoura') + .5], [T(12) + .02, T(12) + .24], [T(12) + .55, T(12) + .8], [T(11), T(11) + .5]];
export const trilha = () => [{ ini: 0, modo: 'leve' }, { ini: T(9) - .1, modo: 'calma', vol: 1.1 }];
