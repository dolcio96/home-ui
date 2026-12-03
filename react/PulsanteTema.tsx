import { IconaAuto, IconaLuna, IconaSole } from './Icone.tsx';
import { testiPulsante, useTema } from './tema.ts';

const ICONE = { scuro: IconaLuna, chiaro: IconaSole, auto: IconaAuto } as const;

/** Pulsante del tema per la testata: icona e nome del tema attuale, annuncia anche il successivo. */
export function PulsanteTema() {
  const [tema, cambia] = useTema();
  const Icona = ICONE[tema];
  const t = testiPulsante(tema);
  return (
    <button type="button" className="cambia-tema" data-tema={tema} onClick={cambia} aria-label={t.ariaLabel} title={t.title}>
      <Icona dimensione={18} />
      <span className="testo-tema">{t.testo}</span>
    </button>
  );
}
