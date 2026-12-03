import type { ComponentType, ReactNode } from 'react';
import { IconaAvviso, IconaErrore, IconaOk } from './Icone.tsx';

/** Stato con il suo colore: success (verde), warning (ambra), danger (rosso), attesa (grigio: in attesa o sconosciuto). */
export type Status = 'success' | 'warning' | 'danger' | 'attesa';

/** Testo predefinito di ogni stato: il colore non è mai l'unico indizio. */
export const TESTI_STATO: Record<Status, string> = {
  success: 'Online',
  warning: 'Degradato',
  danger: 'Offline',
  attesa: 'In attesa',
};

/** In attesa non ha icona: basta il testo, sempre presente. */
const ICONE: Record<Status, ComponentType<{ dimensione?: number }> | null> = {
  success: IconaOk,
  warning: IconaAvviso,
  danger: IconaErrore,
  attesa: null,
};

/**
 * Pallino colorato per lo stato di un dispositivo.
 * Da solo è annunciato dagli screen reader con `etichetta` (predefinita: il testo dello stato);
 * con `children` il testo è visibile accanto al pallino.
 */
export function StatusDot({ status, etichetta, children }: { status: Status; etichetta?: string; children?: ReactNode }) {
  if (children !== undefined) {
    return (
      <span className="status-dot-con-testo">
        <span className={`status-dot status-dot--${status}`} aria-hidden="true" />
        {children}
      </span>
    );
  }
  return <span className={`status-dot status-dot--${status}`} role="img" aria-label={etichetta ?? TESTI_STATO[status]} />;
}

/** Etichetta con sfondo tenue, testo e bordo dello stato, più l'icona. */
export function StatusBadge({ status, children }: { status: Status; children?: ReactNode }) {
  const Icona = ICONE[status];
  return (
    <span className={`status-badge status-badge--${status}`}>
      {Icona && <Icona dimensione={14} />}
      {children ?? TESTI_STATO[status]}
    </span>
  );
}

/** Riga di avviso con icona, titolo e messaggio opzionale. Gli avvisi "danger" vengono annunciati subito. */
export function Alert({ status, titolo, children }: { status: Status; titolo: ReactNode; children?: ReactNode }) {
  const Icona = ICONE[status];
  return (
    <div className={`alert alert--${status}`} role={status === 'danger' ? 'alert' : 'status'}>
      {Icona && <Icona dimensione={20} />}
      <div className="alert-testo">
        <p className="alert-titolo">{titolo}</p>
        {children && <p className="alert-messaggio">{children}</p>}
      </div>
    </div>
  );
}
