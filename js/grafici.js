// home-ui · colori dei grafici per librerie esterne (es. Chart.js) e avviso al cambio di tema.
// Le librerie che disegnano su <canvas> non leggono le variabili CSS: questo modulo le legge per loro.

/**
 * @typedef {object} ColoriGrafici
 * @property {string[]} serie      sei colori in ordine fisso (mai ciclati)
 * @property {string} giallo       giallo per categoria (luce, sole): fuori sequenza, non come serie qualsiasi
 * @property {string} accento      colore di un grafico a una sola serie
 * @property {string} griglia
 * @property {string} asse
 * @property {string} testo        testo di assi e legende
 * @property {string} superficie   sfondo del grafico (stacco tra barre, anello dei punti)
 * @property {{ sfondo: string, bordo: string, testo: string }} tooltip
 * @property {{ success: string, warning: string, danger: string }} stato  solo per eventi di stato
 */

/**
 * Colori dei grafici a partire da una funzione che legge una variabile CSS.
 * Separata dal DOM per poterla provare; lancia un errore chiaro se una variabile manca.
 * @param {(nome: string) => string} leggi
 * @returns {ColoriGrafici}
 */
export function coloriDaVariabili(leggi) {
  /** @param {string} nome */
  const v = (nome) => {
    const valore = (leggi(nome) ?? '').trim();
    if (!valore) throw new Error(`home-ui: variabile ${nome} non definita (il CSS di home-ui è collegato?)`);
    return valore;
  };
  return {
    serie: [1, 2, 3, 4, 5, 6].map((n) => v(`--serie-${n}`)),
    giallo: v('--serie-giallo'),
    accento: v('--accento'),
    griglia: v('--griglia'),
    asse: v('--asse'),
    testo: v('--muto'),
    superficie: v('--superficie'),
    tooltip: { sfondo: v('--superficie-2'), bordo: v('--bordo'), testo: v('--testo') },
    stato: { success: v('--success'), warning: v('--warning'), danger: v('--danger') },
  };
}

/**
 * Colori correnti dei grafici, letti dal CSS dell'elemento (predefinito: <html>).
 * Passare l'elemento del grafico se sta in un'area con un accento proprio.
 * @param {Element} [elemento]
 * @returns {ColoriGrafici}
 */
export function coloriGrafici(elemento = document.documentElement) {
  const stile = getComputedStyle(elemento);
  return coloriDaVariabili((nome) => stile.getPropertyValue(nome));
}

/**
 * Chiama `callback` una volta a ogni cambio di tema: scelta dell'utente (data-theme su <html>)
 * oppure cambio del sistema quando il tema è automatico. Restituisce la funzione per smettere.
 * @param {() => void} callback
 * @returns {() => void}
 */
export function quandoCambiaTema(callback) {
  const radice = document.documentElement;
  let ultimo = radice.dataset.theme;
  const osservatore = new MutationObserver(() => {
    if (radice.dataset.theme === ultimo) return;
    ultimo = radice.dataset.theme;
    callback();
  });
  osservatore.observe(radice, { attributes: true, attributeFilter: ['data-theme'] });
  const sistema = matchMedia('(prefers-color-scheme: dark)');
  // Il sistema conta solo in automatico (nessun data-theme): con un tema scelto i colori non cambiano.
  const daSistema = () => {
    if (!radice.dataset.theme) callback();
  };
  sistema.addEventListener('change', daSistema);
  return () => {
    osservatore.disconnect();
    sistema.removeEventListener('change', daSistema);
  };
}
