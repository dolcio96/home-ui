# Tasks

## 1. Strumenti del repository

- [x] 1.1 Creare il branch `feat/stile-iniziale` e verificare con `git branch --show-current`
- [x] 1.2 Scrivere `package.json` (nome `home-ui`, versione `0.1.0`, `type: module`, `exports`, `files`, `react` come peerDependency facoltativa, script `test`, `lint`, `typecheck`, `anteprima`) e installare le dipendenze di sviluppo (TypeScript, ESLint con typescript-eslint e react-hooks, globals, @types/node, react, @types/react). Verifica: `npm install` termina senza errori
- [x] 1.3 Scrivere `tsconfig.json` ed `eslint.config.js` sul modello di home-control (sintassi cancellabile, import `.ts`, JSX React). Verifica: `npm run typecheck` e `npm run lint` passano sul repository ancora vuoto di codice

## 2. Token dei colori

- [x] 2.1 Creare `css/token.css` con i tre blocchi di home-control (chiaro, scuro da sistema, scuro esplicito) senza i `--stanza-*`, con `--muto` chiaro `#5f6b7e`, `--attesa-*`, `--area-documenti` (chiaro `#a84d0a`, scuro `#fbbf24`), `--font-mono` e i selettori `[data-area=...]` che impostano `--colore-area`. Verifica: file presente, nessun colore esadecimale fuori da questo file (`grep` sugli altri CSS)
- [x] 2.2 Portare `contrasto.ts` in `test/contrasto.ts`, adattato a leggere `css/token.css` e i suoi due blocchi scuri. Verifica: test "valori di riferimento WCAG" verde
- [x] 2.3 Scrivere `test/token.test.ts`:
  - ogni variabile presente in entrambi i temi;
  - i due blocchi scuri identici;
  - contrasto ≥ 4,5:1 per tutte le coppie della spec `token-colori` (stato, testi e `--muto` su pagina e superfici, accento e cinque aree su pagina e superfici, testo sopra accento e aree, `--attesa-text` su `--attesa-bg`).

  Verifica: `npm test` verde. Prova a rovescio: rimettere temporaneamente `--muto` a `#6b778a` e vedere il test fallire con coppia e valore

## 3. Stile di base e guscio

- [x] 3.1 Creare `css/base.css` da home-control: box-sizing, body, titoli, link, `code`, `.mono`, `.numero`, pulsanti, `.primario`, campi, focus visibile, `.nascosto`, movimento ridotto. Verifica: confronto riga per riga con le regole corrispondenti di `stile.css` di home-control, con differenze solo dove serve (es. colori già in token)
- [x] 3.2 Creare `css/guscio.css` da home-control: `.guscio`, `.colonna`, `.barra-aree`, `.marchio`, `.testata`, `.cambia-tema`, `.contenuto` con l'accento dell'area, `.sezione-testa`, `.schede`, il passaggio a barra in basso sotto 760 px, le aree sicure e il `h1` con la stanghetta dell'area. Verifica: nella demo (gruppo 6) la barra è a sinistra su PC e in basso con larghezza < 760 px
- [x] 3.3 Creare `css/home-ui.css` con gli `@import` relativi nell'ordine token → base → guscio → componenti → grafici (`grafici.css` per ora vuoto, si riempie al gruppo 8). Verifica: aprendo la demo, il pannello Rete degli strumenti del browser carica i cinque file senza errori 404

## 4. Componenti CSS

- [x] 4.1 Creare `css/componenti.css` con il catalogo della spec `componenti-interfaccia`:
  - scheda e griglie, valori, contatori;
  - stato, pillola, pillola-stato con pallino che pulsa, status-dot, status-badge, alert, avviso, allarme, fascia di stato;
  - elenco ed elenco comprimibile, etichetta, selettore, finestra di conferma;
  - metriche e barra, indicatori e misura, scheletro, briciole, pulsante-link, collegamento esterno (tooltip e tabella dei dati vanno in `grafici.css`, al gruppo 8);
  - stato "attesa" sui componenti di stato.

  Verifica: nessun colore scritto a mano (`grep -E "#[0-9a-fA-F]{3,6}"` vuoto su `css/componenti.css`)
- [x] 4.2 Documentare nel README l'uso in HTML: collegamento del CSS, markup del guscio e di ogni componente, elenco delle classi globali e degli stili sugli elementi. Verifica: ogni componente del catalogo ha il suo esempio nel README

## 5. Tema senza React

- [x] 5.1 Creare `js/tema.js` (modulo ES):
  - funzioni pure per la scelta salvata, con lettura delle chiavi vecchie `home-control-tema` e `casa-tema`;
  - tema successivo, etichette, applicazione su `<html>`;
  - `collegaPulsanteTema(pulsante)`, che aggiorna `data-tema`, testo e `aria-label` con il tema attuale e il successivo.

  Verifica: `test/tema.test.ts` verde, con questi casi:
  - predefinito scuro;
  - sequenza scuro → chiaro → automatico;
  - chiave vecchia letta;
  - `localStorage` che lancia errori senza eccezioni verso l'esterno;
  - automatico che toglie `data-theme`.
- [x] 5.2 Creare `js/tema-iniziale.js` (script classico autonomo, chiave nuova più le vecchie). Verifica: nella demo, con tema chiaro salvato e una ricarica, nessun istante in tema scuro. Funziona con la CSP `script-src 'self'` impostata dal server di anteprima
- [x] 5.3 Aggiungere a `css/guscio.css` le regole che mostrano nel pulsante solo l'icona del tema attuale (`[data-tema]`). Documentare nel README il markup del pulsante e i due script. Verifica: nella demo il pulsante mostra icona e nome giusti a ogni tocco

## 6. Pagina di prova

- [x] 6.1 Scrivere `scripts/anteprima.ts`: server statico su `127.0.0.1` con `node:http`, header `Content-Security-Policy: script-src 'self'`, solo file dentro il repository. Verifica: `npm run anteprima` apre la demo e un percorso con `..` riceve 404
- [x] 6.2 Scrivere `demo/index.html`:
  - guscio completo con le cinque aree;
  - ogni componente del catalogo con dati inventati;
  - tutti i colori di stato e d'area;
  - due riquadri affiancati forzati su chiaro e scuro;
  - pulsante del tema funzionante.

  Verifica a occhio, nei due temi, a larghezza PC e telefono, e con "Riduci movimento" attivo (animazioni ferme)

## 7. Strato React

- [x] 7.1 Portare in `react/` i componenti `Stato`, `Scheda`, `Caricamento`, `StatusDot`, `StatusBadge`, `Alert`, `ElencoComprimibile` e le icone generali (`react/Icone.tsx`), senza le icone del robot. Verifica: `npm run typecheck` e `npm run lint` verdi; markup confrontato con gli esempi del README
- [x] 7.2 Scrivere `react/tema.ts` (`useTema` sopra le funzioni di `js/tema.js`, con l'ascolto del cambio di sistema in automatico) e `react/PulsanteTema.tsx`. Verifica: typecheck e lint verdi; i test di `js/tema.js` coprono la logica condivisa
- [x] 7.3 Scrivere `react/Guscio.tsx` (barra delle aree, marchio, testata con spazio per contenuti, pulsante del tema, contenuto) e `react/SchedeSezione.tsx`, ricavati da `main.tsx` di home-control, più `react/index.ts` che esporta tutto. Verifica: typecheck e lint verdi; markup uguale a quello del guscio nella demo
- [x] 7.4 Documentare nel README l'uso da un'app React: installazione da una versione con tag, import del CSS, esempio con `Guscio`, nota su `optimizeDeps.exclude` se serve. Verifica: l'esempio passa il typecheck copiato in un file di prova temporaneo

## 8. Grafici

- [x] 8.1 Scegliere con lo skill `dataviz` la palette `--serie-1` … `--serie-6` per i due temi (prima serie = accento predefinito; tonalità lontane da verde, ambra, rosso di stato) e aggiungerla a `css/token.css`. Estendere `test/token.test.ts`:
  - presenza nei due temi;
  - contrasto ≥ 3:1 su pagina e superfici;
  - distanza minima di tonalità dai tre colori pieni di stato.

  Verifica: `npm test` verde
- [x] 8.2 Creare `css/grafici.css` dalle regole di home-control (grafico, griglia, assi, mirino, legenda, campioni, tooltip, tabella dei dati, minigrafico, andamento, quadrante, uptime). Rinominare `linea-latenza`, `punto-latenza`, `banda-interruzione` e `campione-interruzione` in `grafico-linea`, `grafico-punto`, `grafico-banda` e `campione-banda`, con `--colore-banda` predefinito danger. Verifica: nessun colore esadecimale nel file; i nomi vecchi assenti (`grep`)
- [x] 8.3 Creare `js/formato.js` (`formatoOra`, `formatoGiorno`, `formatoGiornoOra`, `formatoDataOra`, `formatoDurata`, più il formato del valore del quadrante). Verifica: `test/formato.test.ts` verde, con i casi di `formato.test.ts` di home-control per queste funzioni
- [x] 8.4 Creare `js/grafici.js`:
  - `coloriGrafici()`, con la lettura separata in una funzione pura;
  - `quandoCambiaTema(callback)`, con MutationObserver su `data-theme` e matchMedia, una chiamata per cambio e una funzione per smettere.

  Verifica: `test/grafici.test.ts` verde (lettura con un lettore finto: 6 serie, valori senza spazi, errore chiaro se manca una variabile) e, nella demo, un cambio di tema che fa partire la callback una sola volta
- [x] 8.5 Portare in `react/grafici/` `GraficoTemporale` (classi rinominate, formato da `js/formato.js`), `Andamento`, `Quadrante` generalizzato (`valore`, `massimo`, `unita`, `etichetta`, `tacche`) e `BarreUptime` presentazionale (`righe`, `passoMs`, tipi definiti in home-ui), ed esportarli da `react/index.ts`. Verifica: `npm run typecheck` e `npm run lint` verdi; nessun import di API o dati di home-control (`grep`)
- [x] 8.6 Aggiungere alla demo la sezione Grafici:
  - un grafico SVG statico a linee, con banda, buco senza dati, legenda e tabella;
  - le barre di uptime, il quadrante e l'andamento in HTML e SVG statico;
  - un grafico a barre impilate e uno a linee con le 6 serie, disegnati da `js/grafici.js` su SVG senza librerie, che si ridisegnano al cambio di tema.

  Verifica a occhio nei due temi: palette distinta, nulla che sembri uno stato
- [x] 8.7 Documentare nel README i grafici: token, classi SVG, esempio completo con Chart.js (lettura dei colori, `quandoCambiaTema`, ridisegno) e uso dei componenti React. Verifica: ogni funzione e componente dei grafici ha il suo esempio

## 9. Versione

- [x] 9.1 Scrivere `CHANGELOG.md` con la v0.1.0:
  - contenuto;
  - differenze rispetto a home-control: `--muto`, `--area-documenti` e le classi del grafico rinominate;
  - aggiunte: `--attesa-*`, area documenti, palette delle serie, chiave del tema.

  Aggiornare il README togliendo "Lavori in corso". Verifica: rilettura
- [x] 9.2 Controllo finale: `npm run lint`, `npm run typecheck` e `npm test` verdi; demo controllata nei due temi; `npm pack --dry-run` elenca solo `css/`, `js/`, `react/`, README, CHANGELOG e package.json

## Workflow follow-up

- Merge di `feat/stile-iniziale` su `main`, tag `v0.1.0`, push di branch e tag su GitHub.
- `openspec archive estrai-stile-home-control`.
- Change separate per importare home-ui in home-control, pagina d'ingresso (server-casa) e buste-paga.
