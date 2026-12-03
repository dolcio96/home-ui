/** Contrasto WCAG 2.x tra colori esadecimali (#rgb o #rrggbb) e lettura dei token da css/token.css. */
import { readFileSync } from 'node:fs';

function canale(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

function rgb(hex: string): [number, number, number] {
  let h = hex.trim().replace(/^#/, '');
  if (h.length === 3) h = [...h].map((x) => x + x).join('');
  if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`colore non valido: ${hex}`);
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as [number, number, number];
}

export function luminanza(hex: string): number {
  const [r, g, b] = rgb(hex).map(canale) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrasto(a: string, b: string): number {
  const [l1, l2] = [luminanza(a), luminanza(b)].sort((x, y) => y - x) as [number, number];
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Tonalità in gradi (0–360) di un colore esadecimale. */
export function tonalita(hex: string): number {
  const [r, g, b] = rgb(hex).map((x) => x / 255) as [number, number, number];
  const max = Math.max(r, g, b);
  const d = max - Math.min(r, g, b);
  if (d === 0) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}

/** Distanza tra due tonalità sul cerchio (0–180). */
export const distanzaTonalita = (a: number, b: number) => Math.min(Math.abs(a - b), 360 - Math.abs(a - b));

/** Soglia WCAG AA per il testo normale. */
export const SOGLIA_TESTO = 4.5;
/** Soglia WCAG per elementi grafici (linee, barre, icone). */
export const SOGLIA_GRAFICA = 3;

export type Tema = Record<string, string>;

/** Variabili `--nome: #hex` di un blocco CSS (solo i valori esadecimali). */
export function variabiliCss(blocco: string): Tema {
  const r: Tema = {};
  for (const m of blocco.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\b/g)) r[m[1]!] = m[2]!;
  return r;
}

/** Tutte le dichiarazioni `--nome: valore` di un blocco, con il valore normalizzato negli spazi. */
export function dichiarazioniCss(blocco: string): Record<string, string> {
  const r: Record<string, string> = {};
  for (const m of blocco.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) r[m[1]!] = m[2]!.trim().replace(/\s+/g, ' ');
  return r;
}

function blocco(css: string, inizio: string): string {
  const i = css.indexOf(inizio);
  if (i < 0) throw new Error(`blocco "${inizio}" non trovato`);
  return css.slice(i, css.indexOf('}', i));
}

/**
 * I tre blocchi dei temi in token.css: chiaro su `:root, [data-theme='light']`,
 * scuro da sistema dentro `@media (prefers-color-scheme: dark)`, scuro esplicito su `[data-theme='dark']`.
 */
export function blocchiTemi(css: string): { chiaro: string; scuroSistema: string; scuro: string } {
  return {
    chiaro: blocco(css, ":root,\n[data-theme='light'] {"),
    scuroSistema: blocco(css, ":root:not([data-theme='light']) {"),
    scuro: blocco(css, "\n[data-theme='dark'] {"),
  };
}

/** token.css letto dal disco, con gli a capo normalizzati. */
export function leggiToken(): string {
  return readFileSync(new URL('../css/token.css', import.meta.url), 'utf8').replaceAll('\r\n', '\n');
}

export function temiDaCss(css: string): { chiaro: Tema; scuro: Tema } {
  const b = blocchiTemi(css);
  return { chiaro: variabiliCss(b.chiaro), scuro: variabiliCss(b.scuro) };
}
