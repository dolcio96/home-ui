import { test } from 'node:test';
import assert from 'node:assert/strict';
import { coloriDaVariabili } from '../js/grafici.js';
import { blocchiTemi, dichiarazioniCss, leggiToken } from './contrasto.ts';

/** Lettore finto con i valori veri del tema chiaro, con spazi come li restituisce getComputedStyle. */
const chiaro = dichiarazioniCss(blocchiTemi(leggiToken()).chiaro);
const leggi = (nome: string) => (chiaro[nome] ? ` ${chiaro[nome]}` : '');

test('grafici: sei serie in ordine, valori senza spazi', () => {
  const c = coloriDaVariabili(leggi);
  assert.equal(c.serie.length, 6);
  assert.deepEqual(
    c.serie,
    [1, 2, 3, 4, 5, 6].map((n) => chiaro[`--serie-${n}`]),
  );
  for (const v of [...c.serie, c.griglia, c.asse, c.testo, c.tooltip.sfondo]) assert.equal(v, v.trim());
});

test('grafici: elementi del grafico dai token', () => {
  const c = coloriDaVariabili(leggi);
  assert.equal(c.griglia, chiaro['--griglia']);
  assert.equal(c.asse, chiaro['--asse']);
  assert.equal(c.testo, chiaro['--muto']);
  assert.equal(c.tooltip.testo, chiaro['--testo']);
  assert.equal(c.stato.danger, chiaro['--danger']);
  assert.equal(c.giallo, chiaro['--serie-giallo']);
});

test('grafici: errore chiaro se il CSS non è collegato', () => {
  assert.throws(() => coloriDaVariabili(() => ''), /--serie-1 non definita/);
});
