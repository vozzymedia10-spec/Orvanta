/**
 * El mapa de bandas del hero y las constantes del scrub.
 * Las bandas se miden en progreso de scroll (0 a 1), no en segundos.
 */

/** Alto del hero en vh. Rango de scroll = ALTURA - 100vh. */
export const ALTURA_HERO_VH = 460;

/** Rango de scroll real sobre el que se reparten las bandas. */
export const RANGO_SCROLL_VH = ALTURA_HERO_VH - 100;

/**
 * Las cinco puertas del hero estático.
 * Tienen que ser idénticas, carácter por carácter, en CSS y en JS.
 */
export const PUERTAS_ESTATICAS = [
  "(max-width: 720px)",
  "(orientation: portrait) and (max-width: 1024px)",
  "(orientation: portrait) and (pointer: coarse)",
  "(orientation: landscape) and (pointer: coarse) and (max-height: 560px)",
  "(prefers-reduced-motion: reduce)",
] as const;

export const VIDEO_ESCRITORIO = "/videos/hero-scroll.mp4";
export const VIDEO_MOVIL = "/videos/hero-scroll-720.mp4";
export const POSTER = "/videos/hero-poster.jpg";
export const FRAME_FINAL = "/videos/hero-ending.jpg";

/** Respaldo cuando el servidor no manda Content-Length. */
export const VIDEO_BYTES_ESTIMADOS = 7_600_000;

export type Entrada = "ascenso" | "dispersion" | "asentado";

export type Banda = {
  id: string;
  /** Inicio y fin en progreso de scroll. */
  a: number;
  b: number;
  /** Alpha máximo del velo propio de la banda, ajustado contra su peor frame. */
  velo: number;
  entrada: Entrada;
  /** Ventana de armado opcional, en unidades de progreso. */
  rampa?: number;
  /** Dispersión del escalonado por carácter. */
  reparto?: number;
  titulo: string;
  subtitulo: string;
  conBoton?: boolean;
  /** Palabras que reciben el énfasis del acento. */
  enfasis?: string[];
};

/**
 * Tres bandas sobre 360vh de scroll: unos 115vh de meseta cada una,
 * que es lo que necesita un lector que avanza a golpes de rueda.
 */
export const BANDAS: Banda[] = [
  {
    id: "banda-1",
    a: 0.0,
    b: 0.33,
    velo: 0.74,
    entrada: "ascenso",
    titulo: "Investigamos antes de proponer",
    subtitulo:
      "Estudiamos tu mercado, a tu competencia y a tu cliente ideal. Después construimos la estrategia y el contenido.",
    conBoton: true,
    enfasis: ["antes"],
  },
  {
    id: "banda-2",
    a: 0.36,
    b: 0.64,
    velo: 0.78,
    entrada: "dispersion",
    reparto: 0.42,
    titulo: "Qué siente. Qué busca. Qué lo frena.",
    subtitulo: "Las tres preguntas que definen el mensaje y que casi nadie se detiene a responder.",
  },
  {
    id: "banda-3",
    a: 0.68,
    b: 1.0,
    velo: 0.84,
    entrada: "asentado",
    titulo: "Entonces, y solo entonces, proponemos",
    subtitulo: "Estrategia, embudo y contenido con IA que tiene una razón de ser.",
    conBoton: true,
    enfasis: ["entonces,"],
  },
];

/** Generador pseudoaleatorio con semilla: el mismo reparto en cada carga. */
export function rng(semilla: number) {
  let s = semilla >>> 0;
  return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
}

export const suavizado = (p: number, e0: number, e1: number) => {
  const t = Math.min(1, Math.max(0, (p - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

export const limitar = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Opacidad de una banda según el progreso del hero. */
export function opacidadBanda(banda: Banda, p: number, indice: number, total: number) {
  const f = Math.min(0.03, (banda.b - banda.a) / 3);
  const entra = indice === 0 ? 1 : suavizado(p, banda.a, banda.a + f);
  const sale = indice === total - 1 ? 1 : 1 - suavizado(p, banda.b - f, banda.b);
  return entra * sale;
}

/** Progreso de armado del texto dentro de la banda. */
export function armadoBanda(banda: Banda, p: number) {
  const rampa = banda.rampa ?? Math.min(0.025, (banda.b - banda.a) * 0.35);
  return limitar((p - banda.a) / rampa, 0, 1);
}
