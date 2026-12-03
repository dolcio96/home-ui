# Proposal

## Why

Le app del server di casa hanno oggi tre stili diversi. home-control ha il suo, con palette "Notte blu", temi e componenti. La pagina d'ingresso di server-casa ne tiene una **copia a mano** dei colori, con la nota "se cambiano lì, aggiornarli qui", e un proprio script del tema. buste-paga ha uno stile a sé, basato su pico.css. Ogni ritocco va rifatto in più posti e le app si allontanano. Serve un'unica fonte: home-ui, che parte dallo stile di home-control perché è il più completo.

## What Changes

- Primo contenuto di home-ui, versione **v0.1.0** (tag git), preso da home-control e reso indipendente dall'app.
- **CSS puro**, usabile in qualunque pagina HTML senza build, Node o React:
  - token dei colori (base, stato, aree) per tema chiaro e scuro;
  - stile di base (tipografia, pulsanti, campi, focus, movimento ridotto);
  - guscio dell'app (barra delle aree laterale o in basso, testata, contenuto, schede);
  - componenti generali come classi (scheda, stati, pillole, badge, avvisi, elenchi, selettore, finestra di conferma, metriche e barre, fascia di stato, indicatori, scheletri di caricamento, briciole).
- **Script del tema** senza React, scuro → chiaro → automatico, ricordato nel browser. Si applica prima del disegno, così non c'è il lampo del tema sbagliato, ed è un file esterno, compatibile con una Content-Security-Policy che vieta gli script inline.
- **Strato React opzionale**: i componenti Stato, Scheda, Caricamento, StatusDot, StatusBadge, Alert, ElencoComprimibile, il hook del tema e le icone generali. Producono lo stesso markup delle classi CSS.
- **Grafici**, perché abbiano lo stesso aspetto in tutte le app, anche quando sono disegnati con tecnologie diverse:
  - palette di 6 colori per le serie e colori di griglia, assi e tooltip, nei due temi;
  - CSS dei grafici SVG: assi, griglia, legenda, tooltip, mini-grafico, barre di uptime e quadrante;
  - un aiuto senza React che passa questi colori a una libreria come Chart.js, che oggi buste-paga usa con colori scritti a mano, e avvisa quando il tema cambia;
  - componenti React generali: grafico temporale, andamento, quadrante e barre di uptime.
- **Test automatici**: contrasto WCAG AA di tutti i colori di stato e di area in entrambi i temi, contrasto dei colori dei grafici, presenza di ogni token nei due temi, logica del tema e dell'aiuto dei grafici.
- **Pagina di prova** che mostra ogni componente nei due temi, da aprire nel browser.
- Documentazione d'uso nel README, con le istruzioni per un'app HTML e per un'app React.
- Restano in home-control le parti legate ai suoi dati o ai suoi dispositivi: robot, mappa di casa, linea VDSL, file del server, `MiniGrafico`, `GraficoLatenza` e il caricamento dei dati dell'uptime.
- Fuori da questa change: l'importazione di home-ui in home-control, buste-paga e pagina d'ingresso. Ogni app la farà con una propria change.

## Capabilities

### New Capabilities

- `token-colori`: palette dei colori in due temi (base, stato, aree), regole d'uso e contrasto minimo garantito.
- `tema`: scelta tra tema scuro, chiaro e automatico, ricordata nel browser e applicata senza lampo, con o senza React.
- `guscio-app`: struttura comune delle pagine (navigazione tra le aree adatta allo schermo, testata, contenuto, schede di sezione).
- `componenti-interfaccia`: componenti generali in CSS e React, con lo stato mai indicato solo dal colore e il movimento ridotto rispettato.
- `grafici`: colori, stile e componenti dei grafici, comuni ai grafici SVG e a quelli disegnati con librerie esterne, nei due temi.
- `distribuzione`: come un'app prende home-ui (versione con tag, CSS senza build, React facoltativo) e cosa le garantisce una versione.

### Modified Capabilities

Nessuna: è la prima change del repository.

## Impact

- Repository **home-ui**: nuove cartelle `css/`, `js/`, `react/` e `demo/`, più `package.json` con gli strumenti di sviluppo (TypeScript, ESLint, tipi React), i test e il README.
- Nessuna modifica a home-control, server-casa o buste-paga in questa change. Lì cambierà qualcosa solo quando ciascuna importerà home-ui.
- Piccole differenze rispetto a home-control, che le app vedranno quando importeranno home-ui:
  - il grigio `--muto` del tema chiaro diventa più scuro (`#5f6b7e`, come nella pagina d'ingresso), per il contrasto minimo sullo sfondo della pagina;
  - il simbolo sopra il verde (in entrambi i temi) e sopra il rosso (tema scuro) diventa scuro invece che bianco (`--on-success`, `--on-danger`): emerso durante l'implementazione, perché il bianco non arrivava a 4,5:1;
  - si aggiungono i token `--area-documenti` e `--attesa-*`, già usati dalla pagina d'ingresso;
  - le classi del grafico temporale cambiano nome da `linea-latenza`, `punto-latenza` e `banda-interruzione` a `grafico-linea`, `grafico-punto` e `grafico-banda`.
- La palette delle serie è nuova: buste-paga la adotterà al posto dei suoi colori scritti a mano.
