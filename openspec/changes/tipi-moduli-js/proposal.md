# Proposal

## Why

Importando home-ui v0.1.0 in home-control, `tsc` si ferma con TS7016: i moduli senza React (`js/tema.js`, `js/formato.js`, `js/grafici.js`) non hanno file di tipi, e i componenti React di home-ui li importano. Un'app TypeScript senza `allowJs` non può quindi usare né i componenti né gli aiuti di home-ui. `maxNodeModuleJsDepth` nell'app non basta: TypeScript non carica i `.js` importati dai file `.ts` dentro `node_modules`.

## What Changes

- Accanto a `js/tema.js`, `js/formato.js` e `js/grafici.js` si pubblicano i file di tipi `.d.ts`, generati dai commenti JSDoc con `npm run tipi` e mai scritti a mano.
- `npm run typecheck` verifica anche che i tipi pubblicati corrispondano ai sorgenti e controlla i `.js` con i loro JSDoc.
- Gli `exports` di `./tema`, `./formato` e `./grafici` indicano i tipi.
- Versione v0.1.1 (aggiunta che non rompe nulla). Le app che copiano solo `css/` e `js/` (pagina d'ingresso) escludono i `.d.ts`, che al browser non servono.

## Capabilities

### New Capabilities

(nessuna)

### Modified Capabilities

- `distribuzione`: il pacchetto per le app Node deve essere usabile da un'app TypeScript rigorosa senza impostazioni speciali.

## Impact

- File nuovi: `js/*.d.ts`, `tsconfig.tipi.json`, `scripts/tipi.ts`. Modificati: `package.json`, `README.md`, `CHANGELOG.md`.
- Nessun cambiamento a CSS, comportamento o componenti.
