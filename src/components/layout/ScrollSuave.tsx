"use client";

import { useEffect } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Lo que usamos de Lenis, sin arrastrar su tipo completo al bundle. */
type Suave = {
  raf: (t: number) => void;
  destroy: () => void;
  scrollTo: (
    destino: number,
    opciones?: { offset?: number; duration?: number },
  ) => void;
};

/**
 * Guardada fuera del componente para que el manejador de anclas la vea sin
 * volver a montar el listener cada vez que Lenis termina de cargar.
 */
let suave: Suave | null = null;

/** El mismo offset que `section[id] { scroll-margin-top }` en globals.css. */
const OFFSET = 96;

/**
 * Scroll suave con Lenis solo en escritorio con mouse.
 * En táctil manda el scroll nativo, que va mejor, y con movimiento
 * reducido no se activa nada.
 *
 * Además lleva los enlaces internos (#contacto, #metodo…) a su sección a
 * mano: con Lenis corriendo, el salto del navegador y el scroll de Lenis se
 * pelean y a veces el botón parece no hacer nada.
 */
export function ScrollSuave() {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches)
      return;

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
      suave = instancia as unknown as Suave;

      const bucle = (t: number) => {
        instancia.raf(t);
        rafId = requestAnimationFrame(bucle);
      };
      rafId = requestAnimationFrame(bucle);
    });

    return () => {
      vivo = false;
      cancelAnimationFrame(rafId);
      suave?.destroy();
      suave = null;
    };
  }, [reduce]);

  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      // Solo clic izquierdo y sin modificadores: lo demás es abrir en pestaña.
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const destino = e.target as Element | null;
      const enlace = destino?.closest?.("a");
      if (!enlace) return;

      const href = enlace.getAttribute("href");
      if (!href || href.length < 2 || !href.startsWith("#")) return;

      const seccion = document.getElementById(
        decodeURIComponent(href.slice(1)),
      );
      if (!seccion) return;

      e.preventDefault();
      const arriba =
        seccion.getBoundingClientRect().top + window.scrollY - OFFSET;

      if (suave) {
        suave.scrollTo(arriba);
      } else {
        const salta = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.scrollTo({ top: arriba, behavior: salta ? "auto" : "smooth" });
      }

      // Deja el ancla en la barra de direcciones sin provocar otro salto.
      window.history.replaceState(null, "", href);
    };

    document.addEventListener("click", alClic);
    return () => document.removeEventListener("click", alClic);
  }, []);

  return null;
}
