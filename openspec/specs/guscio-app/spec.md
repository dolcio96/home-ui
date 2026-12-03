# guscio-app Specification

## Purpose

Dà a tutte le app del server di casa la stessa struttura di pagina: navigazione tra le aree adatta allo schermo, testata con marchio e tema, contenuto centrato e schede di sezione.

## Requirements

### Requirement: Navigazione tra le aree adatta allo schermo
Il guscio SHALL mostrare le aree dell'app in una barra laterale a sinistra, con icona e nome, sugli schermi larghi. Sotto i 760 px di larghezza MUST mostrarle in una barra fissa in basso. La barra in basso resta sopra la barra di sistema del telefono, e il contenuto non le finisce sotto.

#### Scenario: Telefono
- **WHEN** l'app si apre su uno schermo largo meno di 760 px
- **THEN** le aree sono in basso, sopra la barra di sistema dell'iPhone, e l'ultima riga del contenuto resta visibile sopra la barra

#### Scenario: PC
- **WHEN** l'app si apre su uno schermo largo
- **THEN** le aree sono in una barra laterale a sinistra, ferma mentre il contenuto scorre

### Requirement: Area aperta evidenziata
La voce dell'area aperta SHALL essere evidenziata con il colore dell'area e annunciata agli screen reader come pagina corrente.

#### Scenario: Area aperta
- **WHEN** l'utente è nell'area rete
- **THEN** la voce Rete ha il colore dell'area rete, un segno accanto e risulta "pagina corrente" allo screen reader

### Requirement: Testata comune
La testata SHALL restare in alto mentre la pagina scorre. Contiene il marchio dell'app (sul telefono, dove la barra laterale non c'è), uno spazio per lo stato dell'app e il pulsante del tema, allineato a destra.

#### Scenario: Scorrimento
- **WHEN** l'utente scorre una pagina lunga
- **THEN** la testata resta visibile in alto, con il contenuto che passa sotto in trasparenza

### Requirement: Schede di sezione
Un'area con più pagine SHALL mostrare il suo titolo e le schede delle sue pagine. La scheda aperta MUST essere evidenziata e annunciata come pagina corrente.

#### Scenario: Area con più pagine
- **WHEN** l'area server ha le pagine Panoramica, Applicazioni e File
- **THEN** sopra il contenuto compaiono il titolo "Server" e le tre schede, con la pagina aperta evidenziata

### Requirement: Rispetto delle aree sicure del telefono
Il guscio SHALL lasciare libere le zone dello schermo occupate da notch, angoli arrotondati e barra di sistema, quando l'app è aperta a tutto schermo dalla schermata Home.

#### Scenario: App installata su iPhone
- **WHEN** l'app è aperta dalla schermata Home di un iPhone con notch
- **THEN** testata e barra delle aree non finiscono sotto il notch né sotto la barra di sistema
