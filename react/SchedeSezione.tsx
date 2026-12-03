export interface VoceScheda {
  href: string;
  titolo: string;
}

/** Titolo di un'area con più pagine e le schede delle sue pagine; quella aperta è la pagina corrente. */
export function SchedeSezione({ titolo, schede, attiva }: { titolo: string; schede: VoceScheda[]; attiva: string }) {
  return (
    <div className="sezione-testa">
      <h1>{titolo}</h1>
      <nav aria-label={`Schede di ${titolo}`} className="schede">
        {schede.map((s) => (
          <a key={s.href} href={s.href} aria-current={s.href === attiva ? 'page' : undefined}>
            {s.titolo}
          </a>
        ))}
      </nav>
    </div>
  );
}
