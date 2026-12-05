# grafici Specification

## Purpose

Dà ai grafici delle app del server di casa colori, stile e comportamento comuni, nei due temi: sia ai grafici SVG disegnati dalle app sia a quelli disegnati con librerie esterne come Chart.js.

## Requirements

### Requirement: Palette delle serie
home-ui SHALL definire una palette ordinata di 6 colori per le serie dei grafici, con un valore per tema. Ogni colore MUST avere un contrasto di almeno 3:1 con pagina e superfici, nel suo tema.

#### Scenario: Colore della serie troppo chiaro
- **WHEN** un colore della palette sulla superficie del tema chiaro scende sotto 3:1
- **THEN** i test di home-ui falliscono indicando il colore e il contrasto misurato

### Requirement: Serie distinte dagli stati
I colori della palette SHALL essere diversi dai colori pieni di stato (verde, ambra, rosso), così una serie non sembra un avviso. Una serie MUST usare un colore di stato solo quando rappresenta proprio quello stato, per esempio le interruzioni.

#### Scenario: Grafico con più serie
- **WHEN** un grafico mostra sei serie
- **THEN** nessuna è disegnata in verde, ambra o rosso di stato

### Requirement: Elementi del grafico dai token
Griglia, assi, testo degli assi, mirino, tooltip e legenda SHALL prendere i colori dai token, nei due temi, senza colori scritti a mano.

#### Scenario: Cambio di tema
- **WHEN** l'utente passa dal tema scuro al chiaro con un grafico SVG aperto
- **THEN** griglia, assi, linee e tooltip cambiano colore insieme alla pagina

### Requirement: Colori per le librerie esterne
home-ui SHALL offrire, senza React, un modo per leggere dal CSS i colori correnti (serie, griglia, assi, testo, tooltip) e passarli a una libreria di grafici. Quando il tema cambia, MUST avvisare la pagina, così che possa ridisegnare i grafici con i nuovi colori.

#### Scenario: Chart.js in buste-paga
- **WHEN** una pagina con un grafico Chart.js chiede i colori a home-ui e l'utente cambia tema
- **THEN** la pagina riceve l'avviso, rilegge i colori e il grafico si ridisegna nei colori del nuovo tema

### Requirement: Grafici leggibili senza vederli
Ogni grafico SHALL avere una descrizione testuale per lo screen reader che dica cosa mostra e i fatti principali. Il grafico temporale MUST offrire anche la tabella dei dati, apribile su richiesta.

#### Scenario: Screen reader sul grafico temporale
- **WHEN** lo screen reader arriva su un grafico temporale
- **THEN** legge la descrizione con il numero di punti, di eventi e di periodi senza dati, e l'utente può aprire la tabella dei valori

### Requirement: Mancanza di dati distinguibile
Un periodo senza dati SHALL essere disegnato diverso da un valore zero (tratteggio e nota in legenda). La linea MUST interrompersi dove i dati mancano, senza unire i punti attraverso il buco.

#### Scenario: Raccolta ferma per un'ora
- **WHEN** mancano i dati di un'ora
- **THEN** il grafico mostra un'area tratteggiata "Nessun dato" e la linea riprende dopo il buco

### Requirement: Componenti dei grafici
home-ui SHALL fornire, per le app React, quattro grafici:
- grafico temporale di una serie, con bande di eventi, tooltip e tabella;
- andamento, cioè un mini-grafico della forma di una serie;
- quadrante con valore massimo, unità ed etichetta indicati dall'app;
- barre di uptime che ricevono i dati dall'app.

Nessuno MUST caricare dati da sé.

#### Scenario: Quadrante per la CPU
- **WHEN** un'app usa il quadrante con massimo 100, unità "%" ed etichetta "CPU"
- **THEN** il quadrante mostra il valore su quella scala, con la sua unità, e lo screen reader legge "CPU" con il valore

### Requirement: Date e ore in italiano
Le date e le ore sugli assi, nei tooltip e nelle tabelle dei grafici SHALL essere scritte in italiano, nel fuso orario del browser.

#### Scenario: Asse di una settimana
- **WHEN** un grafico temporale copre sette giorni
- **THEN** le tacche dell'asse mostrano giorni come "30 nov", non date in inglese

### Requirement: Giallo per categoria
home-ui SHALL definire un colore `--serie-giallo`, fuori dalla sequenza ordinata, per le categorie che il giallo lo richiedono, con un valore per tema e un contrasto di almeno 3:1 con pagina e superfici. È esente dalla distanza dai colori di stato; il README MUST indicare che non va usato come serie qualsiasi.

#### Scenario: Luce in giallo
- **WHEN** un'app disegna la spesa della luce con la classe `.serie-giallo` o con `coloriGrafici().giallo`
- **THEN** la serie è gialla in entrambi i temi e leggibile sulla superficie

#### Scenario: Giallo troppo chiaro
- **WHEN** il valore chiaro di `--serie-giallo` sulla superficie scende sotto 3:1
- **THEN** i test di home-ui falliscono indicando il contrasto misurato
