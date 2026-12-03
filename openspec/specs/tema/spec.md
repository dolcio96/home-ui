# tema Specification

## Purpose

Permette all'utente di scegliere tra tema scuro, chiaro e automatico in ogni app del server di casa, nello stesso modo, sia nelle pagine HTML semplici sia nelle app React.

## Requirements

### Requirement: Tre scelte di tema
home-ui SHALL offrire tre temi: scuro, chiaro e automatico. Automatico MUST seguire l'impostazione del sistema e cambiare da solo, senza ricaricare la pagina, quando il sistema cambia. Il tema predefinito è scuro.

#### Scenario: Prima visita
- **WHEN** l'utente apre un'app per la prima volta
- **THEN** l'app è in tema scuro

#### Scenario: Automatico
- **WHEN** l'utente ha scelto Automatico e il telefono passa al tema chiaro
- **THEN** l'app passa al tema chiaro senza ricaricare

### Requirement: Scelta ricordata nel browser
La scelta del tema SHALL essere ricordata nel browser e riapplicata alla visita successiva. Se il browser non permette di salvarla, il tema MUST valere solo per la visita in corso, senza errori.

#### Scenario: Ritorno sull'app
- **WHEN** l'utente sceglie Chiaro, chiude l'app e la riapre
- **THEN** l'app si apre in tema chiaro

#### Scenario: Archiviazione bloccata
- **WHEN** il browser blocca l'archiviazione locale
- **THEN** il cambio di tema funziona per la visita in corso e la pagina non mostra errori

### Requirement: Nessun lampo del tema sbagliato
Una pagina SHALL poter applicare il tema salvato prima di disegnarsi, con uno script in un file separato, senza codice inline. Così funziona anche con una Content-Security-Policy che ammette solo gli script della pagina stessa.

#### Scenario: Tema chiaro salvato
- **WHEN** l'utente ha scelto Chiaro e ricarica la pagina
- **THEN** la pagina compare subito chiara, senza un istante in tema scuro

### Requirement: Cambio di tema con un pulsante
Un pulsante SHALL far passare il tema in sequenza: scuro → chiaro → automatico → scuro. Il pulsante MUST mostrare il tema attuale con icona e nome. Per lo screen reader MUST annunciare il tema attuale e quello successivo.

#### Scenario: Pulsante nella testata
- **WHEN** l'utente in tema scuro tocca il pulsante del tema
- **THEN** l'app passa al tema chiaro e il pulsante mostra "Chiaro"

### Requirement: Stesso comportamento con e senza React
Il tema SHALL comportarsi allo stesso modo nelle pagine HTML senza React e nelle app React: stesse scelte, stessa sequenza, stessa memoria nel browser.

#### Scenario: Pagina HTML semplice
- **WHEN** una pagina senza React include lo script del tema e il pulsante
- **THEN** il pulsante cambia e ricorda il tema come nell'app React
