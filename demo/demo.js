// Pagina di prova: collega il pulsante del tema e rende interattivi i componenti di esempio.
import { collegaPulsanteTema } from '../js/tema.js';
import { disegnaGrafici } from './demo-grafici.js';

const $ = (/** @type {string} */ s) => /** @type {HTMLElement} */ (document.querySelector(s));

// Tema
collegaPulsanteTema($('#pulsante-tema'));

// Aree: l'area scelta diventa quella del guscio (accento e stanghetta del titolo cambiano colore)
function mostraArea() {
  const area = location.hash.replace('#', '');
  const voci = /** @type {NodeListOf<HTMLAnchorElement>} */ (document.querySelectorAll('.barra-aree a[data-area]'));
  if (![...voci].some((a) => a.dataset.area === area)) return;
  $('#guscio').dataset.area = area;
  for (const a of voci) {
    if (a.dataset.area === area) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
}
addEventListener('hashchange', mostraArea);
mostraArea();

// Elenco comprimibile
const altro = $('#elenco-altro');
altro.addEventListener('click', () => {
  const aperto = altro.getAttribute('aria-expanded') !== 'true';
  altro.setAttribute('aria-expanded', String(aperto));
  for (const li of document.querySelectorAll('#elenco-demo li:nth-child(n+4)')) /** @type {HTMLElement} */ (li).hidden = !aperto;
  altro.textContent = aperto ? 'Mostra meno' : 'Mostra tutti (5 dispositivi)';
});

// Selettore a segmenti
for (const gruppo of document.querySelectorAll('.selettore')) {
  gruppo.addEventListener('click', (e) => {
    const b = /** @type {HTMLElement} */ (e.target).closest('button');
    if (!b) return;
    for (const x of gruppo.querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b));
  });
}

// Modulo e finestra di conferma
$('#modulo-demo').addEventListener('submit', (e) => e.preventDefault());
$('#apri-conferma').addEventListener('click', () => /** @type {HTMLDialogElement} */ ($('#conferma')).showModal());

// Campioni di colore nei due riquadri dei temi
const GRUPPI = {
  Base: ['--pagina', '--superficie', '--superficie-2', '--bordo', '--testo', '--testo-2', '--muto', '--accento'],
  Stato: ['--success', '--success-bg', '--warning', '--warning-bg', '--danger', '--danger-bg', '--attesa-bg', '--attesa-text'],
  Aree: ['--area-home', '--area-rete', '--area-server', '--area-domotica', '--area-documenti'],
  Serie: ['--serie-1', '--serie-2', '--serie-3', '--serie-4', '--serie-5', '--serie-6', '--serie-giallo'],
};
for (const contenitore of document.querySelectorAll('.demo-colori')) {
  for (const [titolo, nomi] of Object.entries(GRUPPI)) {
    const gruppo = document.createElement('div');
    gruppo.className = 'demo-gruppo';
    const h = document.createElement('h3');
    h.textContent = titolo;
    const campioni = document.createElement('div');
    campioni.className = 'demo-campioni';
    for (const nome of nomi) {
      const c = document.createElement('span');
      c.className = 'demo-campione';
      const i = document.createElement('i');
      i.style.background = `var(${nome})`;
      const t = document.createElement('span');
      t.textContent = nome.slice(2);
      c.append(i, t);
      campioni.append(c);
    }
    gruppo.append(h, campioni);
    contenitore.append(gruppo);
  }
}

disegnaGrafici();
