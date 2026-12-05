import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blocchiTemi, contrasto, dichiarazioniCss, distanzaTonalita, leggiToken, SOGLIA_GRAFICA, SOGLIA_TESTO, temiDaCss, tonalita, type Tema } from './contrasto.ts';

const css = leggiToken();
const temi = temiDaCss(css);

const STATI = ['success', 'warning', 'danger'] as const;
const AREE = ['--area-home', '--area-rete', '--area-server', '--area-domotica', '--area-documenti'];
const SFONDI = ['--pagina', '--superficie', '--superficie-2'];

/** Verifica una coppia testo/sfondo in un tema, con un messaggio che dice coppia e valore. */
function almeno(tema: Tema, nomeTema: string, testo: string, sfondo: string, soglia: number) {
  assert.ok(tema[testo], `${nomeTema}: manca ${testo}`);
  assert.ok(tema[sfondo], `${nomeTema}: manca ${sfondo}`);
  const r = contrasto(tema[testo]!, tema[sfondo]!);
  assert.ok(r >= soglia, `${nomeTema}: ${testo} su ${sfondo} = ${r.toFixed(2)} (minimo ${soglia})`);
}

test('contrasto: valori di riferimento WCAG', () => {
  assert.equal(Math.round(contrasto('#000000', '#ffffff') * 10) / 10, 21);
  assert.equal(contrasto('#777', '#777'), 1);
});

test('ogni variabile esiste in entrambi i temi', () => {
  const b = blocchiTemi(css);
  const chiaro = Object.keys(dichiarazioniCss(b.chiaro));
  const scuro = Object.keys(dichiarazioniCss(b.scuro));
  for (const n of chiaro) assert.ok(scuro.includes(n), `${n} manca nel tema scuro`);
  for (const n of scuro) assert.ok(chiaro.includes(n), `${n} manca nel tema chiaro`);
});

test('i token essenziali ci sono', () => {
  for (const [nome, tema] of Object.entries(temi)) {
    for (const s of STATI) for (const n of [`--${s}`, `--${s}-bg`, `--${s}-text`, `--${s}-border`, `--on-${s}`]) assert.ok(tema[n], `${nome}: manca ${n}`);
    for (const n of ['--attesa-bg', '--attesa-text', '--attesa-border', ...AREE, ...SFONDI, '--testo', '--testo-2', '--muto', '--accento', '--su-accento']) {
      assert.ok(tema[n], `${nome}: manca ${n}`);
    }
  }
});

test('i due blocchi del tema scuro sono identici', () => {
  const b = blocchiTemi(css);
  assert.deepEqual(dichiarazioniCss(b.scuroSistema), dichiarazioniCss(b.scuro));
});

test('testo di stato sullo sfondo tenue: almeno 4.5:1', () => {
  for (const [nome, tema] of Object.entries(temi)) {
    for (const s of [...STATI, 'attesa']) almeno(tema, nome, `--${s}-text`, `--${s}-bg`, SOGLIA_TESTO);
  }
});

test('testo sopra il colore pieno di stato: almeno 4.5:1', () => {
  for (const [nome, tema] of Object.entries(temi)) {
    for (const s of STATI) almeno(tema, nome, `--on-${s}`, `--${s}`, SOGLIA_TESTO);
  }
});

test('testi e grigio su pagina e superfici: almeno 4.5:1', () => {
  for (const [nome, tema] of Object.entries(temi)) {
    for (const t of ['--testo', '--testo-2', '--muto']) for (const s of SFONDI) almeno(tema, nome, t, s, SOGLIA_TESTO);
  }
});

test('accento e colori delle aree su pagina e superfici: almeno 4.5:1', () => {
  for (const [nome, tema] of Object.entries(temi)) {
    for (const t of ['--accento', ...AREE]) for (const s of SFONDI) almeno(tema, nome, t, s, SOGLIA_TESTO);
  }
});

test("testo sopra l'accento e sopra ogni area: almeno 4.5:1", () => {
  for (const [nome, tema] of Object.entries(temi)) {
    for (const a of ['--accento', ...AREE]) almeno(tema, nome, '--su-accento', a, SOGLIA_TESTO);
  }
});

const SERIE = [1, 2, 3, 4, 5, 6].map((n) => `--serie-${n}`);
/** Distanza minima di tonalità tra una serie e un colore pieno di stato, in gradi. */
const DISTANZA_MINIMA_DA_STATO = 25;

test('serie dei grafici: sei colori in entrambi i temi', () => {
  for (const [nome, tema] of Object.entries(temi)) for (const s of SERIE) assert.ok(tema[s], `${nome}: manca ${s}`);
});

test('serie dei grafici su pagina e superfici: almeno 3:1', () => {
  for (const [nome, tema] of Object.entries(temi)) {
    for (const s of SERIE) for (const sfondo of SFONDI) almeno(tema, nome, s, sfondo, SOGLIA_GRAFICA);
  }
});

test('giallo per categoria su pagina e superfici: almeno 3:1', () => {
  for (const [nome, tema] of Object.entries(temi)) for (const sfondo of SFONDI) almeno(tema, nome, '--serie-giallo', sfondo, SOGLIA_GRAFICA);
});

test('serie dei grafici lontane dai colori di stato', () => {
  for (const [nome, tema] of Object.entries(temi)) {
    for (const s of SERIE) {
      for (const stato of STATI) {
        const d = distanzaTonalita(tonalita(tema[s]!), tonalita(tema[`--${stato}`]!));
        assert.ok(d >= DISTANZA_MINIMA_DA_STATO, `${nome}: ${s} dista ${d.toFixed(0)}° da --${stato} (minimo ${DISTANZA_MINIMA_DA_STATO}°)`);
      }
    }
  }
});
