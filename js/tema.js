// home-ui · tema scuro / chiaro / automatico, senza React.
// La stessa logica è usata dal hook React (react/tema.ts).

/** @typedef {'scuro' | 'chiaro' | 'auto'} Tema */

export const CHIAVE_TEMA = 'home-ui-tema';
/** Chiavi usate dalle app prima di home-ui: lette solo se manca quella nuova. */
export const CHIAVI_VECCHIE = ['home-control-tema', 'casa-tema'];

/** @type {Record<Tema, string>} */
export const ETICHETTE_TEMA = { scuro: 'Scuro', chiaro: 'Chiaro', auto: 'Automatico' };
/** @type {Record<Tema, Tema>} */
const PROSSIMO = { scuro: 'chiaro', chiaro: 'auto', auto: 'scuro' };

/**
 * @param {unknown} v
 * @returns {v is Tema}
 */
export const eTema = (v) => v === 'scuro' || v === 'chiaro' || v === 'auto';

/** @param {Tema} t @returns {Tema} */
export const temaSuccessivo = (t) => PROSSIMO[t];

/** Archivio del browser, se disponibile (in alcuni browser anche solo leggerlo lancia un errore). */
function archivioPredefinito() {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
}

/**
 * Tema scelto dall'utente; scuro se non ha mai scelto o se l'archivio non è disponibile.
 * @param {Pick<Storage, 'getItem'> | null} [archivio]
 * @returns {Tema}
 */
export function temaSalvato(archivio = archivioPredefinito()) {
  if (!archivio) return 'scuro';
  try {
    for (const chiave of [CHIAVE_TEMA, ...CHIAVI_VECCHIE]) {
      const v = archivio.getItem(chiave);
      if (eTema(v)) return v;
    }
  } catch {
    // archiviazione bloccata: si usa il predefinito
  }
  return 'scuro';
}

/**
 * Ricorda la scelta; se l'archivio non c'è o è bloccato, il tema vale solo per questa visita.
 * @param {Tema} t
 * @param {Pick<Storage, 'setItem'> | null} [archivio]
 */
export function salvaTema(t, archivio = archivioPredefinito()) {
  try {
    archivio?.setItem(CHIAVE_TEMA, t);
  } catch {
    // archiviazione non disponibile
  }
}

/**
 * Valore di data-theme per un tema: automatico lo toglie e decide prefers-color-scheme nel CSS.
 * @param {Tema} t
 * @returns {'dark' | 'light' | null}
 */
export const dataTheme = (t) => (t === 'auto' ? null : t === 'chiaro' ? 'light' : 'dark');

/**
 * Applica il tema a <html> (o all'elemento indicato).
 * @param {Tema} t
 * @param {{ dataset: DOMStringMap }} [radice]
 */
export function applicaTema(t, radice = document.documentElement) {
  const v = dataTheme(t);
  if (v) radice.dataset.theme = v;
  else delete radice.dataset.theme;
}

/**
 * Testi del pulsante: nome del tema attuale e descrizione per lo screen reader.
 * @param {Tema} t
 */
export function testiPulsante(t) {
  const attuale = ETICHETTE_TEMA[t];
  const prossimo = ETICHETTE_TEMA[temaSuccessivo(t)];
  return { testo: attuale, ariaLabel: `Tema: ${attuale}. Passa a ${prossimo}`, title: `Tema: ${attuale}` };
}

/**
 * Collega un pulsante del tema in una pagina senza React.
 * Il pulsante contiene le tre icone con data-tema-icona="scuro|chiaro|auto" e, facoltativo,
 * un elemento .testo-tema per il nome: il CSS mostra solo l'icona del tema attuale.
 * Restituisce la funzione che scollega il pulsante.
 * @param {HTMLElement} pulsante
 * @returns {() => void}
 */
export function collegaPulsanteTema(pulsante) {
  let tema = temaSalvato();
  const mostra = () => {
    const t = testiPulsante(tema);
    pulsante.dataset.tema = tema;
    pulsante.setAttribute('aria-label', t.ariaLabel);
    pulsante.title = t.title;
    const testo = pulsante.querySelector('.testo-tema');
    if (testo) testo.textContent = t.testo;
  };
  const cambia = () => {
    tema = temaSuccessivo(tema);
    applicaTema(tema);
    salvaTema(tema);
    mostra();
  };
  applicaTema(tema);
  mostra();
  pulsante.addEventListener('click', cambia);
  return () => pulsante.removeEventListener('click', cambia);
}
