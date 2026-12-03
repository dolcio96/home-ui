// Generato da `npm run tipi` dai commenti JSDoc di js/*.js: non modificare a mano.
/**
 * Durata leggibile: "45 s", "12 min", "3 h 05 min", "2 g 4 h".
 * @param {number} ms
 */
export function formatoDurata(ms: number): string;
/**
 * "adesso", "3 min fa", "2 h 10 min fa".
 * @param {number} ts
 * @param {number} [ora]
 */
export function formatoFa(ts: number, ora?: number): string;
/**
 * Numero compatto per quadranti e indicatori: una cifra decimale sotto 10, intero altrimenti, "—" se manca.
 * @param {number | null} valore
 */
export function formatoValore(valore: number | null): string;
export function formatoDataOra(ts: number): string;
export function formatoOra(ts: number): string;
export function formatoGiornoOra(ts: number): string;
export function formatoGiorno(ts: number): string;
