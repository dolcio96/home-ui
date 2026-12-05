# Design

## Context

`css/base.css` stila `select` come i campi (bordo, angoli, sfondo) ma lascia la freccia e l'elenco aperto al sistema. Dal 2025 Chrome ed Edge permettono di stilare anche l'elenco aperto con `appearance: base-select` e lo pseudo-elemento `::picker(select)`; Firefox e Safari non ancora.

## Decisions

- **Miglioramento progressivo con `@supports (appearance: base-select)`.** Fuori dal blocco: `appearance: none` e una freccia fatta con due gradienti nel colore `--testo-2` (niente immagini, niente colori scritti a mano). Dentro il blocco: tendina e elenco in `base-select`, freccia con `::picker-icon` che si gira quando l'elenco è aperto, elenco con `--superficie`, `--bordo`, `--ombra`, voci con `--superficie-2` al passaggio e `--accento-tenue` più `::checkmark` per la scelta. Alternativa scartata: un componente JavaScript che sostituisce la tendina, più pesante, da rifare in React e meno accessibile.
- **Colore dell'elenco del sistema.** Già oggi `color-scheme` è impostato in `token.css`: negli altri browser l'elenco del sistema segue chiaro o scuro.
- **Movimento ridotto.** La rotazione della freccia è una transizione, già fermata dalla regola globale di `base.css`.

## Risks / Trade-offs

- [In `base-select` la tendina si dimensiona sul contenuto] → le app che vogliono una larghezza fissa la impostano come oggi (`width`).
- [Comportamento ancora giovane nei browser] → senza supporto si torna all'elenco del sistema, che resta funzionante.
