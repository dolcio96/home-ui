# componenti-interfaccia Specification

## Purpose

Raccoglie i componenti generali che le app del server di casa condividono: schede, stati, avvisi, elenchi, controlli, metriche, caricamento. Ognuno si può usare con le sole classi CSS e, per le app React, con un componente React.

## Requirements

### Requirement: Catalogo dei componenti
home-ui SHALL fornire come classi CSS:
- schede e griglie;
- indicatori di stato, pallini, badge, pillole e avvisi;
- elenchi;
- pulsanti, campi, selettore e finestra di conferma;
- valori, contatori, metriche, fascia di stato e indicatori chiave;
- scheletri di caricamento, briciole, tooltip e tabella dei dati.

#### Scenario: Componente mancante
- **WHEN** una pagina usa la classe di un componente del catalogo
- **THEN** la classe è definita nel CSS di home-ui e la pagina di prova la mostra

### Requirement: Aspetto di home-control
I componenti SHALL avere l'aspetto che hanno oggi in home-control, in entrambi i temi. Le uniche differenze ammesse sono le correzioni dei colori elencate nel registro delle modifiche.

#### Scenario: Pagina HTML con una scheda
- **WHEN** una pagina senza React scrive una sezione con la classe della scheda e un titolo nella sua testata
- **THEN** la scheda ha lo stesso aspetto che ha in home-control, in entrambi i temi

### Requirement: Stato mai indicato solo dal colore
Ogni componente che mostra uno stato SHALL accompagnare il colore con un'icona o un testo. Un pallino senza testo visibile MUST avere un'etichetta per lo screen reader.

#### Scenario: Badge di guasto
- **WHEN** un'app mostra un badge danger
- **THEN** il badge ha l'icona di errore e il testo, "Offline" se l'app non ne indica un altro

#### Scenario: Pallino da solo
- **WHEN** un'app mostra solo il pallino verde di un dispositivo
- **THEN** lo screen reader legge "Online" o l'etichetta indicata dall'app

### Requirement: Avvisi gravi annunciati subito
Un avviso danger SHALL essere annunciato subito dallo screen reader. Gli avvisi meno gravi MUST essere annunciati senza interrompere.

#### Scenario: Guasto mentre l'utente legge
- **WHEN** compare un avviso danger nella pagina aperta
- **THEN** lo screen reader lo legge subito

### Requirement: Componenti React con lo stesso markup
Per ogni componente con una versione React, il componente SHALL produrre lo stesso markup e le stesse classi documentati per l'uso in HTML. Non MUST aggiungere stili propri fuori dal CSS di home-ui.

#### Scenario: Stesso aspetto
- **WHEN** la stessa scheda di stato è scritta una volta in HTML e una volta con il componente React
- **THEN** le due appaiono identiche

### Requirement: Icone decorative a linea
Le icone SHALL essere disegni a linea 24×24 nel colore del testo circostante, con dimensione regolabile. Sono decorative e nascoste allo screen reader: il significato MUST stare nel testo accanto.

#### Scenario: Icona in un pulsante
- **WHEN** un pulsante ha l'icona del server e il testo "Server"
- **THEN** lo screen reader legge solo "Server"

### Requirement: Movimento ridotto
Animazioni e transizioni dei componenti SHALL fermarsi quando il sistema chiede movimento ridotto.

#### Scenario: Riduci movimento attivo
- **WHEN** il telefono ha attiva l'opzione "Riduci movimento"
- **THEN** il pallino dello stato e gli scheletri di caricamento restano fermi

### Requirement: Focus visibile
Ogni elemento attivabile da tastiera SHALL mostrare un contorno ben visibile, nel colore dell'accento, quando riceve il focus dalla tastiera.

#### Scenario: Navigazione con Tab
- **WHEN** l'utente passa da un pulsante all'altro con il tasto Tab
- **THEN** il pulsante attivo ha un contorno nel colore dell'accento

### Requirement: Pagina di prova
home-ui SHALL avere una pagina di prova che mostra ogni componente del catalogo, ogni colore di stato e d'area e il guscio, nei due temi, apribile nel browser senza build.

#### Scenario: Controllo dopo una modifica
- **WHEN** chi modifica home-ui apre la pagina di prova
- **THEN** vede tutti i componenti nel tema chiaro e nel tema scuro, e può cambiare tema con il pulsante

### Requirement: Tendine nel tema
Le tendine SHALL avere una freccia propria nei colori del tema e lo stesso bordo e gli stessi angoli dei campi di testo. Nei browser che supportano le tendine personalizzabili, anche l'elenco aperto SHALL seguire il tema: angoli arrotondati, colori della superficie, ombra, voce scelta evidenziata con l'accento e con un segno non solo di colore. Negli altri browser l'elenco aperto MUST restare utilizzabile con i controlli del sistema.

#### Scenario: Elenco aperto in Edge
- **WHEN** l'utente apre una tendina in Edge 158 con il tema scuro
- **THEN** l'elenco ha angoli arrotondati, sfondo della superficie scura e la voce scelta con lo sfondo dell'accento tenue e un segno di spunta

#### Scenario: Browser senza tendine personalizzabili
- **WHEN** l'utente apre una tendina in un browser che non supporta le tendine personalizzabili
- **THEN** compare l'elenco del sistema, con la freccia di home-ui sulla tendina chiusa

#### Scenario: Tastiera
- **WHEN** l'utente raggiunge una tendina con Tab e la apre con la tastiera
- **THEN** la tendina mostra il contorno del focus nel colore dell'accento e la voce attiva dell'elenco è evidenziata
