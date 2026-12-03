import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join, resolve, sep } from 'node:path';
import { percorsoSicuro } from '../scripts/anteprima.ts';

const radice = resolve('/repo');

test('anteprima: i file del repository si servono', () => {
  assert.equal(percorsoSicuro(radice, '/demo/index.html'), join(radice, 'demo', 'index.html'));
  assert.equal(percorsoSicuro(radice, '/css/home-ui.css'), join(radice, 'css', 'home-ui.css'));
});

test('anteprima: mai fuori dal repository', () => {
  for (const p of ['/../segreto', '/demo/../../segreto', '/%2e%2e/segreto', '/demo/%2e%2e%2f%2e%2e%2fsegreto', '/..%5c..%5csegreto']) {
    const r = percorsoSicuro(radice, p);
    assert.ok(r === null || r.startsWith(radice + sep), `${p} → ${r}`);
  }
});

test('anteprima: niente file nascosti, dipendenze o caratteri nulli', () => {
  for (const p of ['/.git/config', '/node_modules/react/index.js', '/demo/%00']) assert.equal(percorsoSicuro(radice, p), null, p);
});
