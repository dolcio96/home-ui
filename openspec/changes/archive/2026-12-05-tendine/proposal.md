# Proposal

## Why

Le tendine (`<select>`) delle app hanno la freccia e l'elenco aperto disegnati dal sistema operativo: su Windows l'elenco è un riquadro squadrato e bianco o grigio, fuori tema, che stona con il resto dell'interfaccia. Lo ha segnalato l'utente guardando home-utenze, ma il problema è uguale in buste-paga e in tutte le app che usano home-ui.

## What Changes

- Le tendine hanno una freccia propria nei colori del tema al posto di quella del sistema, con gli stessi bordi e angoli dei campi di testo.
- Nei browser che lo permettono (tendine personalizzabili, `appearance: base-select`: Chrome ed Edge dalla 135) anche l'elenco aperto segue home-ui: angoli arrotondati, colori della superficie, ombra, voce scelta evidenziata con l'accento e un segno di spunta, voce sotto il mouse o la tastiera evidenziata.
- Negli altri browser l'elenco aperto resta quello del sistema, ma con i colori del tema scuro o chiaro.
- La pagina di prova mostra una tendina.

## Capabilities

### New Capabilities

Nessuna.

### Modified Capabilities

- `componenti-interfaccia`: si aggiunge il requisito sull'aspetto delle tendine.

## Impact

- `css/base.css` (stile delle tendine), `demo/index.html`, `CHANGELOG.md`. Nessun cambio di nomi o di classi: si pubblica come v0.1.2. Le app lo ricevono aggiornando la copia o la dipendenza al nuovo tag.
