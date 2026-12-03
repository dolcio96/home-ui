import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import { applicaTema, CHIAVE_TEMA, CHIAVI_VECCHIE, salvaTema, temaSalvato, temaSuccessivo, testiPulsante } from '../js/tema.js';

/** Archivio finto in memoria. */
function archivio(valori: Record<string, string> = {}) {
  const m = new Map(Object.entries(valori));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), m };
}

/** Archivio che lancia errori, come Safari in navigazione privata con le impostazioni più rigide. */
const bloccato = {
  getItem: () => {
    throw new Error('bloccato');
  },
  setItem: () => {
    throw new Error('bloccato');
  },
};

test('predefinito scuro', () => {
  assert.equal(temaSalvato(archivio()), 'scuro');
  assert.equal(temaSalvato(null), 'scuro');
});

test('sequenza scuro → chiaro → automatico → scuro', () => {
  assert.equal(temaSuccessivo('scuro'), 'chiaro');
  assert.equal(temaSuccessivo('chiaro'), 'auto');
  assert.equal(temaSuccessivo('auto'), 'scuro');
});

test('la scelta salvata viene riletta', () => {
  const a = archivio();
  salvaTema('chiaro', a);
  assert.equal(a.m.get(CHIAVE_TEMA), 'chiaro');
  assert.equal(temaSalvato(a), 'chiaro');
});

test('chiavi delle app prima di home-ui lette se manca la nuova', () => {
  assert.equal(temaSalvato(archivio({ 'home-control-tema': 'auto' })), 'auto');
  assert.equal(temaSalvato(archivio({ 'casa-tema': 'chiaro' })), 'chiaro');
  assert.equal(temaSalvato(archivio({ [CHIAVE_TEMA]: 'scuro', 'casa-tema': 'chiaro' })), 'scuro');
});

test('valori sconosciuti ignorati', () => {
  assert.equal(temaSalvato(archivio({ [CHIAVE_TEMA]: 'viola' })), 'scuro');
});

test('archivio bloccato: nessuna eccezione verso fuori', () => {
  assert.equal(temaSalvato(bloccato), 'scuro');
  assert.doesNotThrow(() => salvaTema('chiaro', bloccato));
});

test('automatico toglie data-theme, gli altri lo impostano', () => {
  const radice = { dataset: {} as DOMStringMap };
  applicaTema('chiaro', radice);
  assert.equal(radice.dataset.theme, 'light');
  applicaTema('scuro', radice);
  assert.equal(radice.dataset.theme, 'dark');
  applicaTema('auto', radice);
  assert.equal('theme' in radice.dataset, false);
});

test('il pulsante annuncia il tema attuale e il successivo', () => {
  assert.deepEqual(testiPulsante('scuro'), { testo: 'Scuro', ariaLabel: 'Tema: Scuro. Passa a Chiaro', title: 'Tema: Scuro' });
  assert.equal(testiPulsante('auto').ariaLabel, 'Tema: Automatico. Passa a Scuro');
});

/** Esegue tema-iniziale.js in un contesto finto e restituisce il data-theme impostato. */
function eseguiIniziale(valori: Record<string, string> | 'bloccato') {
  const dataset: DOMStringMap = {};
  const localStorage =
    valori === 'bloccato'
      ? {
          getItem: () => {
            throw new Error('bloccato');
          },
        }
      : archivio(valori);
  runInNewContext(codiceIniziale, { localStorage, document: { documentElement: { dataset } } });
  return dataset.theme;
}
const codiceIniziale = readFileSync(new URL('../js/tema-iniziale.js', import.meta.url), 'utf8');

test('tema-iniziale.js: stesse chiavi e stesso risultato di tema.js', () => {
  assert.equal(eseguiIniziale({}), 'dark');
  assert.equal(eseguiIniziale({ [CHIAVE_TEMA]: 'chiaro' }), 'light');
  assert.equal(eseguiIniziale({ [CHIAVE_TEMA]: 'auto' }), undefined);
  for (const vecchia of CHIAVI_VECCHIE) assert.equal(eseguiIniziale({ [vecchia]: 'chiaro' }), 'light', vecchia);
  assert.equal(eseguiIniziale('bloccato'), 'dark');
});
