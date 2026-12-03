import type { ReactNode } from 'react';

/** Icone a linea di home-ui: 24×24, colore del testo, sempre decorative (l'etichetta è nel testo accanto). */
function Icona({ children, dimensione = 24 }: { children: ReactNode; dimensione?: number }) {
  return (
    <svg
      className="icona"
      width={dimensione}
      height={dimensione}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export type PropsIcona = { dimensione?: number };
type P = PropsIcona;

export const IconaAvviso = (p: P) => (
  <Icona {...p}>
    <path d="M12 3l10 18H2z" />
    <path d="M12 10v5M12 18h.01" />
  </Icona>
);

export const IconaOk = (p: P) => (
  <Icona {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l2.5 2.5L16 9.5" />
  </Icona>
);

export const IconaErrore = (p: P) => (
  <Icona {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9 9l6 6M15 9l-6 6" />
  </Icona>
);
export const IconaCartella = (p: P) => (
  <Icona {...p}>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </Icona>
);

export const IconaFile = (p: P) => (
  <Icona {...p}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </Icona>
);

export const IconaImmagine = (p: P) => (
  <Icona {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="1.5" />
    <path d="m21 16-5-5-8 9" />
  </Icona>
);

export const IconaCollegamento = (p: P) => (
  <Icona {...p}>
    <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
  </Icona>
);

export const IconaServer = (p: P) => (
  <Icona {...p}>
    <rect x="3" y="4" width="18" height="7" rx="1.5" />
    <rect x="3" y="13" width="18" height="7" rx="1.5" />
    <path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6" />
  </Icona>
);

export const IconaContainer = (p: P) => (
  <Icona {...p}>
    <path d="M12 3 3 7.5v9L12 21l9-4.5v-9z" />
    <path d="m3 7.5 9 4.5 9-4.5M12 12v9" />
  </Icona>
);

export const IconaScudo = (p: P) => (
  <Icona {...p}>
    <path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z" />
  </Icona>
);

export const IconaSu = (p: P) => (
  <Icona {...p}>
    <path d="M9 14 4 9l5-5" />
    <path d="M4 9h11a5 5 0 0 1 0 10h-3" />
  </Icona>
);

export const IconaCasa = (p: P) => (
  <Icona {...p}>
    <path d="M3 10.5 12 3l9 7.5" />
    <path d="M5 9v11h14V9" />
    <path d="M10 20v-6h4v6" />
  </Icona>
);

export const IconaRete = (p: P) => (
  <Icona {...p}>
    <path d="M2 8.5a15 15 0 0 1 20 0" />
    <path d="M5 12a10 10 0 0 1 14 0" />
    <path d="M8.5 15.5a5 5 0 0 1 7 0" />
    <path d="M12 19h.01" />
  </Icona>
);

export const IconaRobot = (p: P) => (
  <Icona {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="3" />
    <path d="M7 7.5h2M15 7.5h2" />
  </Icona>
);

export const IconaSole = (p: P) => (
  <Icona {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Icona>
);

export const IconaLuna = (p: P) => (
  <Icona {...p}>
    <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
  </Icona>
);

export const IconaAuto = (p: P) => (
  <Icona {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 3v18" />
    <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
  </Icona>
);

export const IconaTelefono = (p: P) => (
  <Icona {...p}>
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <path d="M11 18h2" />
  </Icona>
);

export const IconaComputer = (p: P) => (
  <Icona {...p}>
    <rect x="3" y="4" width="18" height="12" rx="1.5" />
    <path d="M8 20h8M12 16v4" />
  </Icona>
);
