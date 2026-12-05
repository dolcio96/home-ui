# home-ui

Interfaccia comune delle app del server di casa: palette "Notte blu", tema scuro / chiaro / automatico, guscio dell'app, componenti e grafici. Nasce dallo stile di [home-control](https://github.com/dolcio96/home-control) e serve a:

- **home-control** (React): CSS + componenti React;
- **buste-paga** (Python, pagine HTML, Chart.js): CSS, script del tema e colori dei grafici;
- **pagina d'ingresso** di server-casa (HTML statico): CSS e script del tema.

| Cartella | Cosa c'è | Serve React? |
| --- | --- | --- |
| `css/` | token dei colori, stile di base, guscio, componenti, grafici | no |
| `js/` | tema, colori dei grafici, formato di date e numeri | no |
| `react/` | componenti, guscio, grafici e icone React | sì |
| `demo/` | pagina di prova con tutto, nei due temi | no |

Pagina di prova: `npm run anteprima`, poi <http://127.0.0.1:5180/demo/>.

## Indice

1. [Prendere home-ui in un'app](#1-prendere-home-ui-in-unapp)
2. [Pagina HTML](#2-pagina-html)
3. [Tema](#3-tema)
4. [Componenti (HTML)](#4-componenti-html)
5. [Grafici](#5-grafici)
6. [App React](#6-app-react)
7. [Regole](#7-regole)
8. [Sviluppo](#8-sviluppo)

---

## 1. Prendere home-ui in un'app

Si usa sempre una **versione con tag** (`v0.1.0`, …), mai `main`: un cambio di stile non tocca un'app finché lei non sceglie di aggiornarsi. Le modifiche di ogni versione sono in [CHANGELOG.md](CHANGELOG.md).

- **App Node (React, Vite):**

  ```sh
  npm install github:dolcio96/home-ui#v0.1.1
  ```

  Si importa `home-ui/css`, `home-ui/tema`, `home-ui/grafici`, `home-ui/formato`, `home-ui/react`. Con TypeScript non serve nessuna impostazione speciale: i moduli di `js/` hanno accanto i loro file di tipi (`.d.ts`), validi anche con `strict` e senza `allowJs`.
- **App senza Node (Python, HTML statico):** copiare le cartelle `css/` e `js/` della versione (i file `.d.ts` servono solo a TypeScript e si possono lasciare fuori) tra i file statici dell'app, per esempio in `static/home-ui/`, e collegarle come nella sezione 2. Le cartelle vanno copiate intere: il CSS principale carica gli altri file con percorsi relativi.

> Il repository è pubblico: installare o copiare una versione non richiede credenziali. Indicare sempre un tag, mai `main`.

## 2. Pagina HTML

```html
<!doctype html>
<html lang="it">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <!-- 1. tema salvato applicato prima del disegno: script classico, nel <head>, prima del CSS -->
    <script src="/static/home-ui/js/tema-iniziale.js"></script>
    <!-- 2. un solo collegamento: carica token, base, guscio, componenti e grafici -->
    <link rel="stylesheet" href="/static/home-ui/css/home-ui.css" />
    <script type="module" src="/static/pagina.js"></script>
  </head>
  <body>
    <div class="guscio" data-area="documenti">
      <nav aria-label="Aree" class="barra-aree">
        <a class="marchio marchio--barra" href="/"><img src="/static/icona.svg" alt="" />Buste paga</a>
        <ul>
          <li><a href="/" data-area="documenti" aria-current="page"><!-- icona 22px --><span>Panoramica</span></a></li>
          <li><a href="/buste" data-area="documenti"><!-- icona --><span>Buste</span></a></li>
        </ul>
      </nav>
      <div class="colonna">
        <header class="testata">
          <a class="marchio marchio--testata" href="/"><img src="/static/icona.svg" alt="" /><span>Buste paga</span></a>
          <!-- spazio per lo stato dell'app, es. .pillola-stato -->
          <button type="button" class="cambia-tema" id="pulsante-tema"><!-- vedi sezione 3 --></button>
        </header>
        <main class="contenuto">
          <h1>Panoramica</h1>
          <!-- pagina -->
        </main>
      </div>
    </div>
  </body>
</html>
```

- `data-area` sul guscio sceglie il colore dell'area aperta: `home`, `rete`, `server`, `domotica`, `documenti`. Dentro `.contenuto` l'accento (link, selezioni, icone, grafici a una serie) diventa quel colore. Gli stati restano verde, ambra e rosso.
- Sotto i 760 px la barra delle aree passa in basso, la testata mostra il marchio e il contenuto lascia spazio alla barra. Notch e barra di sistema sono rispettati con `viewport-fit=cover`.
- Un'area con più pagine mostra titolo e schede:

  ```html
  <div class="sezione-testa">
    <h1>Server</h1>
    <nav aria-label="Schede di Server" class="schede">
      <a href="/server" aria-current="page">Panoramica</a>
      <a href="/server/file">File</a>
    </nav>
  </div>
  ```

## 3. Tema

Tre scelte: **scuro** (predefinito), **chiaro**, **automatico** (segue il sistema e cambia da solo). La scelta si ricorda nel browser con la chiave `home-ui-tema`. Se manca, si leggono le chiavi usate prima di home-ui, `home-control-tema` e `casa-tema`.

- `js/tema-iniziale.js`: script classico nel `<head>`. Applica il tema salvato prima del disegno, senza lampo. È un file e non codice inline, quindi funziona con `Content-Security-Policy: script-src 'self'`.
- `js/tema.js`: modulo con la logica e `collegaPulsanteTema(pulsante)`.

Pulsante del tema in una pagina senza React: le tre icone stanno nel markup e il CSS mostra solo quella del tema attuale.

```html
<button type="button" class="cambia-tema" id="pulsante-tema">
  <svg data-tema-icona="scuro" class="icona" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">…luna…</svg>
  <svg data-tema-icona="chiaro" class="icona" …>…sole…</svg>
  <svg data-tema-icona="auto" class="icona" …>…automatico…</svg>
  <span class="testo-tema">Scuro</span>
</button>
```

```js
import { collegaPulsanteTema } from '/static/home-ui/js/tema.js';
collegaPulsanteTema(document.getElementById('pulsante-tema'));
// imposta data-tema, testo, title e aria-label ("Tema: Scuro. Passa a Chiaro"); scuro → chiaro → automatico → scuro
```

I disegni completi delle icone sono in `demo/index.html`, uguali a quelli di `react/Icone.tsx`. Altre funzioni di `js/tema.js`: `temaSalvato()`, `salvaTema(t)`, `applicaTema(t)`, `temaSuccessivo(t)`, `testiPulsante(t)`, `ETICHETTE_TEMA`.

## 4. Componenti (HTML)

Tutti i componenti sono nella pagina di prova, nei due temi. Qui c'è il markup minimo di ciascuno.

### Schede e griglie

```html
<div class="griglia">            <!-- colonne automatiche da 300px; .griglia-due da 340px -->
  <section class="scheda">
    <div class="scheda-testa"><h2>Rete</h2><a href="/rete">Dettagli</a></div>
    …
  </section>
</div>
```

Testi e valori: `.grande`, `.nota` (grigia), `.errore`, `.numero` (cifre allineate), `.mono`, `.sottotitolo`.

```html
<dl class="valori"><div><dt>Indirizzo</dt><dd class="mono">10.0.0.12</dd></div></dl>
<div class="contatori"><div class="contatore"><div class="contatore-valore">14</div><div class="contatore-etichetta">presenti</div></div></div>
```

### Stati: sempre icona o testo, mai solo colore

```html
<span class="stato stato-buono"><span class="stato-icona" aria-hidden="true">✓</span>Online</span>
<!-- stato-attenzione (!), stato-critico (✕), stato-info (i), stato-neutro (?) -->

<span class="status-badge status-badge--danger"><svg class="icona" …errore…></svg>Offline</span>
<!-- --success --warning --danger --attesa -->

<span class="status-dot-con-testo"><span class="status-dot status-dot--success" aria-hidden="true"></span>Router</span>
<span class="status-dot status-dot--danger" role="img" aria-label="Stampante offline"></span>  <!-- da solo: etichetta obbligatoria -->

<span class="pillola pillola-buono">Buono</span>  <!-- pillola-attenzione, pillola-critico, pillola-attesa, pillola -->
<span class="spia spia-buono" aria-hidden="true"></span>  <!-- spia-critico -->

<!-- Stato generale nella testata -->
<a class="pillola-stato pillola-stato--ok" href="/"><span class="pallino-stato pallino-stato--live" aria-hidden="true"></span>Tutto ok <span class="pillola-stato-quando">· 10:42</span></a>
<!-- --attenzione --critico --attesa -->
```

### Avvisi

```html
<div class="alert alert--danger" role="alert">   <!-- danger: role="alert" (annunciato subito); gli altri role="status" -->
  <svg class="icona" …errore…></svg>
  <div class="alert-testo"><p class="alert-titolo">Internet non funziona</p><p class="alert-messaggio">Da 4 minuti.</p></div>
</div>
<!-- alert--success, alert--warning, alert--attesa -->

<div class="avviso avviso-attenzione">Raccolta dei dati in ritardo.</div>   <!-- avviso-critico -->
<div class="allarme"><p class="allarme-titolo">Allarme</p><p>Messaggio grave.</p></div>

<section class="fascia-stato fascia-stato--attenzione">   <!-- --ok --critico; --attesa mentre si carica -->
  <span class="fascia-icona" aria-hidden="true">!</span>
  <div>
    <p class="fascia-titolo">2 cose da guardare</p>
    <p class="fascia-dettaglio">aggiornato alle 10:42</p>
    <ul class="fascia-problemi"><li><a href="/rete" data-area="rete">Stampante non raggiungibile</a></li></ul>
  </div>
</section>
```

### Elenchi

```html
<ul class="elenco" id="dispositivi">   <!-- elenco-compatto: righe più basse -->
  <li>
    <div class="elenco-riga"><span class="elenco-nome">Router</span><span class="etichetta">Cavo</span></div>
    <div class="dettagli nota"><span>10.0.0.1</span><span>sempre acceso</span></div>
  </li>
</ul>
<button type="button" class="elenco-altro" aria-expanded="false" aria-controls="dispositivi">Mostra tutti (12 dispositivi)</button>
```

### Controlli

Pulsanti (`button`, `.primario`, `button[type=submit]`) e campi (`input`, `select`, `textarea`) hanno già lo stile di base.

```html
<div class="selettore" role="group" aria-label="Periodo">
  <button type="button" aria-pressed="true">24 ore</button><button type="button" aria-pressed="false">7 giorni</button>
</div>

<form class="modulo-nome"><label>Nome <input type="text" /></label><button type="submit">Salva</button></form>
<div class="azioni"><button type="button">Annulla</button><button type="button" class="primario">Conferma</button></div>
<a class="pulsante-link" href="/file">Apri</a>   <a class="collegamento-esterno" href="https://…">sito</a>

<dialog class="conferma" aria-labelledby="t">
  <h2 id="t">Riavviare il router?</h2><p>Internet si interrompe per due minuti.</p>
  <form method="dialog" class="conferma-azioni"><button value="no">Annulla</button><button value="si" class="primario">Riavvia</button></form>
</dialog>

<nav class="briciole" aria-label="Percorso"><ol><li><a href="/">home</a></li><li><a href="/2026" aria-current="page">2026</a></li></ol></nav>
```

### Metriche e indicatori

```html
<dl class="metriche">
  <div class="metrica"><dt>Disco</dt><dd><span class="metrica-valore numero">91%</span>
    <span class="barra barra--danger"><span style="width: 91%"></span></span><span class="nota">430 GB su 476</span></dd></div>
</dl>
<!-- barra--success, barra--warning, barra--danger, barra--accento, barra (accento) -->

<div class="indicatori">
  <div class="indicatore" data-area="server">
    <p class="indicatore-etichetta">CPU</p>
    <p class="indicatore-valore numero">23<span class="indicatore-unita">%</span></p>
    <p class="indicatore-sotto">ultimi 5 minuti</p>
    <div class="misura" aria-hidden="true"><span style="width: 23%"></span></div>
  </div>
</div>
```

### Caricamento

```html
<div class="scheletro" aria-busy="true">
  <span class="nascosto">Caricamento…</span>
  <span class="scheletro-riga" style="width: 90%" aria-hidden="true"></span>
</div>
```

`.nascosto` lascia un testo solo agli screen reader.

## 5. Grafici

### Colori

| Variabile | Uso |
| --- | --- |
| `--accento` | grafici a una serie |
| `--serie-1` … `--serie-6` | grafici con più serie, **in quest'ordine, mai ciclati**; lontani da verde, ambra e rosso di stato |
| `--serie-giallo` (`.serie-giallo`, `coloriGrafici().giallo`) | solo per una categoria che il giallo lo richiede (luce, sole), fuori sequenza; è vicino all'ambra degli avvisi, quindi sempre con la sua etichetta |
| `--griglia`, `--asse`, `--muto` | griglia, assi, testo degli assi |
| `--superficie-2`, `--bordo`, `--testo` | tooltip |
| `--success`, `--warning`, `--danger` | solo eventi di stato (interruzioni, uptime) |

Con più di sei serie conviene raggruppare le minori in "Altre", non inventare colori.

### SVG con le classi di home-ui

```html
<div class="grafico">
  <div class="legenda" aria-hidden="true">
    <span><i class="campione serie-1"></i>Netto</span>
    <span><i class="campione campione-banda"></i>Interruzione</span>
    <span><i class="campione campione-buco"></i>Nessun dato</span>
  </div>
  <svg role="img" aria-label="Latenza nelle ultime 6 ore, 36 punti, 1 interruzione">
    <line class="griglia-linea" …/>  <line class="asse" …/>  <text class="etichetta-asse" …>20</text>
    <rect class="grafico-banda" …/>                       <!-- evento: colore --colore-banda, predefinito danger -->
    <path class="grafico-linea" d="…"/>                   <!-- una serie: accento -->
    <g class="serie-2"><path class="grafico-linea" d="…"/></g>   <!-- serie N: .serie-N imposta il colore -->
    <rect class="grafico-barra serie-3" …/>              <!-- barre: stacco di 2px nel colore della superficie -->
    <circle class="grafico-punto" r="4" …/>  <line class="mirino" …/>
  </svg>
  <details class="tabella-dati"><summary>Tabella dei dati</summary><div class="scorri"><table>…</table></div></details>
</div>
```

I periodi senza dati si disegnano tratteggiati (`buco-fondo` + `buco-righe` in un `<pattern>`) e la linea si interrompe: un buco non è mai uno zero. Altri pezzi:

- `.uptime-*`: barre di uptime;
- `.quadrante-*`: quadrante;
- `.andamento`: mini-grafico della forma di una serie;
- `.minigrafico-*`: mini-grafico con area.

Il markup completo di ognuno è nella pagina di prova e in `react/grafici/`.

### Librerie esterne (Chart.js)

Chart.js disegna su `<canvas>` e non legge le variabili CSS. `js/grafici.js` le legge per lui e avvisa quando il tema cambia:

```js
import { coloriGrafici, quandoCambiaTema } from '/static/home-ui/js/grafici.js';

function opzioni() {
  const c = coloriGrafici(); // { serie: [6], accento, griglia, asse, testo, superficie, tooltip: {sfondo, bordo, testo}, stato }
  return {
    dataset: (i) => ({ backgroundColor: c.serie[i], borderColor: c.serie[i], borderWidth: 2 }),
    scale: { grid: { color: c.griglia }, border: { color: c.asse }, ticks: { color: c.testo } },
    tooltip: { backgroundColor: c.tooltip.sfondo, borderColor: c.tooltip.bordo, borderWidth: 1, titleColor: c.tooltip.testo, bodyColor: c.tooltip.testo },
  };
}

const grafico = new Chart(canvas, { type: 'bar', data, options: { /* … usa opzioni() … */ } });

// A ogni cambio di tema (pulsante o sistema in automatico): rileggere i colori e ridisegnare.
const smetti = quandoCambiaTema(() => {
  const o = opzioni();
  grafico.data.datasets.forEach((d, i) => Object.assign(d, o.dataset(i)));
  for (const s of Object.values(grafico.options.scales)) Object.assign(s, o.scale);
  Object.assign(grafico.options.plugins.tooltip, o.tooltip);
  grafico.update();
});
```

`coloriGrafici(elemento)` legge dall'elemento indicato: va passato il grafico stesso se sta in un'area con un accento proprio. Se il CSS di home-ui non è collegato, lancia un errore che lo dice.

### Formato

`js/formato.js`: `formatoOra`, `formatoGiorno`, `formatoGiornoOra`, `formatoDataOra`, `formatoDurata` ("3 h 05 min"), `formatoFa` ("3 min fa") e `formatoValore` (una cifra decimale sotto 10). Tutto in italiano, nel fuso orario del browser.

## 6. App React

```tsx
import 'home-ui/css';
import { Guscio, SchedeSezione, Scheda, StatusBadge, IconaCasa, IconaRete, type VoceArea } from 'home-ui/react';

const aree: VoceArea[] = [
  { href: '#/', titolo: 'Home', area: 'home', Icona: IconaCasa },
  { href: '#/rete', titolo: 'Rete', area: 'rete', Icona: IconaRete },
];

export function App({ percorso }: { percorso: string }) {
  return (
    <Guscio nome="Home Control" marchio="/icona.svg" aree={aree} areaAttiva={percorso} testata={<span className="pillola-stato">Tutto ok</span>}>
      <SchedeSezione titolo="Rete" schede={[{ href: '#/rete', titolo: 'Panoramica' }]} attiva={percorso} />
      <Scheda titolo="Internet" azione={<StatusBadge status="success" />}>
        <p className="nota">Funziona da 3 giorni.</p>
      </Scheda>
    </Guscio>
  );
}
```

Nel `<head>` di `index.html` va comunque `tema-iniziale.js`, per il tema senza lampo. Con Vite si copia da `node_modules/home-ui/js/` nella cartella `public/`, oppure si serve da lì.

Componenti disponibili:

- `Guscio`, `SchedeSezione`, `PulsanteTema` (già dentro `Guscio`) e `useTema`;
- `Stato`, `Scheda`, `Caricamento`, `StatusDot`, `StatusBadge`, `Alert` (`status`: `success` | `warning` | `danger` | `attesa`) ed `ElencoComprimibile`;
- grafici: `GraficoTemporale`, `Andamento`, `Quadrante` (`valore`, `massimo`, `unita`, `etichetta`, `tacche`), `BarreUptime` (`righe`, `passoMs`). I grafici ricevono i dati dall'app, non li caricano;
- icone (`Icona…`, 24×24, decorative): Avviso, Ok, Errore, Cartella, File, Immagine, Collegamento, Server, Container, Scudo, Su, Casa, Rete, Robot, Sole, Luna, Auto, Telefono, Computer.

I componenti sono file `.tsx` non compilati: li compila la build dell'app. Se il pre-bundling di Vite dovesse dare problemi, si esclude home-ui dall'ottimizzazione:

```ts
// vite.config.ts
export default defineConfig({ optimizeDeps: { exclude: ['home-ui'] } });
```

`react` è una dipendenza dell'app: home-ui non ne porta una copia propria.

## 7. Regole

- **Classi globali.** home-ui definisce classi senza prefisso (`.scheda`, `.barra`, `.schede`, `.marchio`, `.stato`, …) e dà stile agli elementi `body`, `h1`, `h2`, `a`, `code`, `button`, `input`, `select`, `textarea`. Un'app che lo adotta toglie o rinomina le proprie classi con lo stesso nome e non usa insieme un altro framework CSS che stilizza gli elementi (es. pico.css).
- **Nessun colore scritto a mano** fuori da `css/token.css`.
- **Stato mai solo colore:** icona o testo sempre accanto, e un'etichetta per lo screen reader sui pallini soli.
- **Contrasto:** testo ≥ 4,5:1 e serie dei grafici ≥ 3:1, in entrambi i temi, verificati da `npm test`.
- **Movimento ridotto:** con "Riduci movimento" attivo nel sistema, animazioni e transizioni si fermano.
- In home-ui entra solo ciò che serve, o servirà, ad almeno due app.

## 8. Sviluppo

```sh
npm install
npm test            # contrasto, token, tema, grafici, formato, anteprima
npm run lint
npm run typecheck   # tsc, più il controllo che js/*.d.ts sia aggiornato
npm run tipi        # rigenera js/*.d.ts dai commenti JSDoc dopo aver cambiato js/
npm run anteprima   # pagina di prova su http://127.0.0.1:5180/demo/
```

Ogni modifica parte da una change OpenSpec (`openspec/changes/`). Si pubblica con un nuovo tag e una voce in [CHANGELOG.md](CHANGELOG.md).
