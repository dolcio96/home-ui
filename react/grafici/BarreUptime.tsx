import type { CSSProperties } from 'react';
import { formatoOra } from '../../js/formato.js';

/** Stato di un intervallo di tempo. */
export type StatoBarra = 'ok' | 'disturbo' | 'giu' | 'nessun-dato';

export interface BarraUptime {
  /** Inizio dell'intervallo (ms). */
  inizio: number;
  stato: StatoBarra;
  /** Minuti fuori servizio nell'intervallo, se noti. */
  minutiGiu?: number;
}

export interface RigaUptime {
  id: string;
  nome: string;
  /** Percentuale di disponibilità; null se non ci sono dati. */
  percentuale: number | null;
  barre: BarraUptime[];
}

export interface PropsBarreUptime {
  righe: RigaUptime[];
  /** Durata di ogni barra (ms). */
  passoMs: number;
  /** Testo all'inizio della scala, es. "24 ore fa". */
  inizioScala?: string;
  /** Sotto questa percentuale il numero è mostrato come "attenzione". */
  sogliaBassa?: number;
  /** Spiegazione degli intervalli senza dati nel suggerimento. */
  motivoNessunDato?: string;
}

const TESTO_BARRA: Record<StatoBarra, string> = {
  ok: 'funzionante',
  disturbo: 'disturbato',
  giu: 'fuori servizio',
  'nessun-dato': 'nessun dato',
};

function descrizione(r: RigaUptime, periodo: string): string {
  const problemi = r.barre.filter((b) => b.stato === 'disturbo' || b.stato === 'giu');
  const percentuale = r.percentuale === null ? 'nessun dato' : `${r.percentuale.toLocaleString('it-IT')}% disponibile`;
  return `${r.nome}: ${percentuale}${periodo ? ` ${periodo}` : ''}${problemi.length ? `, ${problemi.length} intervalli con problemi` : ', nessun problema'}`;
}

/**
 * Barre di uptime stile "status page": una riga per servizio, una barra per intervallo.
 * Riceve i dati dall'app, non li carica. Le barre sono colorate per stato e la riga è descritta a parole.
 */
export function BarreUptime({ righe, passoMs, inizioScala = '24 ore fa', sogliaBassa = 99, motivoNessunDato }: PropsBarreUptime) {
  const periodo = inizioScala.endsWith(' fa') ? `nelle ultime ${inizioScala.slice(0, -3)}` : '';
  return (
    <div className="uptime">
      {righe.map((r) => (
        <div className="uptime-riga" key={r.id}>
          <div className="uptime-testa">
            <span className="uptime-nome">{r.nome}</span>
            <span className={`uptime-percentuale numero${r.percentuale !== null && r.percentuale < sogliaBassa ? ' uptime-percentuale--bassa' : ''}`}>
              {r.percentuale === null ? '—' : `${r.percentuale.toLocaleString('it-IT', { maximumFractionDigits: 1 })}%`}
            </span>
          </div>
          <div className="uptime-barre" role="img" aria-label={descrizione(r, periodo)} style={{ '--uptime-barre': r.barre.length } as CSSProperties}>
            {r.barre.map((b) => (
              <span
                key={b.inizio}
                className={`uptime-barra uptime-barra--${b.stato}`}
                title={`${formatoOra(b.inizio)}–${formatoOra(b.inizio + passoMs)}: ${TESTO_BARRA[b.stato]}${b.stato === 'nessun-dato' && motivoNessunDato ? ` (${motivoNessunDato})` : ''}${b.minutiGiu ? ` (${b.minutiGiu} min)` : ''}`}
              />
            ))}
          </div>
        </div>
      ))}
      <div className="uptime-scala nota" aria-hidden="true">
        <span>{inizioScala}</span>
        <span className="uptime-legenda">
          <i className="uptime-barra--ok" /> ok <i className="uptime-barra--disturbo" /> disturbi <i className="uptime-barra--giu" /> giù <i className="uptime-barra--nessun-dato" /> nessun dato
        </span>
        <span>adesso</span>
      </div>
    </div>
  );
}
