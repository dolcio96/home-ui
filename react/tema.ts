import { useEffect, useState } from 'react';
import { applicaTema, ETICHETTE_TEMA, salvaTema, temaSalvato, temaSuccessivo, testiPulsante } from '../js/tema.js';

/** Scelta del tema: scuro (predefinito), chiaro, oppure automatico (segue il sistema). */
export type Tema = 'scuro' | 'chiaro' | 'auto';

export { ETICHETTE_TEMA, temaSuccessivo, testiPulsante };

/**
 * Tema scelto e funzione per passare al successivo (scuro → chiaro → automatico → scuro).
 * Stessa logica e stessa memoria di js/tema.js. In automatico il passaggio chiaro/scuro
 * quando cambia il sistema lo fa il CSS (prefers-color-scheme), senza ricaricare.
 */
export function useTema(): [Tema, () => void] {
  const [tema, setTema] = useState<Tema>(() => temaSalvato());
  useEffect(() => {
    applicaTema(tema);
    salvaTema(tema);
  }, [tema]);
  return [tema, () => setTema((t) => temaSuccessivo(t))];
}
