"use client";

import { useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Scroll suave con Lenis solo en escritorio con mouse.
 * En táctil manda el scroll nativo, que va mejor, y con movimiento
 * reducido no se activa nada.
 */
export function ScrollSuave() {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;

    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let rafId = 0;
    let vivo = true;

    void import("lenis").then(({ default: Lenis }) => {
      if (!vivo) return;
      const instancia = new Lenis({
        duration: 0.9,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
      });
      lenis = instancia;

      const bucle = (t: number) => {
        instancia.raf(t);
        rafId = requestAnimationFrame(bucle);
      };
      rafId = requestAnimationFrame(bucle);
    });

    return () => {
      vivo = false;
      cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, [reduce]);

  return null;
}
