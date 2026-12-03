# Tasks

## 1. Tipi

- [x] 1.1 `tsconfig.tipi.json` e `scripts/tipi.ts` (genera e `--verifica`); `npm run tipi` crea `js/tema.d.ts`, `js/formato.d.ts`, `js/grafici.d.ts`; verificare che `npm run typecheck` passi e fallisca se si altera un `.d.ts`
- [x] 1.2 `exports` con `types` per `./tema`, `./formato`, `./grafici`; verificare con `npm pack --dry-run` che i `.d.ts` siano inclusi

## 2. Documentazione e versione

- [x] 2.1 README (sezione TypeScript) e CHANGELOG v0.1.1; `npm run lint`, `npm run typecheck`, `npm test` verdi; merge su main e tag v0.1.1
- [x] 2.2 Verificare in home-control (strict, senza allowJs) che `tsc --noEmit` passi importando `home-ui/react`, `home-ui/formato` e `home-ui/grafici` dalla v0.1.1, e che un tipo sbagliato venga segnalato
