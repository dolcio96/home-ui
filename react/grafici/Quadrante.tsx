import { formatoValore } from '../../js/formato.js';

/** Quadrante (arco di 240°) per un valore su una scala da 0 a `massimo`. */
const R = 70;
const CX = 90;
const CY = 88;
const INIZIO = 150; // gradi, in senso orario dall'asse x
const AMPIEZZA = 240;

function punto(gradi: number, r = R) {
  const a = (gradi * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)] as const;
}

function arco(da: number, a: number) {
  const [x1, y1] = punto(da);
  const [x2, y2] = punto(a);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${R} ${R} 0 ${a - da > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

export interface PropsQuadrante {
  /** Valore attuale; null se non disponibile. Oltre il massimo l'arco resta pieno. */
  valore: number | null;
  massimo: number;
  /** Unità sotto il numero (es. "ms", "%"). */
  unita: string;
  /** Cosa misura, dopo l'unità: sotto il numero e per lo screen reader si legge "18 ms di latenza", "23 % CPU". */
  etichetta: string;
  /** Tacche della scala; con etichetta solo quelle intermedie (agli estremi finirebbero sotto il numero). Predefinite: quarti del massimo. */
  tacche?: number[];
}

export function Quadrante({ valore, massimo, unita, etichetta, tacche }: PropsQuadrante) {
  const frazione = valore === null ? 0 : Math.min(Math.max(valore, 0), massimo) / massimo;
  const lunghezza = (AMPIEZZA / 360) * 2 * Math.PI * R;
  const testo = formatoValore(valore);
  const scala = tacche ?? [0, massimo / 4, massimo / 2, (massimo * 3) / 4, massimo];
  const intermedie = new Set(scala.filter((t) => t > 0 && t < massimo));
  return (
    <div className="quadrante">
      <svg viewBox="0 0 180 150" role="img" aria-label={valore === null ? `${etichetta}: non disponibile` : `${testo} ${unita} ${etichetta}`}>
        <path d={arco(INIZIO, INIZIO + AMPIEZZA)} className="quadrante-fondo" fill="none" strokeWidth="14" strokeLinecap="round" />
        {valore !== null && (
          <path
            d={arco(INIZIO, INIZIO + AMPIEZZA)}
            className="quadrante-valore"
            fill="none"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={lunghezza}
            strokeDashoffset={lunghezza * (1 - Math.max(frazione, 0.02))}
          />
        )}
        {scala.map((t) => {
          const g = INIZIO + (t / massimo) * AMPIEZZA;
          const [x1, y1] = punto(g, R - 13);
          const [x2, y2] = punto(g, R - 19);
          const [tx, ty] = punto(g, R - 30);
          return (
            <g key={t}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} className="quadrante-tacca" strokeWidth="2" />
              {intermedie.has(t) && (
                <text x={tx} y={ty} className="quadrante-scala" textAnchor="middle" dominantBaseline="middle">
                  {formatoValore(t)}
                </text>
              )}
            </g>
          );
        })}
        <text x={CX} y={CY + 10} className="quadrante-numero" textAnchor="middle" dominantBaseline="middle">
          {testo}
        </text>
        <text x={CX} y={CY + 34} className="quadrante-unita" textAnchor="middle">
          {unita} {etichetta}
        </text>
        <text x={punto(INIZIO)[0]} y={punto(INIZIO)[1] + 18} className="quadrante-scala" textAnchor="middle">
          0
        </text>
        <text x={punto(INIZIO + AMPIEZZA)[0]} y={punto(INIZIO + AMPIEZZA)[1] + 18} className="quadrante-scala" textAnchor="middle">
          {formatoValore(massimo)}+
        </text>
      </svg>
    </div>
  );
}
