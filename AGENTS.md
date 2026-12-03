# home-ui: regole del progetto

Interfaccia comune delle applicazioni del server di casa: colori, temi, guscio, componenti. Nasce dallo stile di home-control e la usano home-control, buste-paga e la pagina d'ingresso di server-casa.

## Forma

- **CSS puro come base** (`css/`): token dei colori e dei due temi, stile di base, guscio dell'app, componenti come classi. Funziona in qualunque pagina HTML, anche senza Node né React.
- **Strato React opzionale** (`react/`): componenti e icone per le app React. Usa solo le classi del CSS, niente stili propri.
- **Tema senza React** (`js/`): lo script che applica e ricorda il tema scuro / chiaro / automatico in una pagina qualsiasi.

## Flusso di lavoro

- Ogni modifica significativa parte da una change OpenSpec (`openspec/changes/<nome>`): proposta, design, specifiche e task **prima** di implementare.
- Un branch per argomento (`feat/<argomento>`, `fix/<argomento>`), unito direttamente su `main` quando la change è completa; poi `openspec archive <nome>`.
- Spuntare i task in `tasks.md` solo quando il comportamento è implementato e verificato.
- Le app importano una **versione con tag** (`v0.1.0`, ...), mai `main`: un cambio di stile non deve cambiare un'app senza che lei lo chieda.

## Convenzioni tecniche

- TypeScript eseguito dal Node nativo: solo sintassi "cancellabile" (niente `enum`, `namespace`, parameter properties) e import con estensione `.ts`.
- Test con `node --test` (`npm test`), file `*.test.ts` accanto al codice.
- Nessun colore scritto a mano fuori da `css/token.css`: tutto passa dalle variabili.
- Lo stato non si indica mai solo con il colore (icona o testo accanto); il contrasto dei colori di stato rispetta WCAG AA ed è verificato dai test.
- Ciò che serve a una sola app resta nell'app; qui entra solo ciò che usano (o useranno) almeno due app.
- Testi, commenti e documentazione in italiano.
- Prima di consegnare: `npm run lint`, `npm run typecheck`, `npm test`.
