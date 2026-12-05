# Registro delle modifiche

Versioni con tag `vX.Y.Z`. Finché la prima cifra è 0, la cifra centrale cresce quando si toglie o si rinomina qualcosa: ogni voce dice come adeguarsi. L'ultima cifra cresce per correzioni e aggiunte che non rompono nulla.

## v0.1.2: tendine nel tema e giallo per i grafici

- Le tendine (`select`) hanno una freccia propria nei colori del tema, al posto di quella del sistema, e un bordo più marcato al passaggio del mouse.
- Nei browser con le tendine personalizzabili (Chrome ed Edge dalla 135) anche l'elenco aperto segue home-ui: angoli arrotondati, ombra, voce scelta evidenziata con il segno di spunta. Negli altri browser l'elenco resta quello del sistema, nei colori del tema.
- Nuovo colore `--serie-giallo` (classe `.serie-giallo`, `coloriGrafici().giallo`) per le categorie che il giallo lo richiedono, come la luce: fuori dalla sequenza delle serie, perché è vicino all'ambra degli avvisi.
- Nessun cambiamento richiesto alle app: basta aggiornare la copia di `css/` (e `js/` per il giallo nei grafici su canvas). Le app con uno stile proprio per le tendine possono toglierlo.

## v0.1.1: tipi per TypeScript

- I moduli senza React hanno accanto i loro file di tipi, generati dai commenti JSDoc: `js/tema.d.ts`, `js/formato.d.ts`, `js/grafici.d.ts`. Con la v0.1.0 un'app TypeScript con `strict` (home-control) si fermava con TS7016 importando `home-ui/react`, `home-ui/formato` o `home-ui/grafici`.
- `npm run typecheck` controlla anche che i tipi siano aggiornati; `npm run tipi` li rigenera.
- Chi copia `css/` e `js/` in un sito statico può lasciare fuori i `.d.ts`.

## v0.1.0: prima versione

Contenuto preso dallo stile di home-control e reso indipendente dall'app.

### Contenuto

- **CSS** (`css/home-ui.css`): token dei colori nei due temi, stile di base, guscio dell'app, componenti e grafici SVG.
- **Tema senza React** (`js/tema-iniziale.js`, `js/tema.js`): scuro / chiaro / automatico, ricordato nel browser, senza lampo e compatibile con `script-src 'self'`.
- **Grafici** (`js/grafici.js`): colori correnti per librerie come Chart.js e avviso al cambio di tema; palette `--serie-1` … `--serie-6`.
- **Formato** (`js/formato.js`): date, ore, durate e numeri in italiano.
- **React** (`react/`): `Guscio`, `SchedeSezione`, `PulsanteTema`, `useTema`, `Stato`, `Scheda`, `Caricamento`, `StatusDot`, `StatusBadge`, `Alert`, `ElencoComprimibile`, `GraficoTemporale`, `Andamento`, `Quadrante`, `BarreUptime` e 19 icone.
- **Pagina di prova** (`demo/`, `npm run anteprima`).

### Differenze rispetto a home-control

Da tenere presenti quando home-control passerà a home-ui:

| Cosa | home-control | home-ui | Perché |
| --- | --- | --- | --- |
| `--muto`, tema chiaro | `#6b778a` | `#5f6b7e` | contrasto 4,18 → 4,98 sulla pagina |
| `--on-success`, tutti e due i temi | `#ffffff` | `#03200f` | il simbolo bianco sul verde non arrivava a 4,5:1 (3,30 chiaro, 2,28 scuro) |
| `--on-danger`, tema scuro | `#ffffff` | `#1f0606` | 3,76 → 5,13 |
| classi del grafico temporale | `linea-latenza`, `punto-latenza`, `banda-interruzione`, `campione-interruzione` | `grafico-linea`, `grafico-punto`, `grafico-banda`, `campione-banda` | il grafico non è più solo della latenza |
| `Quadrante` | `valoreMs` | `valore`, `massimo`, `unita`, `etichetta`, `tacche` | quadrante generico |
| `UptimeBarre` | carica i dati da sé | `BarreUptime` riceve `righe` e `passoMs` | il caricamento resta all'app |
| `GraficoTemporale` | testo fisso "servizio fermo o PC spento" | prop `motivoBuchi` | testo dell'app |
| chiave del tema | `home-control-tema` | `home-ui-tema` (la vecchia è ancora letta) | una chiave per tutte le app |
| `--stanza-*` (mappa di casa) | presenti | assenti | restano in home-control |

### Aggiunte rispetto a home-control

- Stato **attesa** (`--attesa-bg`, `--attesa-text`, `--attesa-border`), con le varianti `status-dot--attesa`, `status-badge--attesa`, `alert--attesa`, `pillola-attesa` e `pillola-stato--attesa`.
- Area **documenti** (`--area-documenti`: `#a84d0a` chiaro, più scuro di quello della pagina d'ingresso per arrivare a 4,5:1 sulla superficie secondaria, e `#fbbf24` scuro).
- Palette delle **serie** dei grafici, validata per contrasto e daltonismo.
- Classi `.grafico-barra` e `.serie-1` … `.serie-6`.
- Lo stile di base copre anche `input`, `select` e `textarea`, fuori da caselle di spunta e pulsanti di scelta.
