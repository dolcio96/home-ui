/**
 * Tipi dei moduli senza React (js/*.d.ts), generati dai commenti JSDoc.
 * Uso: npm run tipi            → rigenera i .d.ts accanto ai .js
 *      node scripts/tipi.ts --verifica  → errore se i .d.ts pubblicati non corrispondono
 * La generazione controlla anche i .js con i loro JSDoc (checkJs).
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RADICE = fileURLToPath(new URL('..', import.meta.url));
const MODULI = ['tema', 'formato', 'grafici'];
const INTESTAZIONE = '// Generato da `npm run tipi` dai commenti JSDoc di js/*.js: non modificare a mano.\n';

const verifica = process.argv.includes('--verifica');
const uscita = mkdtempSync(join(tmpdir(), 'home-ui-tipi-'));
try {
  const tsc = join(RADICE, 'node_modules', 'typescript', 'bin', 'tsc');
  try {
    execFileSync(process.execPath, [tsc, '-p', join(RADICE, 'tsconfig.tipi.json'), '--outDir', uscita], { stdio: 'inherit' });
  } catch {
    console.error('tipi: errori nei commenti JSDoc di js/ (vedi sopra)');
    process.exit(1);
  }
  const diversi: string[] = [];
  for (const m of MODULI) {
    const generato = INTESTAZIONE + readFileSync(join(uscita, `${m}.d.ts`), 'utf8').replaceAll('\r\n', '\n');
    const pubblicato = join(RADICE, 'js', `${m}.d.ts`);
    if (verifica) {
      const attuale = existsSync(pubblicato) ? readFileSync(pubblicato, 'utf8').replaceAll('\r\n', '\n') : '';
      if (attuale !== generato) diversi.push(`js/${m}.d.ts`);
    } else writeFileSync(pubblicato, generato);
  }
  if (diversi.length) {
    console.error(`tipi non aggiornati: ${diversi.join(', ')}. Eseguire npm run tipi.`);
    process.exit(1);
  }
  console.log(verifica ? 'tipi aggiornati' : `tipi scritti: ${MODULI.map((m) => `js/${m}.d.ts`).join(', ')}`);
} finally {
  rmSync(uscita, { recursive: true, force: true });
}
