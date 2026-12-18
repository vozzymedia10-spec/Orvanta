import fs from "node:fs";
import path from "node:path";

/**
 * Qué archivos de marca y de video existen ya en /public.
 * Se mira en el servidor, al construir, para no pedir al navegador
 * archivos que todavía no están y no ensuciar la consola con 404.
 *
 * Este módulo solo puede importarse desde componentes de servidor.
 */
const publico = path.join(process.cwd(), "public");

const existe = (relativo: string) => {
  try {
    return fs.existsSync(path.join(publico, relativo));
  } catch {
    return false;
  }
};

export type Recursos = {
  logotipo: boolean;
  isotipo: boolean;
  heroVideo: boolean;
  heroVideo720: boolean;
  heroPoster: boolean;
  heroFinal: boolean;
};

export const recursos: Recursos = {
  logotipo: existe("brand/logotipo.png"),
  isotipo: existe("brand/isotipo.png"),
  heroVideo: existe("videos/hero-scroll.mp4"),
  heroVideo720: existe("videos/hero-scroll-720.mp4"),
  heroPoster: existe("videos/hero-poster.jpg"),
  heroFinal: existe("videos/hero-ending.jpg"),
};
