import { useId } from 'react';

const L = 120;
const A = 36;

/** Mini grafico della forma di una serie, con area sfumata. I valori null interrompono la linea. */
export function Andamento({ valori, etichetta }: { valori: (number | null)[]; etichetta: string }) {
  const id = useId();
  const validi = valori.filter((v): v is number => v !== null);
  if (validi.length < 2) return null;
  const max = Math.max(...validi);
  const min = Math.min(...validi);
  const ampiezza = max - min || 1;
  const x = (i: number) => (i / (valori.length - 1)) * L;
  const y = (v: number) => A - 3 - ((v - min) / ampiezza) * (A - 8);
  let linea = '';
  let area = '';
  let tratto: [number, number][] = [];
  const chiudi = () => {
    if (tratto.length > 1) area += `M${tratto[0]![0]},${A}${tratto.map(([a, b]) => `L${a.toFixed(1)},${b.toFixed(1)}`).join('')}L${tratto.at(-1)![0]},${A}Z`;
    tratto = [];
  };
  valori.forEach((v, i) => {
    if (v === null) return chiudi();
    linea += `${tratto.length ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`;
    tratto.push([x(i), y(v)]);
  });
  chiudi();
  return (
    <svg className="andamento" viewBox={`0 0 ${L} ${A}`} preserveAspectRatio="none" role="img" aria-label={etichetta}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.35" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={linea} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
