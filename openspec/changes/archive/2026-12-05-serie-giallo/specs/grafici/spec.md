## ADDED Requirements

### Requirement: Giallo per categoria
home-ui SHALL definire un colore `--serie-giallo`, fuori dalla sequenza ordinata, per le categorie che il giallo lo richiedono, con un valore per tema e un contrasto di almeno 3:1 con pagina e superfici. È esente dalla distanza dai colori di stato; il README MUST indicare che non va usato come serie qualsiasi.

#### Scenario: Luce in giallo
- **WHEN** un'app disegna la spesa della luce con la classe `.serie-giallo` o con `coloriGrafici().giallo`
- **THEN** la serie è gialla in entrambi i temi e leggibile sulla superficie

#### Scenario: Giallo troppo chiaro
- **WHEN** il valore chiaro di `--serie-giallo` sulla superficie scende sotto 3:1
- **THEN** i test di home-ui falliscono indicando il contrasto misurato
