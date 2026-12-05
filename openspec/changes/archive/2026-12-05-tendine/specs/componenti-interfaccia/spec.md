# Spec Delta

## ADDED Requirements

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
