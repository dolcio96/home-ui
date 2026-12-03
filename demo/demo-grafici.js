// Pagina di prova: sezione Grafici. Dati inventati.
// - grafici SVG con le classi di home-ui (cambiano tema da soli, via CSS);
// - un grafico "alla Chart.js": colori letti con coloriGrafici() e scritti negli attributi,
//   ridisegnato con quandoCambiaTema(), come farà una libreria che disegna su canvas.
import { coloriGrafici, quandoCambiaTema } from '../js/grafici.js';
import { formatoOra, formatoValore } from '../js/formato.js';

const NS = 'http://www.w3.org/2000/svg';

/**
 * @param {string} tag
 * @param {Record<string, string | number>} [attributi]
 * @param {(Node | string)[]} [figli]
 */
function el(tag, attributi = {}, figli = []) {
  const svg = ['svg', 'path', 'line', 'rect', 'circle', 'text', 'g', 'pattern', 'defs', 'linearGradient', 'stop', 'title'].includes(tag);
  const e = svg ? document.createElementNS(NS, tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attributi)) e.setAttribute(k, String(v));
  e.append(...figli);
  return e;
}

/** Scheda di home-ui con titolo e contenuto. @param {string} titolo @param {Node[]} figli */
const scheda = (titolo, figli) => el('section', { class: 'scheda' }, [el('div', { class: 'scheda-testa' }, [el('h2', {}, [titolo])]), ...figli]);

// ------------------------------------------------------------------ Grafico temporale (una serie)
const ORA = new Date(2026, 11, 3, 12, 0).getTime();
const PASSO = 10 * 60_000;
const PUNTI = Array.from({ length: 36 }, (_, i) => {
  const ts = ORA - (35 - i) * PASSO;
  const buco = i >= 20 && i <= 23; // raccolta ferma: niente dati
  return { ts, valore: buco ? null : Math.round(16 + 6 * Math.sin(i / 4) + (i === 12 ? 40 : 0)) };
});
const BANDA = { inizio: ORA - 24 * PASSO, fine: ORA - 22.5 * PASSO };

function graficoTemporale() {
  const L = 640, A = 220, M = { s: 40, d: 12, su: 12, giu: 28 };
  const w = L - M.s - M.d, h = A - M.su - M.giu;
  const da = PUNTI[0]?.ts ?? ORA, a = ORA;
  const x = (/** @type {number} */ t) => M.s + ((t - da) / (a - da)) * w;
  const y = (/** @type {number} */ v) => M.su + h - (v / 60) * h;
  const svg = el('svg', { viewBox: `0 0 ${L} ${A}`, width: '100%', role: 'img', 'aria-label': `Latenza nelle ultime 6 ore, ${PUNTI.filter((p) => p.valore !== null).length} punti, 1 evento, 1 periodo senza dati` });
  svg.append(el('defs', {}, [el('pattern', { id: 'buco-demo', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, [el('rect', { width: 6, height: 6, class: 'buco-fondo' }), el('line', { x1: 0, y1: 0, x2: 0, y2: 6, class: 'buco-righe' })])]));
  for (const t of [0, 20, 40, 60]) {
    svg.append(el('line', { x1: M.s, x2: M.s + w, y1: y(t), y2: y(t), class: t === 0 ? 'asse' : 'griglia-linea' }));
    svg.append(el('text', { x: M.s - 6, y: y(t), class: 'etichetta-asse', 'text-anchor': 'end', 'dominant-baseline': 'middle' }, [String(t)]));
  }
  for (let t = da; t <= a; t += 6 * PASSO) svg.append(el('text', { x: x(t), y: A - 8, class: 'etichetta-asse', 'text-anchor': 'middle' }, [formatoOra(t)]));
  const buchi = PUNTI.filter((p) => p.valore === null);
  const b0 = buchi[0], b1 = buchi.at(-1);
  if (b0 && b1) svg.append(el('rect', { x: x(b0.ts - PASSO / 2), width: x(b1.ts + PASSO / 2) - x(b0.ts - PASSO / 2), y: M.su, height: h, fill: 'url(#buco-demo)' }));
  svg.append(el('rect', { x: x(BANDA.inizio), width: x(BANDA.fine) - x(BANDA.inizio), y: M.su, height: h, class: 'grafico-banda' }));
  let d = '';
  let inTratto = false;
  for (const p of PUNTI) {
    if (p.valore === null) {
      inTratto = false;
      continue;
    }
    d += `${inTratto ? 'L' : 'M'}${x(p.ts).toFixed(1)},${y(p.valore).toFixed(1)}`;
    inTratto = true;
  }
  svg.append(el('path', { d, class: 'grafico-linea' }));
  const picco = PUNTI[12];
  if (picco?.valore != null) svg.append(el('circle', { cx: x(picco.ts), cy: y(picco.valore), r: 4, class: 'grafico-punto' }));

  const legenda = el('div', { class: 'legenda', 'aria-hidden': 'true' }, [
    el('span', {}, [el('i', { class: 'campione campione-banda' }), 'Interruzione']),
    el('span', {}, [el('i', { class: 'campione campione-buco' }), 'Nessun dato']),
  ]);
  const righe = PUNTI.map((p) => el('tr', {}, [el('td', {}, [formatoOra(p.ts)]), el('td', { class: 'numero' }, [p.valore === null ? '—' : `${p.valore} ms`])]));
  const tabella = el('details', { class: 'tabella-dati' }, [
    el('summary', {}, ['Tabella dei dati']),
    el('div', { class: 'scorri' }, [el('table', {}, [el('thead', {}, [el('tr', {}, [el('th', {}, ['Ora']), el('th', {}, ['Latenza'])])]), el('tbody', {}, righe)])]),
  ]);
  return scheda('Grafico temporale', [el('div', { class: 'grafico' }, [legenda, svg, tabella])]);
}

// ------------------------------------------------------------------ Uptime, quadrante, andamento
function uptime() {
  const righe = [
    { nome: 'Internet', stati: Array.from({ length: 48 }, (_, i) => (i === 30 ? 'giu' : i === 31 ? 'disturbo' : 'ok')), percentuale: '99,1%' },
    { nome: 'Stampante', stati: Array.from({ length: 48 }, (_, i) => (i < 6 ? 'nessun-dato' : i > 40 ? 'giu' : 'ok')), percentuale: '84%', bassa: true },
  ];
  const contenitore = el('div', { class: 'uptime' });
  for (const r of righe) {
    contenitore.append(
      el('div', { class: 'uptime-riga' }, [
        el('div', { class: 'uptime-testa' }, [el('span', { class: 'uptime-nome' }, [r.nome]), el('span', { class: `uptime-percentuale numero${r.bassa ? ' uptime-percentuale--bassa' : ''}` }, [r.percentuale])]),
        el('div', { class: 'uptime-barre', role: 'img', 'aria-label': `${r.nome}: ${r.percentuale} disponibile nelle ultime 24 ore` }, r.stati.map((s) => el('span', { class: `uptime-barra uptime-barra--${s}` }))),
      ]),
    );
  }
  contenitore.append(
    el('div', { class: 'uptime-scala nota', 'aria-hidden': 'true' }, [
      el('span', {}, ['24 ore fa']),
      el('span', { class: 'uptime-legenda' }, [el('i', { class: 'uptime-barra--ok' }), ' ok ', el('i', { class: 'uptime-barra--disturbo' }), ' disturbi ', el('i', { class: 'uptime-barra--giu' }), ' giù ', el('i', { class: 'uptime-barra--nessun-dato' }), ' nessun dato']),
      el('span', {}, ['adesso']),
    ]),
  );
  return scheda('Barre di uptime', [contenitore]);
}

/** Quadrante: stesso disegno del componente React, con massimo, unità ed etichetta. */
function quadrante(valore = 23, massimo = 100, unita = '%', etichetta = 'CPU') {
  const R = 70, CX = 90, CY = 88, INIZIO = 150, AMPIEZZA = 240;
  const punto = (/** @type {number} */ g, r = R) => [CX + r * Math.cos((g * Math.PI) / 180), CY + r * Math.sin((g * Math.PI) / 180)];
  const arco = () => {
    const [x1, y1] = punto(INIZIO), [x2, y2] = punto(INIZIO + AMPIEZZA);
    return `M ${x1} ${y1} A ${R} ${R} 0 1 1 ${x2} ${y2}`;
  };
  const lunghezza = (AMPIEZZA / 360) * 2 * Math.PI * R;
  const frazione = Math.min(valore, massimo) / massimo;
  const svg = el('svg', { viewBox: '0 0 180 150', role: 'img', 'aria-label': `${etichetta}: ${formatoValore(valore)} ${unita}` }, [
    el('path', { d: arco(), class: 'quadrante-fondo', fill: 'none', 'stroke-width': 14, 'stroke-linecap': 'round' }),
    el('path', { d: arco(), class: 'quadrante-valore', fill: 'none', 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-dasharray': lunghezza, 'stroke-dashoffset': lunghezza * (1 - Math.max(frazione, 0.02)) }),
    el('text', { x: CX, y: CY + 10, class: 'quadrante-numero', 'text-anchor': 'middle', 'dominant-baseline': 'middle' }, [formatoValore(valore)]),
    el('text', { x: CX, y: CY + 34, class: 'quadrante-unita', 'text-anchor': 'middle' }, [`${unita} ${etichetta}`]),
  ]);
  return scheda('Quadrante', [
    el('div', { class: 'quadrante-scheda', 'data-area': 'server' }, [el('div', { class: 'quadrante' }, [svg]), el('div', { class: 'quadrante-info' }, [el('p', { class: 'grande' }, ['Carico basso']), el('p', { class: 'nota' }, ['Media degli ultimi 5 minuti.'])])]),
  ]);
}

/** Andamento (stesso disegno del componente React) nello spazio dell'indicatore in cima alla pagina. */
function andamento() {
  const svg = document.getElementById('andamento-demo');
  if (!svg) return;
  const valori = [18, 17, 19, 22, 24, 21, 18, 16, 15, 17, 19, 18, null, null, 17, 16, 18, 20];
  const validi = /** @type {number[]} */ (valori.filter((v) => v !== null));
  const max = Math.max(...validi), min = Math.min(...validi), amp = max - min || 1;
  const x = (/** @type {number} */ i) => (i / (valori.length - 1)) * 120;
  const y = (/** @type {number} */ v) => 33 - ((v - min) / amp) * 28;
  let d = '';
  let prima = true;
  valori.forEach((v, i) => {
    if (v === null) return void (prima = true);
    d += `${prima ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
    prima = false;
  });
  svg.append(el('path', { d, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }));
}

// ------------------------------------------------------------------ Più serie, colori letti dal CSS
const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu'];
const VOCI = ['Netto', 'Fisco', 'Contributi', 'Rimborsi', 'Aggiuntive', 'Altre'];
const DATI = MESI.map((_, m) => [1800 + m * 20, 520 + (m % 2) * 40, 310, 60 + m * 10, m === 5 ? 400 : 90, 40]);
/** Per le linee: sei serie con andamenti diversi sulla stessa scala (es. ore di ferie, permessi...). */
const LINEE = VOCI.map((_, s) => MESI.map((_, m) => Math.round(50 + 35 * Math.sin((m + s * 1.3) / 1.6) + s * 8)));

/** Barre impilate e linee con le sei serie, colori scritti negli attributi come farebbe Chart.js. */
function piuSerie() {
  const contenitore = el('div');
  const contatore = el('p', { class: 'nota', role: 'status' });
  let ridisegni = 0;
  const disegna = () => {
    const c = coloriGrafici();
    ridisegni++;
    contatore.textContent = `Colori letti con coloriGrafici(): ridisegnato ${ridisegni} ${ridisegni === 1 ? 'volta' : 'volte'}.`;
    contenitore.replaceChildren(barreImpilate(c), linee(c));
  };
  disegna();
  quandoCambiaTema(disegna);
  const legenda = el('div', { class: 'legenda' }, VOCI.map((v, i) => el('span', {}, [el('i', { class: `campione serie-${i + 1}` }), v])));
  return scheda('Più serie (colori letti dal CSS)', [legenda, contenitore, contatore]);
}

/** @param {import('../js/grafici.js').ColoriGrafici} c */
function barreImpilate(c) {
  const L = 640, A = 220, M = { s: 48, d: 12, su: 12, giu: 28 };
  const w = L - M.s - M.d, h = A - M.su - M.giu, max = 3200;
  const y = (/** @type {number} */ v) => M.su + h - (v / max) * h;
  const svg = el('svg', { viewBox: `0 0 ${L} ${A}`, width: '100%', role: 'img', 'aria-label': 'Composizione mensile in sei voci, da gennaio a giugno' });
  for (const t of [0, 1000, 2000, 3000]) {
    svg.append(el('line', { x1: M.s, x2: M.s + w, y1: y(t), y2: y(t), stroke: t === 0 ? c.asse : c.griglia }));
    svg.append(el('text', { x: M.s - 6, y: y(t), fill: c.testo, 'font-size': 11, 'text-anchor': 'end', 'dominant-baseline': 'middle' }, [t.toLocaleString('it-IT')]));
  }
  const passo = w / MESI.length, larghezza = passo * 0.56;
  DATI.forEach((valori, m) => {
    let base = 0;
    const x0 = M.s + m * passo + (passo - larghezza) / 2;
    valori.forEach((v, s) => {
      svg.append(el('rect', { x: x0, width: larghezza, y: y(base + v), height: y(base) - y(base + v), rx: 2, fill: c.serie[s] ?? c.accento, stroke: c.superficie, 'stroke-width': 2, 'paint-order': 'stroke' }, [el('title', {}, [`${MESI[m]} · ${VOCI[s]}: ${v} €`])]));
      base += v;
    });
    svg.append(el('text', { x: x0 + larghezza / 2, y: A - 8, fill: c.testo, 'font-size': 11, 'text-anchor': 'middle' }, [MESI[m] ?? '']));
  });
  return svg;
}

/** @param {import('../js/grafici.js').ColoriGrafici} c */
function linee(c) {
  const L = 640, A = 200, M = { s: 48, d: 12, su: 12, giu: 28 };
  const w = L - M.s - M.d, h = A - M.su - M.giu, max = 150;
  const x = (/** @type {number} */ m) => M.s + (m / (MESI.length - 1)) * w;
  const y = (/** @type {number} */ v) => M.su + h - (Math.min(v, max) / max) * h;
  const svg = el('svg', { viewBox: `0 0 ${L} ${A}`, width: '100%', role: 'img', 'aria-label': 'Andamento mensile delle sei voci, da gennaio a giugno' });
  for (const t of [0, 50, 100, 150]) svg.append(el('line', { x1: M.s, x2: M.s + w, y1: y(t), y2: y(t), stroke: t === 0 ? c.asse : c.griglia }));
  VOCI.forEach((_, s) => {
    const d = (LINEE[s] ?? []).map((v, m) => `${m ? 'L' : 'M'}${x(m).toFixed(1)},${y(v).toFixed(1)}`).join('');
    svg.append(el('path', { d, fill: 'none', stroke: c.serie[s] ?? c.accento, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
  });
  MESI.forEach((mese, m) => svg.append(el('text', { x: x(m), y: A - 8, fill: c.testo, 'font-size': 11, 'text-anchor': 'middle' }, [mese])));
  return svg;
}

export function disegnaGrafici() {
  const sezione = document.getElementById('sezione-grafici');
  if (!sezione) return;
  andamento();
  sezione.append(
    graficoTemporale(),
    el('div', { class: 'griglia griglia-due' }, [uptime(), quadrante()]),
    piuSerie(),
  );
}
