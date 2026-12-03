# home-ui

Interfaccia comune delle applicazioni del server di casa: palette "Notte blu", tema scuro / chiaro / automatico, guscio dell'app (barra delle aree e testata), schede, colori di stato e componenti.

Nasce dallo stile di [home-control](https://github.com/dolcio96/home-control) e la usano:

- **home-control** (React): CSS + componenti React;
- **buste-paga** (Python, pagine HTML): solo CSS e script del tema;
- **pagina d'ingresso** di server-casa (HTML statico): solo CSS e script del tema.

## Contenuto

| Cartella | Cosa c'è | Serve React? |
| --- | --- | --- |
| `css/` | token dei colori, stile di base, guscio, componenti | no |
| `js/` | script del tema per pagine senza React | no |
| `react/` | componenti e icone React | sì |

> Lavori in corso: il contenuto arriva con la prima change OpenSpec, `estrai-stile-home-control`.
