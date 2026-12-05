// Generato da `npm run tipi` dai commenti JSDoc di js/*.js: non modificare a mano.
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
export function coloriDaVariabili(leggi: (nome: string) => string): ColoriGrafici;
/**
 * Colori correnti dei grafici, letti dal CSS dell'elemento (predefinito: <html>).
 * Passare l'elemento del grafico se sta in un'area con un accento proprio.
 * @param {Element} [elemento]
 * @returns {ColoriGrafici}
 */
export function coloriGrafici(elemento?: Element): ColoriGrafici;
/**
 * Chiama `callback` una volta a ogni cambio di tema: scelta dell'utente (data-theme su <html>)
 * oppure cambio del sistema quando il tema è automatico. Restituisce la funzione per smettere.
 * @param {() => void} callback
 * @returns {() => void}
 */
export function quandoCambiaTema(callback: () => void): () => void;
export type ColoriGrafici = {
    /**
     * sei colori in ordine fisso (mai ciclati)
     */
    serie: string[];
    /**
     * giallo per categoria (luce, sole): fuori sequenza, non come serie qualsiasi
     */
    giallo: string;
    /**
     * colore di un grafico a una sola serie
     */
    accento: string;
    griglia: string;
    asse: string;
    /**
     * testo di assi e legende
     */
    testo: string;
    /**
     * sfondo del grafico (stacco tra barre, anello dei punti)
     */
    superficie: string;
    tooltip: {
        sfondo: string;
        bordo: string;
        testo: string;
    };
    /**
     * solo per eventi di stato
     */
    stato: {
        success: string;
        warning: string;
        danger: string;
    };
};
