"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Se suscribe a una media query del navegador.
 * useSyncExternalStore es la vía correcta para leer algo que vive fuera de React.
 */
export function useMediaQuery(query: string, enServidor = false) {
  const suscribir = useCallback(
    (alCambiar: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", alCambiar);
      return () => mql.removeEventListener("change", alCambiar);
    },
    [query],
  );

  const leer = useCallback(() => window.matchMedia(query).matches, [query]);
  const leerEnServidor = useCallback(() => enServidor, [enServidor]);

  return useSyncExternalStore(suscribir, leer, leerEnServidor);
}

/** true en pantallas de escritorio con puntero fino (mouse). */
export function useEsEscritorio() {
  return useMediaQuery("(min-width: 1024px) and (pointer: fine)");
}
