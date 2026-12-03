import type { ComponentType, ReactNode } from 'react';
import type { PropsIcona } from './Icone.tsx';
import { PulsanteTema } from './PulsanteTema.tsx';

/** Aree con un colore definito in token.css. */
export type NomeArea = 'home' | 'rete' | 'server' | 'domotica' | 'documenti';

export interface VoceArea {
  /** Indirizzo della voce (es. "#/rete"). */
  href: string;
  titolo: string;
  area: NomeArea;
  Icona: ComponentType<PropsIcona>;
}

export interface PropsGuscio {
  /** Nome dell'app, accanto al marchio. */
  nome: string;
  /** Immagine del marchio (es. "/icona.svg"). */
  marchio: string;
  /** Indirizzo del marchio, di solito la Home. */
  hrefMarchio?: string;
  aree: VoceArea[];
  /** Voce aperta: confrontata con `href` delle aree. */
  areaAttiva: string;
  /** Area che colora la pagina; se manca, quella della voce aperta. */
  area?: NomeArea;
  /** Contenuto della testata prima del pulsante del tema (es. la pillola dello stato). */
  testata?: ReactNode;
  children: ReactNode;
}

/**
 * Guscio comune delle app: barra delle aree (laterale su PC, in basso sul telefono),
 * testata con marchio, contenuto libero e pulsante del tema, contenuto della pagina.
 * Non decide gli indirizzi: l'app passa le voci e quella aperta.
 */
export function Guscio({ nome, marchio, hrefMarchio = '#/', aree, areaAttiva, area, testata, children }: PropsGuscio) {
  const attiva = aree.find((a) => a.href === areaAttiva);
  return (
    <div className="guscio" data-area={area ?? attiva?.area ?? 'home'}>
      <nav aria-label="Aree" className="barra-aree">
        <a className="marchio marchio--barra" href={hrefMarchio}>
          <img src={marchio} alt="" />
          {nome}
        </a>
        <ul>
          {aree.map((a) => (
            <li key={a.href}>
              <a href={a.href} data-area={a.area} aria-current={a === attiva ? 'page' : undefined}>
                <a.Icona dimensione={22} />
                <span>{a.titolo}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="colonna">
        <header className="testata">
          <a className="marchio marchio--testata" href={hrefMarchio}>
            <img src={marchio} alt="" />
            <span>{nome}</span>
          </a>
          {testata}
          <PulsanteTema />
        </header>
        <main className="contenuto">{children}</main>
      </div>
    </div>
  );
}
