import type { ReactNode } from 'react';

export type Tono = 'buono' | 'attenzione' | 'critico' | 'neutro' | 'info';

const icone: Record<Tono, string> = { buono: '✓', attenzione: '!', critico: '✕', neutro: '?', info: 'i' };

/** Indicatore di stato: icona + testo, mai solo colore. */
export function Stato({ tono, children }: { tono: Tono; children: ReactNode }) {
  return (
    <span className={`stato stato-${tono}`}>
      <span className="stato-icona" aria-hidden="true">
        {icone[tono]}
      </span>
      {children}
    </span>
  );
}

export function Scheda({ titolo, children, azione }: { titolo: string; children: ReactNode; azione?: ReactNode }) {
  return (
    <section className="scheda">
      <div className="scheda-testa">
        <h2>{titolo}</h2>
        {azione}
      </div>
      {children}
    </section>
  );
}

/** In attesa dei dati: righe "scheletro" che pulsano (ferme con movimento ridotto). In caso di errore, il messaggio. */
export function Caricamento({ errore, righe = 3 }: { errore?: Error | null; righe?: number }) {
  if (errore) return <p className="nota errore">Errore: {errore.message}</p>;
  return (
    <div className="scheletro" aria-busy="true">
      <span className="nascosto">Caricamento…</span>
      {Array.from({ length: righe }, (_, i) => (
        <span key={i} className="scheletro-riga" style={{ width: `${[92, 70, 82, 60, 76][i % 5]}%` }} aria-hidden="true" />
      ))}
    </div>
  );
}
