/**
 * Fondo del contacto: siluetas de likes, corazones y demás señales de redes,
 * flotando en azul por toda el área.
 *
 * Las posiciones son fijas, no aleatorias: así el servidor y el navegador
 * dibujan lo mismo y no hay parpadeo al hidratar. Van a opacidad baja para
 * que no le quiten protagonismo a los iconos de contacto.
 *
 * Es decoración: todo bajo `aria-hidden`.
 */
export function IconosFlotantes() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {MOTAS.map((m, i) => (
        <span
          key={i}
          className="flota absolute block text-electric-bright"
          style={{
            left: `${m.x}%`,
            top: `${m.y}%`,
            width: `${m.d}rem`,
            height: `${m.d}rem`,
            ["--flota-dur" as string]: `${m.dur}s`,
            ["--flota-retraso" as string]: `${m.retraso}s`,
            ["--flota-op" as string]: m.op,
          }}
        >
          <Glifo nombre={m.glifo} />
        </span>
      ))}

      {/* Apaga el centro, que es donde van los iconos de contacto */}
      <div className="velo-contacto absolute inset-0" />
    </div>
  );
}

type Glifos = keyof typeof GLIFOS;

function Glifo({ nombre }: { nombre: Glifos }) {
  return (
    <svg viewBox="0 0 24 24" className="h-full w-full fill-current" aria-hidden>
      <path d={GLIFOS[nombre]} />
    </svg>
  );
}

const GLIFOS = {
  corazon:
    "M12 21.1l-1.5-1.4C5.1 14.9 2 12.1 2 8.6 2 5.8 4.2 3.6 7 3.6c1.6 0 3.1.7 4 1.9 1-1.2 2.5-1.9 4-1.9 2.8 0 5 2.2 5 5 0 3.5-3.1 6.3-8.5 11.2L12 21.1z",
  like: "M2 10h3.2v11H2V10zm5 0h5.4l-.8-4a2.3 2.3 0 0 1 2.2-2.8c.6 0 1.1.3 1.4.8l3.1 5.4h2.4c1.1 0 2 .9 2 2 0 .2 0 .4-.1.6l-2 7.4c-.2.9-1 1.6-2 1.6H7V10z",
  comentario:
    "M12 3c5.3 0 9.5 3.4 9.5 7.7 0 4.2-4.2 7.6-9.5 7.6-1 0-2-.1-2.9-.4L4 21l.9-3.8C3.2 15.8 2.5 13.4 2.5 10.7 2.5 6.4 6.7 3 12 3z",
  estrella:
    "M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.1-5.9 3.1 1.2-6.5L2.5 9.3l6.6-.9 2.9-6z",
  avion:
    "M21.8 2.2L2.4 10.1c-.8.3-.8 1.4.1 1.6l5.1 1.5 1.9 6c.2.8 1.3 1 1.7.2l2.4-4 4.6 3.4c.6.4 1.4.1 1.6-.6l3.1-14.9c.1-.8-.6-1.4-1.1-1.1z",
  marcador: "M6 2.5h12c.6 0 1 .5 1 1v18l-7-4.6L5 21.5v-18c0-.5.4-1 1-1z",
  ojo: "M12 4.8c5 0 9.1 3.4 10.5 7.2-1.4 3.8-5.5 7.2-10.5 7.2S2.9 15.8 1.5 12C2.9 8.2 7 4.8 12 4.8zm0 3.2a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  play: "M12 2.6a9.4 9.4 0 1 1 0 18.8 9.4 9.4 0 0 1 0-18.8zm-2 5.2v8.4l7-4.2-7-4.2z",
} as const;

/** Posición, tamaño y ritmo de cada silueta. Repartidas a mano. */
const MOTAS: {
  x: number;
  y: number;
  d: number;
  dur: number;
  retraso: number;
  op: number;
  glifo: Glifos;
}[] = [
  { x: 4, y: 16, d: 2.6, dur: 15, retraso: 0, op: 0.16, glifo: "corazon" },
  { x: 12, y: 62, d: 1.8, dur: 19, retraso: 2.4, op: 0.12, glifo: "like" },
  { x: 19, y: 30, d: 1.4, dur: 13, retraso: 5.1, op: 0.1, glifo: "estrella" },
  { x: 8, y: 84, d: 2.2, dur: 17, retraso: 1.2, op: 0.14, glifo: "comentario" },
  { x: 26, y: 8, d: 1.6, dur: 21, retraso: 3.6, op: 0.11, glifo: "avion" },
  { x: 31, y: 74, d: 2.9, dur: 16, retraso: 6.3, op: 0.15, glifo: "corazon" },
  { x: 38, y: 24, d: 1.3, dur: 14, retraso: 0.8, op: 0.1, glifo: "marcador" },
  { x: 44, y: 90, d: 1.9, dur: 20, retraso: 4.2, op: 0.13, glifo: "like" },
  { x: 50, y: 6, d: 2.1, dur: 18, retraso: 7.4, op: 0.12, glifo: "ojo" },
  { x: 57, y: 70, d: 1.5, dur: 15, retraso: 2, op: 0.11, glifo: "estrella" },
  { x: 63, y: 20, d: 2.7, dur: 22, retraso: 5.6, op: 0.15, glifo: "corazon" },
  { x: 69, y: 86, d: 1.7, dur: 13, retraso: 1.6, op: 0.12, glifo: "play" },
  { x: 75, y: 44, d: 1.4, dur: 19, retraso: 8.1, op: 0.1, glifo: "comentario" },
  { x: 81, y: 12, d: 2.3, dur: 16, retraso: 3, op: 0.14, glifo: "like" },
  { x: 86, y: 66, d: 1.9, dur: 21, retraso: 6.8, op: 0.13, glifo: "avion" },
  { x: 92, y: 34, d: 2.5, dur: 17, retraso: 0.4, op: 0.15, glifo: "corazon" },
  { x: 95, y: 80, d: 1.5, dur: 14, retraso: 4.8, op: 0.11, glifo: "estrella" },
  { x: 2, y: 48, d: 1.6, dur: 20, retraso: 7.9, op: 0.12, glifo: "marcador" },
];
