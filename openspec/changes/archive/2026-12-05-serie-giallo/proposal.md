# Proposal

## Why

In home-utenze l'utente vuole la luce in giallo, il colore che tutti associano all'energia elettrica. La palette delle serie non ha gialli di proposito: il giallo è vicino all'ambra degli avvisi. Senza un giallo in home-ui, ogni app dovrebbe scriverselo a mano, contro la regola "nessun colore fuori da token.css".

## What Changes

- Nuovo colore `--serie-giallo`, fuori dalla sequenza `--serie-1` … `--serie-6`, per le categorie che il giallo lo richiedono (energia elettrica, sole). Tema chiaro `#a38000` (giallo oro scuro, per arrivare a 3:1 sullo sfondo chiaro), tema scuro `#facc15`.
- Classe `.serie-giallo` accanto a `.serie-N`; `coloriGrafici()` restituisce anche `giallo`.
- Il README spiega quando usarlo: mai come serie qualsiasi e non accanto a un avviso ambra senza un'etichetta.

## Capabilities

### New Capabilities

Nessuna.

### Modified Capabilities

- `grafici`: si aggiunge il requisito sul colore giallo per categoria.

## Impact

- `css/token.css`, `css/grafici.css`, `js/grafici.js` (e `.d.ts`), test, README, CHANGELOG. Solo aggiunte: esce nella v0.1.2 insieme alle tendine.
