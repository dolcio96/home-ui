import { useId, useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { formatoGiorno, formatoGiornoOra, formatoOra } from '../../js/formato.js';

const ALTEZZA = 220;
const M = { sopra: 12, destra: 12, sotto: 28, sinistra: 56 };

function scalaBella(max: number, minimo: number): number[] {
  const grezzo = Math.max(max, minimo) / 4;
  const pot = 10 ** Math.floor(Math.log10(grezzo));
  const passo = [1, 2, 2.5, 5, 10].map((m) => m * pot).find((p) => p >= grezzo)!;
  return Array.from({ length: 5 }, (_, i) => Math.round(i * passo * 1000) / 1000);
}

function tacchetteTempo(da: number, a: number, quante: number): number[] {
  const passi = [5, 10, 15, 30, 60, 120, 180, 360, 720, 1440, 2880, 10080].map((m) => m * 60_000);
  const passo = passi.find((p) => (a - da) / p <= quante) ?? passi.at(-1)!;
  const offset = new Date().getTimezoneOffset() * 60_000;
  const t: number[] = [];
  for (let x = Math.ceil((da - offset) / passo) * passo + offset; x <= a; x += passo) t.push(x);
  return t;
}

export interface Banda {
  chiave: string;
  inizio: number;
  fine: number | null;
  /** Righe del suggerimento al passaggio del mouse (la prima è il titolo). */
  righe: string[];
}

export interface Colonna<P> {
  titolo: string;
  valore: (p: P) => string;
  numero?: boolean;
}

export interface PropsGrafico<P extends { ts: number }> {
  da: number;
  a: number;
  passoMs: number;
  punti: P[];
  valore: (p: P) => number | null;
  /** Unità mostrata sull'asse verticale. */
  unita: string;
  /** Valore massimo minimo della scala, per non ingrandire variazioni piccole. */
  scalaMinima?: number;
  buchi: { inizio: number; fine: number }[];
  bande: Banda[];
  etichettaBande: string;
  descrizione: string;
  righePunto: (p: P) => string[];
  /** Spiegazione dei periodi senza dati nel suggerimento (es. "servizio fermo o PC spento"). */
  motivoBuchi?: string;
  colonne: Colonna<P>[];
}

/** Grafico di una sola serie nel tempo, con periodi "nessun dato" tratteggiati e bande di eventi (es. interruzioni). */
export function GraficoTemporale<P extends { ts: number }>(props: PropsGrafico<P>) {
  const { da, a, passoMs, punti, valore, unita, buchi, bande } = props;
  const idTratteggio = useId();
  const contenitore = useRef<HTMLDivElement>(null);
  const [larghezza, setLarghezza] = useState(600);
  const [cursore, setCursore] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = contenitore.current;
    if (!el) return;
    const misura = (w: number) => setLarghezza(Math.max(280, Math.floor(w)));
    misura(el.clientWidth);
    const ro = new ResizeObserver(([e]) => misura(e!.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const conDati = useMemo(() => punti.filter((p) => valore(p) !== null), [punti, valore]);
  const yTacche = scalaBella(Math.max(0, ...conDati.map((p) => valore(p)!)), props.scalaMinima ?? 10);
  const yMax = yTacche.at(-1)!;
  const w = larghezza - M.sinistra - M.destra;
  const h = ALTEZZA - M.sopra - M.sotto;
  const x = (t: number) => M.sinistra + ((t - da) / (a - da)) * w;
  const y = (v: number) => M.sopra + h - (v / yMax) * h;
  const centro = (ts: number) => ts + passoMs / 2;

  // La linea si interrompe dove mancano dati.
  let d = '';
  let precedente: number | null = null;
  for (const p of punti) {
    const v = valore(p);
    if (v === null) {
      precedente = null;
      continue;
    }
    const continua = precedente !== null && p.ts - precedente <= passoMs * 1.5;
    d += `${continua ? 'L' : 'M'}${x(centro(p.ts)).toFixed(1)},${y(v).toFixed(1)}`;
    precedente = p.ts;
  }

  const giornaliero = a - da > 2 * 86_400_000;
  const xTacche = tacchetteTempo(da, a, Math.max(2, Math.floor(w / 90)));
  const puntoVicino =
    cursore === null
      ? null
      : conDati.reduce<P | null>((best, p) => (!best || Math.abs(centro(p.ts) - cursore) < Math.abs(centro(best.ts) - cursore) ? p : best), null);
  const buco = cursore === null ? null : buchi.find((b) => cursore >= b.inizio && cursore <= b.fine);
  const banda = cursore === null ? null : bande.find((b) => cursore >= b.inizio && cursore <= (b.fine ?? a));

  function muovi(e: PointerEvent<SVGSVGElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - r.left;
    if (px < M.sinistra || px > M.sinistra + w) return setCursore(null);
    setCursore(da + ((px - M.sinistra) / w) * (a - da));
  }

  const righe = banda ? banda.righe : buco
    ? ['Nessun dato', `${formatoGiornoOra(buco.inizio)} – ${formatoGiornoOra(buco.fine)}`, props.motivoBuchi ?? 'dati non raccolti']
    : puntoVicino ? [formatoGiornoOra(puntoVicino.ts), ...props.righePunto(puntoVicino)] : null;

  return (
    <div className="grafico" ref={contenitore}>
      <div className="legenda" aria-hidden="true">
        <span><i className="campione campione-banda" />{props.etichettaBande}</span>
        <span><i className="campione campione-buco" />Nessun dato</span>
      </div>
      <svg
        width={larghezza}
        height={ALTEZZA}
        role="img"
        aria-label={`${props.descrizione}, ${conDati.length} punti, ${bande.length} eventi, ${buchi.length} periodi senza dati`}
        onPointerMove={muovi}
        onPointerLeave={() => setCursore(null)}
      >
        <defs>
          <pattern id={idTratteggio} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" className="buco-fondo" />
            <line x1="0" y1="0" x2="0" y2="6" className="buco-righe" />
          </pattern>
        </defs>
        {yTacche.map((t) => (
          <g key={t}>
            <line x1={M.sinistra} x2={M.sinistra + w} y1={y(t)} y2={y(t)} className={t === 0 ? 'asse' : 'griglia-linea'} />
            <text x={M.sinistra - 6} y={y(t)} className="etichetta-asse" textAnchor="end" dominantBaseline="middle">
              {t.toLocaleString('it-IT')} {unita}
            </text>
          </g>
        ))}
        {xTacche.map((t) => (
          <text key={t} x={x(t)} y={ALTEZZA - 8} className="etichetta-asse" textAnchor="middle">
            {giornaliero ? formatoGiorno(t) : formatoOra(t)}
          </text>
        ))}
        {buchi.map((b) => (
          <rect key={`b${b.inizio}`} x={x(b.inizio)} width={Math.max(1, x(b.fine) - x(b.inizio))} y={M.sopra} height={h} fill={`url(#${idTratteggio})`} />
        ))}
        {bande.map((b) => {
          const x0 = x(Math.max(b.inizio, da));
          return <rect key={b.chiave} x={x0} width={Math.max(2, x(Math.min(b.fine ?? a, a)) - x0)} y={M.sopra} height={h} className="grafico-banda" />;
        })}
        <path d={d} className="grafico-linea" />
        {cursore !== null && (
          <g pointerEvents="none">
            <line x1={x(cursore)} x2={x(cursore)} y1={M.sopra} y2={M.sopra + h} className="mirino" />
            {puntoVicino && !buco && <circle cx={x(centro(puntoVicino.ts))} cy={y(valore(puntoVicino)!)} r={4} className="grafico-punto" />}
          </g>
        )}
      </svg>
      {cursore !== null && righe && (
        <div className="tooltip" style={{ left: Math.min(Math.max(x(cursore) - 90, 0), larghezza - 180) }} role="status">
          <strong>{righe[0]}</strong>
          {righe.slice(1).map((r) => <div key={r}>{r}</div>)}
        </div>
      )}
      <details className="tabella-dati">
        <summary>Mostra i dati in tabella</summary>
        <div className="scorri">
          <table>
            <thead>
              <tr>
                <th>Ora</th>
                {props.colonne.map((c) => <th key={c.titolo}>{c.titolo}</th>)}
              </tr>
            </thead>
            <tbody>
              {punti.map((p) => (
                <tr key={p.ts}>
                  <td>{formatoGiornoOra(p.ts)}</td>
                  {props.colonne.map((c) => (
                    <td key={c.titolo} className={c.numero === false ? undefined : 'numero'}>{c.valore(p)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
