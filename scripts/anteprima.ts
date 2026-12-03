/**
 * Anteprima della pagina di prova: server statico solo su 127.0.0.1.
 * Uso: npm run anteprima  →  http://127.0.0.1:5180/demo/
 *
 * Imposta la stessa regola delle app (script solo dalla pagina stessa), così la demo
 * verifica che home-ui funzioni senza script inline. Serve solo file dentro il repository.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const RADICE = resolve(fileURLToPath(new URL('..', import.meta.url)));
const PORTA = Number(process.env.PORTA ?? 5180);

const TIPI: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

/** Percorso sul disco per un indirizzo, oppure null se esce dal repository o tocca cartelle escluse. */
export function percorsoSicuro(radice: string, indirizzo: string): string | null {
  let p: string;
  try {
    p = decodeURIComponent(new URL(indirizzo, 'http://x').pathname);
  } catch {
    return null;
  }
  if (p.includes('\0')) return null;
  const pieno = resolve(join(radice, p));
  if (pieno !== radice && !pieno.startsWith(radice + sep)) return null;
  const relativo = pieno.slice(radice.length + 1).split(sep);
  if (relativo.some((parte) => parte.startsWith('.') || parte === 'node_modules')) return null;
  return pieno;
}

async function rispondi(indirizzo: string): Promise<{ stato: number; tipo: string; corpo: Buffer | string; posizione?: string }> {
  if (indirizzo === '/' || indirizzo === '/demo') return { stato: 302, tipo: 'text/plain', corpo: '', posizione: '/demo/' };
  let file = percorsoSicuro(RADICE, indirizzo);
  if (!file) return { stato: 404, tipo: 'text/plain; charset=utf-8', corpo: 'Non trovato' };
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    return { stato: 200, tipo: TIPI[extname(file)] ?? 'application/octet-stream', corpo: await readFile(file) };
  } catch {
    return { stato: 404, tipo: 'text/plain; charset=utf-8', corpo: 'Non trovato' };
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  createServer(async (req, res) => {
    const r = await rispondi(req.url ?? '/');
    res.writeHead(r.stato, {
      'Content-Type': r.tipo,
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:",
      'Cache-Control': 'no-store',
      ...(r.posizione ? { Location: r.posizione } : {}),
    });
    res.end(r.corpo);
  }).listen(PORTA, '127.0.0.1', () => {
    console.log(`Pagina di prova: http://127.0.0.1:${PORTA}/demo/`);
  });
}
