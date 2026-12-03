// Generato da `npm run tipi` dai commenti JSDoc di js/*.js: non modificare a mano.
/**
 * Tema scelto dall'utente; scuro se non ha mai scelto o se l'archivio non è disponibile.
 * @param {Pick<Storage, 'getItem'> | null} [archivio]
 * @returns {Tema}
 */
export function temaSalvato(archivio?: Pick<Storage, "getItem"> | null): Tema;
/**
 * Ricorda la scelta; se l'archivio non c'è o è bloccato, il tema vale solo per questa visita.
 * @param {Tema} t
 * @param {Pick<Storage, 'setItem'> | null} [archivio]
 */
export function salvaTema(t: Tema, archivio?: Pick<Storage, "setItem"> | null): void;
/**
 * Applica il tema a <html> (o all'elemento indicato).
 * @param {Tema} t
 * @param {{ dataset: DOMStringMap }} [radice]
 */
export function applicaTema(t: Tema, radice?: {
    dataset: DOMStringMap;
}): void;
/**
 * Testi del pulsante: nome del tema attuale e descrizione per lo screen reader.
 * @param {Tema} t
 */
export function testiPulsante(t: Tema): {
    testo: string;
    ariaLabel: string;
    title: string;
};
/**
 * Collega un pulsante del tema in una pagina senza React.
 * Il pulsante contiene le tre icone con data-tema-icona="scuro|chiaro|auto" e, facoltativo,
 * un elemento .testo-tema per il nome: il CSS mostra solo l'icona del tema attuale.
 * Restituisce la funzione che scollega il pulsante.
 * @param {HTMLElement} pulsante
 * @returns {() => void}
 */
export function collegaPulsanteTema(pulsante: HTMLElement): () => void;
/** @typedef {'scuro' | 'chiaro' | 'auto'} Tema */
export const CHIAVE_TEMA: "home-ui-tema";
/** Chiavi usate dalle app prima di home-ui: lette solo se manca quella nuova. */
export const CHIAVI_VECCHIE: string[];
/** @type {Record<Tema, string>} */
export const ETICHETTE_TEMA: Record<Tema, string>;
export function eTema(v: unknown): v is Tema;
export function temaSuccessivo(t: Tema): Tema;
export function dataTheme(t: Tema): "dark" | "light" | null;
export type Tema = "scuro" | "chiaro" | "auto";
