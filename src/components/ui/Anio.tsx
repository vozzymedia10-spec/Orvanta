import { cacheLife } from "next/cache";

/**
 * El año del aviso de derechos.
 * Va en caché de un día: con Cache Components, leer la fecha en el
 * prerenderizado sin cachear detiene la compilación.
 */
export async function Anio() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
