# Design

## Context

Lo stile di partenza è in home-control (`src/web/`):

- `stile.css`, 909 righe: token in tre blocchi (chiaro su `:root`, scuro in `@media (prefers-color-scheme: dark)` e scuro su `[data-theme='dark']`), stile di base, guscio, componenti generali e parti di una sola app;
- `tema.ts`: hook React del tema, chiave `home-control-tema`;
- `contrasto.ts` e `contrasto.test.ts`: calcolo WCAG e test sui token letti da `stile.css`;
- `componenti/Stato.tsx`, `Stati.tsx`, `ElencoComprimibile.tsx` e `Icone.tsx` (34 icone, metà del robot);
- il guscio è dentro `main.tsx`, mescolato con le sezioni e il routing di home-control.

La pagina d'ingresso di server-casa ha una copia dei token, con tre aggiunte: `--muto` più scuro, `--attesa-*` e `--area-documenti`. Ha anche `tema-iniziale.js`, che applica il tema prima del disegno da un file esterno, perché la sua CSP vieta gli script inline, e la chiave `casa-tema`.

buste-paga è Python, con pagine HTML generate dal server e lo stile in pico.css più `app.css`.

Due colori misurati non passano il 4,5:1:

| Colore | Sfondo | Contrasto |
| --- | --- | --- |
| `--muto` di home-control, `#6b778a` | pagina chiara | 4,18 |
| `--muto` di home-control, `#6b778a` | superficie-2 chiara | 4,04 |
| `--area-documenti` della pagina d'ingresso, `#b45309` | superficie-2 chiara | 4,47 |

## Goals / Non-Goals

**Goals:**
- Un'unica fonte per token, tema, guscio e componenti generali, senza build per il CSS.
- Spostare il CSS di home-control quasi senza cambiarlo: classi e variabili con gli stessi nomi, così che importarlo in home-control voglia dire soprattutto cancellare righe.
- Mettere sotto test il contrasto e la coerenza dei temi, come oggi in home-control.

**Non-Goals:**
- Importare home-ui nelle app: ognuna avrà la sua change.
- Ridisegnare lo stile: solo le due correzioni di contrasto e le aggiunte della pagina d'ingresso.
- Componenti legati ai dati di home-control (`MiniGrafico`, `GraficoLatenza`, caricamento dell'uptime) e Home "bento": restano nell'app.
- Grafici a più serie in SVG: oggi non servono. La palette c'è già per Chart.js e per quando serviranno.
- Routing: il guscio React riceve le aree e l'area attiva, ma non decide gli indirizzi.

## Decisions

### 1. Struttura dei file

```
css/home-ui.css        file principale: solo @import, nell'ordine sotto
css/token.css          variabili dei due temi e colori d'area
css/base.css           box-sizing, body, titoli, link, code, pulsanti, campi, focus, .nascosto, movimento ridotto
css/guscio.css         .guscio, .barra-aree, .marchio, .testata, .cambia-tema, .contenuto, .sezione-testa, .schede
css/componenti.css     catalogo della spec componenti-interfaccia
css/grafici.css        stile dei grafici SVG (spec grafici)
js/tema-iniziale.js    script classico per <head>: applica il tema salvato prima del disegno
js/tema.js             modulo ES: logica del tema e collegamento di un pulsante, senza React
js/grafici.js          modulo ES: colori correnti dei grafici e avviso al cambio di tema
js/formato.js          modulo ES: date, ore e durate in italiano (usato dai grafici)
react/*.tsx, react/tema.ts   strato React
react/grafici/*.tsx    grafico temporale, andamento, quadrante, barre di uptime
test/contrasto.ts, test/*.test.ts   calcolo WCAG e test
demo/index.html        pagina di prova
scripts/anteprima.ts   piccolo server statico (node:http) per aprire la demo
```

Il file principale usa `@import` relativi invece di un unico file generato. Così non c'è nessuna build, la cartella `css/` si copia così com'è (buste-paga, pagina d'ingresso) e Vite risolve gli `@import` da solo (home-control). Le cinque richieste in più non pesano su una rete locale.

Alternativa scartata: un `dist/home-ui.css` concatenato da uno script. Richiederebbe una build e un file generato da tenere allineato nel repository.

### 2. Nomi delle classi uguali a home-control, senza prefisso

Le classi restano `.scheda`, `.stato`, `.barra-aree`, ... come in home-control, l'app più grande e quella con più classi da adattare. Un prefisso come `hu-` avrebbe voluto dire rinominare centinaia di classi in home-control.

Il costo è il rischio di scontri con le classi di altre app (vedi Risks): buste-paga ha già `.barra`, `.schede` e `.marchio` con altri significati.

### 3. Token

- Si conservano i tre blocchi di home-control, perché funzionano anche senza JavaScript: il tema automatico vale prima che lo script giri.
- Un test verifica che i due blocchi scuri abbiano le stesse variabili con gli stessi valori, così la duplicazione non può divergere.
- Correzioni emerse dai test durante l'implementazione: `--on-success` passa da bianco a `#03200f` in entrambi i temi (3,30 → 5,23 chiaro, 2,28 → 7,57 scuro) e `--on-danger` scuro da bianco a `#1f0606` (3,76 → 5,13). Il colore pieno non cambia, solo il simbolo sopra.
- Correzioni: `--muto` chiaro passa a `#5f6b7e` (4,98 sulla pagina e 4,80 sulla superficie-2) e `--area-documenti` chiaro passa a `#a84d0a` (5,01 sulla superficie-2, 5,63 per il bianco sopra). Nel tema scuro restano invariati.
- Aggiunte dalla pagina d'ingresso: `--attesa-bg`, `--attesa-text`, `--attesa-border` e `--area-documenti`. `--ombra-su` della pagina d'ingresso resta lì finché la usa solo lei.
- `--stanza-*` della mappa restano in home-control.
- `[data-area='home'|'rete'|'server'|'domotica'|'documenti']` imposta `--colore-area`. Un'area nuova si aggiunge con una nuova versione. Un'app può anche impostare `--colore-area` da sola, ma senza la garanzia del test di contrasto.

### 4. Tema

- Valori salvati: `scuro`, `chiaro`, `auto`, gli stessi di home-control e della pagina d'ingresso. Chiave: `home-ui-tema`.
- In lettura, se la chiave nuova manca, si guardano quelle vecchie, `home-control-tema` e `casa-tema`. Chi aveva scelto un tema lo ritrova quando la sua app passa a home-ui. Lo spazio di archiviazione è separato per indirizzo e porta, quindi le app non si mescolano comunque.
- `js/tema-iniziale.js` è uno script classico, autonomo e senza import, perché deve girare nel `<head>` prima di tutto.
- `js/tema.js` esporta funzioni pure: lettura della scelta, tema successivo, etichette, applicazione su `<html>`. Le usano sia la funzione `collegaPulsanteTema(pulsante)` per le pagine HTML sia il hook React. Una sola logica, testata con `node --test`.
- Pulsante senza React: il markup contiene le tre icone. `collegaPulsanteTema` imposta `data-tema` sul pulsante, il CSS mostra solo l'icona corrispondente, e la funzione aggiorna testo e `aria-label`. Niente SVG creati da JavaScript.

### 5. Strato React

- File sorgente `.tsx`, senza compilazione: li compila la build dell'app (Vite con esbuild in home-control). `react` è una `peerDependency` facoltativa, quindi chi usa solo il CSS non la installa.
- Componenti spostati: `Stato`, `Scheda`, `Caricamento`, `StatusDot`, `StatusBadge`, `Alert`, `ElencoComprimibile`, `useTema`.
- Componenti nuovi: `PulsanteTema` e `Guscio`, ricavati da `main.tsx`. `Guscio` riceve le aree (percorso, titolo, area, icona), l'area attiva, il nome e l'icona del marchio, un contenuto per la testata (es. la pillola di stato) e i figli. Le schede di sezione sono un componente a parte, `SchedeSezione`.
- Icone: solo quelle generali, cioè stato (Ok, Avviso, Errore), tema (Sole, Luna, Auto), aree (Casa, Rete, Server, Robot) e oggetti (Cartella, File, Immagine, Collegamento, Container, Scudo, Su, Telefono, Computer). Le icone del robot restano in home-control.

Alternativa scartata: pubblicare i componenti già compilati in JavaScript. Servirebbe una build in home-ui e oggi c'è una sola app React.

### 6. Test e strumenti

- I test girano con `node --test` sui file `.ts` (TypeScript nativo di Node). Coprono contrasto, coerenza dei token tra i temi e logica di `js/tema.js`, con un `localStorage` finto, anche bloccato.
- `.tsx` non gira nel Node nativo: i componenti React si verificano con `npm run typecheck` e `npm run lint` e a occhio nella demo. La verifica a schermo vera avviene quando home-control li importa.
- La demo è HTML statico, con CSS e `js/tema.js` e nessun React. Mostra il guscio, ogni componente e due riquadri affiancati forzati su `data-theme='light'` e `data-theme='dark'`, come la pagina "Colori di stato" di home-control. Si apre con `npm run anteprima`, perché i moduli ES non funzionano da `file://`.

### 7. Pacchetto e versioni

- `package.json`: nome `home-ui`, versione `0.1.0`, `"type": "module"` e campo `exports` con `./css` (→ `css/home-ui.css`, con una dichiarazione di tipo vuota `css/home-ui.d.ts` perché TypeScript 6 controlla anche gli import solo per effetto), `./css/*`, `./tema`, `./tema-iniziale`, `./grafici`, `./formato`, `./react` e `./react/*`. `"files"` include solo `css`, `js` e `react`.
- `CHANGELOG.md` con la sezione della v0.1.0 e le due correzioni di colore rispetto a home-control.
- Il tag `v0.1.0` si crea su `main` dopo il merge e si carica su GitHub.

### 8. Grafici

- **Token**:
  - `--serie-1` … `--serie-6` per tema;
  - griglia e asse riusano `--griglia` e `--asse`, testo degli assi `--muto`, tooltip `--superficie-2` e `--bordo`, già presenti.

  La palette si sceglie durante l'implementazione con lo skill `dataviz`:
  - tonalità lontane da verde, ambra e rosso di stato;
  - ordine pensato perché le prime serie siano le più distinte;
  - ≥ 3:1 su pagina e superfici, verificato da un test.

  I grafici a una serie continuano a usare l'accento, come oggi in home-control. La palette serve ai grafici con più serie. Durante l'implementazione è emerso che la serie 1 non può essere esattamente l'accento: `#0e7490` ha croma 0,094, sotto la soglia 0,10 oltre la quale un colore "sembra grigio". La serie 1 è quindi il ciano vicino `#0891b2`, uguale nei due temi. Risultato del validatore dello skill `dataviz` (coppie adiacenti) in entrambi i temi:
  - fascia di luminosità, croma, separazione per daltonici (deuteranopia e protanopia) e soglia per la vista normale: PASS;
  - contrasto ≥ 3:1 su tutte e tre le superfici: PASS.
- **CSS** (`css/grafici.css`): da home-control `.grafico`, `.griglia-linea`, `.asse`, `.etichetta-asse`, `.mirino`, `.legenda`, `.campione`, `.tooltip`, `.tabella-dati`, `.minigrafico-*`, `.andamento`, `.quadrante-*` e `.uptime-*`. Tooltip e tabella dei dati passano da `componenti.css` a qui. Le classi legate alla latenza cambiano nome:

  | home-control | home-ui |
  | --- | --- |
  | `linea-latenza` | `grafico-linea` |
  | `punto-latenza` | `grafico-punto` |
  | `banda-interruzione` | `grafico-banda` |
  | `campione-interruzione` | `campione-banda` |

  La banda resta di colore danger, perché rappresenta un evento negativo. Un'app che vuole un altro colore lo imposta con una variabile `--colore-banda`.
- **Aiuto senza React** (`js/grafici.js`):
  - `coloriGrafici(elemento = document.documentElement)` legge con `getComputedStyle` le variabili e restituisce `{ serie: [...6], griglia, asse, testo, tooltip: { sfondo, bordo, testo } }`. La lettura dei valori è separata in una funzione pura (riceve una funzione "leggi variabile"), testata con `node --test`;
  - `quandoCambiaTema(callback)` osserva `data-theme` su `<html>` (MutationObserver) e `prefers-color-scheme` (matchMedia, utile in automatico), chiama la callback una sola volta per cambio e restituisce la funzione per smettere di osservare.

  Nessuna dipendenza da Chart.js: buste-paga passerà i colori alla sua configurazione.
- **Formato** (`js/formato.js`): `formatoOra`, `formatoGiorno`, `formatoGiornoOra`, `formatoDataOra` e `formatoDurata`, da `formato.ts` di home-control. È JavaScript puro e serve anche a pagine senza React. Le altre funzioni di formato (latenza, byte, robot...) restano in home-control.
- **Componenti React** (`react/grafici/`):
  - `GraficoTemporale` com'è oggi, con le classi rinominate;
  - `Andamento` com'è;
  - `Quadrante` con le props `valore`, `massimo`, `unita`, `etichetta` e `tacche` facoltative. La logica del formato del numero si sposta in una funzione pura testata in `js/` (es. una cifra decimale sotto 10);
  - `BarreUptime` riceve `righe` e `passoMs` (forma di `RigaUptime` di home-control, definita in home-ui) e non chiama nessuna API. Il caricamento e il `Caricamento` restano a home-control.

## Risks / Trade-offs

- **[Scontro di nomi con le classi di un'app]** → Le app che adottano home-ui tolgono o rinominano le proprie classi con lo stesso nome. Il README elenca le classi globali e gli stili sugli elementi (`button`, `h1`, `h2`, `a`, `code`). Per buste-paga lo affronterà la sua change, insieme all'abbandono di pico.css, che dà anch'esso stili agli elementi.
- **[Componenti `.tsx` non compilati in una dipendenza]** → Vite li compila, ma se il pre-bundling dovesse dare problemi la change di home-control potrà escludere home-ui dall'ottimizzazione (`optimizeDeps.exclude`). È da verificare lì.
- **[Repository privato]** → Installare da git o copiare una versione richiede l'accesso a GitHub da dove si costruisce l'app, cioè PC o server. Non tocca questa change. Ogni change di importazione sceglierà il modo, senza segreti nei repository.
- **[Due blocchi scuri duplicati]** → Il test di uguaglianza impedisce che divergano.
- **[Colori leggermente diversi in home-control]** → Le due correzioni di colore sono visibili ma lievi e sono elencate nel registro delle modifiche.
- **[Palette nuova scelta senza vederla su dati veri]** → La demo mostra la palette su un grafico a barre impilate e su uno a linee, nei due temi. buste-paga, che ha i grafici più ricchi, potrà chiedere correzioni con una versione successiva.
- **[Colori di Chart.js non aggiornati]** → Chart.js non legge le variabili CSS da sé: senza `quandoCambiaTema` i grafici resterebbero nel tema vecchio. Il README mostra l'esempio completo, con lettura dei colori e ridisegno.

## Migration Plan

1. Implementare la change sul branch `feat/stile-iniziale`, con test, lint e typecheck verdi e la demo controllata nei due temi.
2. Fare il merge su `main`, creare il tag `v0.1.0` e caricare branch e tag su GitHub.
3. Archiviare la change.
4. Per tornare indietro non serve nulla: nessuna app usa ancora home-ui.

## Open Questions

- Come le app installate sul server prenderanno home-ui dal repository privato (chiave di sola lettura, copia nel repository dell'app o build sul PC). Si decide nella prima change di importazione e non cambia nulla di questa.
