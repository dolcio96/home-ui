import { useId, useState, type Key, type ReactNode } from 'react';

/**
 * Elenco che mostra solo i primi `iniziali` elementi, con un pulsante per vedere tutti gli altri.
 * Se gli elementi sono pochi il pulsante non compare.
 */
export function ElencoComprimibile<T>({
  elementi,
  iniziali = 5,
  chiave,
  riga,
  nome = 'elementi',
  className = 'elenco',
}: {
  elementi: T[];
  iniziali?: number;
  chiave: (e: T) => Key;
  riga: (e: T) => ReactNode;
  /** Plurale di cosa contiene l'elenco, per il pulsante: "Mostra tutte le 20 pulizie". */
  nome?: string;
  className?: string;
}) {
  const [aperto, setAperto] = useState(false);
  const id = useId();
  const nascosti = elementi.length - iniziali;
  const visibili = aperto || nascosti <= 0 ? elementi : elementi.slice(0, iniziali);
  return (
    <>
      <ul className={className} id={id}>
        {visibili.map((e) => (
          <li key={chiave(e)}>{riga(e)}</li>
        ))}
      </ul>
      {nascosti > 0 && (
        <button type="button" className="elenco-altro" aria-expanded={aperto} aria-controls={id} onClick={() => setAperto((a) => !a)}>
          {aperto ? 'Mostra meno' : `Mostra tutti (${elementi.length} ${nome})`}
        </button>
      )}
    </>
  );
}
