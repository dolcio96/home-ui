// home-ui · date, ore, durate e numeri in italiano, nel fuso orario del browser.
// Usato dai grafici; utile anche alle pagine senza React.

const dataOra = new Intl.DateTimeFormat('it-IT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const soloOra = new Intl.DateTimeFormat('it-IT', { hour: '2-digit', minute: '2-digit' });
const giornoOra = new Intl.DateTimeFormat('it-IT', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
const giorno = new Intl.DateTimeFormat('it-IT', { day: '2-digit', month: 'short' });

/** "02/12/2026, 21:00" @param {number} ts */
export const formatoDataOra = (ts) => dataOra.format(ts);
/** "21:00" @param {number} ts */
export const formatoOra = (ts) => soloOra.format(ts);
/** "02 dic, 21:00" @param {number} ts */
export const formatoGiornoOra = (ts) => giornoOra.format(ts);
/** "02 dic" @param {number} ts */
export const formatoGiorno = (ts) => giorno.format(ts);

/**
 * Durata leggibile: "45 s", "12 min", "3 h 05 min", "2 g 4 h".
 * @param {number} ms
 */
export function formatoDurata(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} h ${String(m % 60).padStart(2, '0')} min`;
  return `${Math.floor(h / 24)} g ${h % 24} h`;
}

/**
 * "adesso", "3 min fa", "2 h 10 min fa".
 * @param {number} ts
 * @param {number} [ora]
 */
export function formatoFa(ts, ora = Date.now()) {
  const d = ora - ts;
  return d < 60_000 ? 'adesso' : `${formatoDurata(d)} fa`;
}

/**
 * Numero compatto per quadranti e indicatori: una cifra decimale sotto 10, intero altrimenti, "—" se manca.
 * @param {number | null} valore
 */
export function formatoValore(valore) {
  if (valore === null || !Number.isFinite(valore)) return '—';
  return Math.abs(valore) < 10
    ? valore.toLocaleString('it-IT', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
    : Math.round(valore).toLocaleString('it-IT');
}
