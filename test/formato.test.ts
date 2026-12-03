import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatoDurata, formatoFa, formatoGiorno, formatoGiornoOra, formatoOra, formatoValore } from '../js/formato.js';

// Le date si costruiscono nell'ora locale, così il test vale in qualunque fuso orario.
const TS = new Date(2026, 11, 2, 21, 5).getTime();

test('ore e giorni in italiano', () => {
  assert.equal(formatoOra(TS), '21:05');
  assert.equal(formatoGiorno(TS), '02 dic');
  assert.match(formatoGiornoOra(TS), /^02 dic,? 21:05$/);
  assert.equal(formatoGiorno(new Date(2026, 10, 30).getTime()), '30 nov');
});

test('durate', () => {
  assert.equal(formatoDurata(-5), '0 s');
  assert.equal(formatoDurata(45_000), '45 s');
  assert.equal(formatoDurata(12 * 60_000), '12 min');
  assert.equal(formatoDurata((3 * 60 + 5) * 60_000), '3 h 05 min');
  assert.equal(formatoDurata((2 * 24 + 4) * 3_600_000), '2 g 4 h');
});

test('tempo trascorso', () => {
  assert.equal(formatoFa(TS - 30_000, TS), 'adesso');
  assert.equal(formatoFa(TS - 3 * 60_000, TS), '3 min fa');
});

test('valore compatto: una cifra decimale sotto 10', () => {
  assert.equal(formatoValore(null), '—');
  assert.equal(formatoValore(Number.NaN), '—');
  assert.equal(formatoValore(4.26), '4,3');
  assert.equal(formatoValore(9.96), '10,0');
  assert.equal(formatoValore(18.4), '18');
  assert.equal(formatoValore(1234), '1234'); // in italiano il punto delle migliaia parte da 5 cifre
  assert.equal(formatoValore(12345), '12.345');
});
