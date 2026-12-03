# distribuzione Specification

## Purpose

Stabilisce come un'app del server di casa prende home-ui e che cosa le garantisce una versione: così ogni app decide da sola quando aggiornarsi, e può farlo anche senza Node né React.

## Requirements

### Requirement: Versioni con tag
Ogni versione di home-ui SHALL essere pubblicata con un tag git `vX.Y.Z` e descritta nel registro delle modifiche. Una volta pubblicato, un tag MUST NOT cambiare contenuto.

#### Scenario: App ferma a una versione
- **WHEN** home-control usa v0.1.0 e su home-ui esce v0.2.0
- **THEN** home-control resta identica finché non sceglie di passare a v0.2.0

### Requirement: Numero di versione che dice cosa cambia
Il numero di versione SHALL dire che tipo di cambiamento contiene. La cifra centrale cresce quando una classe, una variabile o un componente viene tolto o rinominato, o quando la struttura richiesta cambia. Finché la prima cifra è 0, questi cambiamenti MUST essere elencati nel registro delle modifiche con le istruzioni per adeguarsi. L'ultima cifra cresce per correzioni e aggiunte che non rompono nulla.

#### Scenario: Classe rinominata
- **WHEN** una classe del catalogo viene rinominata
- **THEN** la nuova versione aumenta la cifra centrale e il registro dice quale nome sostituisce quale

### Requirement: CSS usabile senza build
Il CSS SHALL poter essere incluso in una pagina HTML con un solo collegamento al file principale, senza passaggi di build, Node o React. I file inclusi MUST trovarsi tramite percorsi relativi, così la cartella si può copiare intera dentro un'app.

#### Scenario: App Python
- **WHEN** buste-paga copia la cartella del CSS di una versione tra i suoi file statici e collega il file principale
- **THEN** le sue pagine hanno colori, temi e componenti di home-ui

### Requirement: Pacchetto per le app Node
home-ui SHALL potersi installare come dipendenza da una versione con tag del repository. Il pacchetto MUST esporre, con percorsi stabili, il CSS principale, lo script del tema, l'aiuto dei grafici e i componenti React.

#### Scenario: App React
- **WHEN** home-control aggiunge home-ui alla versione v0.1.0 e importa il CSS e un componente
- **THEN** la build di home-control include lo stile e il componente di home-ui

### Requirement: React facoltativo
Usare il CSS, lo script del tema e l'aiuto dei grafici SHALL NOT richiedere React. Solo lo strato React MUST richiedere React, e lo richiede come dipendenza dell'app che lo usa, senza includerne una copia propria.

#### Scenario: Pagina d'ingresso
- **WHEN** la pagina d'ingresso, che non usa React, include home-ui
- **THEN** non scarica né richiede React

### Requirement: Nessun dato né segreto
home-ui SHALL contenere solo codice e stile generali. Nomi di dispositivi, indirizzi, credenziali e dati di un'app MUST NOT finire nel repository.

#### Scenario: Esempio nella pagina di prova
- **WHEN** la pagina di prova mostra un elenco di dispositivi
- **THEN** usa nomi e valori inventati

### Requirement: Tipi per le app TypeScript
Ogni modulo JavaScript di home-ui importabile da un'app SHALL avere un file di tipi pubblicato accanto, ottenuto dai suoi commenti JSDoc. Un'app TypeScript con `strict` e senza `allowJs` MUST poter importare i componenti React e i moduli senza React di home-ui senza errori e con i tipi corretti.

#### Scenario: App TypeScript rigorosa
- **WHEN** home-control (strict, senza allowJs) importa `home-ui/react`, `home-ui/formato` e `home-ui/grafici` ed esegue `tsc --noEmit`
- **THEN** non ci sono errori, e passare un numero dove serve una stringa è segnalato

#### Scenario: Tipi non aggiornati
- **WHEN** si cambia la firma di una funzione in `js/` senza rigenerare i tipi
- **THEN** `npm run typecheck` fallisce indicando il file da rigenerare
