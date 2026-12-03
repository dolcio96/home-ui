# Design

## Context

Vedi proposal.md. I tre moduli non si importano tra loro; `js/tema-iniziale.js` è uno script classico che nessuno importa e resta senza tipi.

## Decisions

**Tipi generati e versionati accanto ai `.js`.** `tsconfig.tipi.json` (allowJs, checkJs, declaration, emitDeclarationOnly) elenca i tre file; `scripts/tipi.ts` lancia `tsc` in una cartella temporanea e copia i `.d.ts` in `js/` con una riga iniziale "generato: non modificare". Con `--verifica` confronta invece di copiare ed esce con errore se differiscono. Accanto e non in una cartella `tipi/`: i componenti React importano `../js/tema.js` con percorso relativo, e TypeScript cerca il `.d.ts` solo accanto al file. Alternative scartate: riscrivere `js/` in TypeScript (la pagina d'ingresso li usa senza build); `allowJs` + `maxNodeModuleJsDepth` nelle app (non funziona per i `.js` importati da file `.ts` del pacchetto, provato in home-control).

**Controllo dei `.js`.** Con i `.d.ts` presenti, il `tsconfig.json` principale non include più i `.js` corrispondenti (TypeScript preferisce il `.d.ts`): il controllo JSDoc dei `.js` passa a `tsconfig.tipi.json`, eseguito da `npm run typecheck`.

## Risks / Trade-offs

- [Tipi dimenticati dopo una modifica] → `npm run typecheck` (obbligatorio prima di consegnare) fallisce.
- [Copia della pagina d'ingresso] → il comando di aggiornamento in server-casa esclude `js/*.d.ts`; aggiornato insieme a questa versione.
