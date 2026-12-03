# token-colori Specification

## Purpose

Definisce i colori comuni delle app del server di casa (base, stato, aree) in tema chiaro e scuro. Fissa anche le regole d'uso e il contrasto minimo che ogni versione di home-ui garantisce.

## Requirements

### Requirement: Colori come variabili in due temi
home-ui SHALL definire ogni colore come variabile CSS, con un valore per il tema chiaro e uno per il tema scuro. Le famiglie sono: base (pagina, superfici, bordo, testi, griglia, asse, accento, ombra), stato (success, warning, danger, attesa), aree (home, rete, server, domotica, documenti) e grafici (serie, griglia, asse). Ogni variabile MUST esistere in entrambi i temi.

#### Scenario: Variabile mancante in un tema
- **WHEN** una variabile è definita nel tema chiaro ma non in quello scuro
- **THEN** i test di home-ui falliscono indicando il nome della variabile

### Requirement: Quattro livelli per ogni colore di stato
Ogni colore di stato SHALL avere colore pieno, sfondo tenue, testo sopra lo sfondo tenue e bordo. success, warning e danger MUST avere anche il colore del testo sopra il colore pieno.

#### Scenario: Banner di avviso
- **WHEN** un'app mostra un avviso warning
- **THEN** usa lo sfondo tenue, il testo e il bordo di warning, senza colori scritti a mano

### Requirement: Contrasto minimo del testo
Le coppie di colori pensate per il testo SHALL avere un contrasto di almeno 4,5:1 (WCAG AA) in entrambi i temi. Le coppie sono: testo di stato su sfondo tenue, testo sopra il colore pieno, testi e grigio su pagina e superfici, accento e colori d'area su pagina e superfici, testo sopra l'accento e sopra ogni colore d'area.

#### Scenario: Colore d'area troppo chiaro
- **WHEN** un colore d'area sulla superficie secondaria del tema chiaro scende sotto 4,5:1
- **THEN** i test di home-ui falliscono indicando la coppia e il contrasto misurato

### Requirement: Colori di stato riservati agli stati
I colori di stato SHALL indicare solo uno stato (va bene, attenzione, guasto, in attesa). I colori d'area MUST servire solo a icone, voce di navigazione attiva, titoli e accento dentro l'area, mai a indicare uno stato.

#### Scenario: Area con colore simile a uno stato
- **WHEN** un'app apre l'area documenti, di colore ambra
- **THEN** l'ambra compare su icone, voce attiva e titoli, e gli avvisi warning restano riconoscibili dalla loro icona e dal loro testo

### Requirement: Accento che segue l'area aperta
Dentro il contenuto di una pagina l'accento SHALL diventare il colore dell'area aperta: link, selezioni, icone e grafici. Senza un'area indicata, l'accento MUST restare quello predefinito.

#### Scenario: Pagina nell'area server
- **WHEN** il guscio indica l'area server
- **THEN** i link e il pulsante selezionato nel contenuto hanno il colore dell'area server
