# Spec Delta

## ADDED Requirements

### Requirement: Tipi per le app TypeScript
Ogni modulo JavaScript di home-ui importabile da un'app SHALL avere un file di tipi pubblicato accanto, ottenuto dai suoi commenti JSDoc. Un'app TypeScript con `strict` e senza `allowJs` MUST poter importare i componenti React e i moduli senza React di home-ui senza errori e con i tipi corretti.

#### Scenario: App TypeScript rigorosa
- **WHEN** home-control (strict, senza allowJs) importa `home-ui/react`, `home-ui/formato` e `home-ui/grafici` ed esegue `tsc --noEmit`
- **THEN** non ci sono errori, e passare un numero dove serve una stringa è segnalato

#### Scenario: Tipi non aggiornati
- **WHEN** si cambia la firma di una funzione in `js/` senza rigenerare i tipi
- **THEN** `npm run typecheck` fallisce indicando il file da rigenerare
