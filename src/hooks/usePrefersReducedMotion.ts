"use client";

import { useMediaQuery } from "./useMediaQuery";

/**
 * Devuelve true cuando el sistema pide menos movimiento.
 *
 * En el servidor devuelve false a propósito. React usa ese valor también
 * durante la hidratación, así que si devolviera true, cualquier efecto que
 * dependa de él se dispararía una vez de más en todos los navegadores.
 * Lo visual no depende de esto: el CSS ya fuerza el estado final con
 * @media (prefers-reduced-motion: reduce).
 */
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}
