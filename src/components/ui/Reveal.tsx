"use client";

import { useEffect } from "react";
import type { ElementType, ReactNode } from "react";
import { gsap, ScrollTrigger, ease } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export type RevealVariante =
  | "arriba"
  | "fade"
  | "escala"
  | "desenfoque"
  | "izquierda"
  | "derecha";

const VARIANTES: RevealVariante[] = [
  "arriba",
  "fade",
  "escala",
  "desenfoque",
  "izquierda",
  "derecha",
];

type RevealProps<T extends ElementType> = {
  as?: T;
  variante?: RevealVariante;
  retraso?: number;
  children: ReactNode;
  className?: string;
};

/** Marca un elemento para que entre animado cuando aparece en pantalla. */
export function Reveal<T extends ElementType = "div">({
  as,
  variante = "arriba",
  retraso = 0,
  children,
  className,
  ...resto
}: RevealProps<T> & Omit<React.ComponentPropsWithoutRef<T>, keyof RevealProps<T>>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      data-reveal={variante}
      data-reveal-retraso={retraso || undefined}
      className={className}
      {...resto}
    >
      {children}
    </Tag>
  );
}

/**
 * Motor único de entradas: agrupa todos los [data-reveal] de la página
 * en lotes de ScrollTrigger, en lugar de crear cientos de instancias.
 *
 * El estado inicial lo pone el CSS, así que aquí solo se anima hacia el final.
 */
export function RevealEngine() {
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    let vivo = true;
    let limpiar: (() => void) | undefined;

    /**
     * Se espera a que la página termine de cargar antes de tocar el DOM.
     * React hidrata por partes, y escribir estilos sobre un trozo que
     * todavía no hidrató deja al servidor y al cliente en desacuerdo.
     */
    const arrancar = () => {
      if (!vivo) return;
      limpiar = montar();
    };

    if (document.readyState === "complete") {
      const id = requestAnimationFrame(arrancar);
      return () => {
        vivo = false;
        cancelAnimationFrame(id);
        limpiar?.();
      };
    }

    window.addEventListener("load", arrancar, { once: true });
    return () => {
      vivo = false;
      window.removeEventListener("load", arrancar);
      limpiar?.();
    };

    function montar() {
      const raiz = document.documentElement;

      if (reduce) {
        // El estado final ya lo fuerza el CSS (media query + .no-anim).
        raiz.classList.add("no-anim");
        ScrollTrigger.getAll().forEach((st) => st.kill());
        return undefined;
      }

      raiz.classList.remove("no-anim");

      const ctx = gsap.context(() => {
        VARIANTES.forEach((variante) => {
          const nodos = gsap.utils.toArray<HTMLElement>(`[data-reveal="${variante}"]`);
          if (!nodos.length) return;

          ScrollTrigger.batch(nodos, {
            start: "top 88%",
            once: true,
            interval: 0.08,
            batchMax: 5,
            onEnter: (lote) =>
              gsap.to(lote, {
                y: 0,
                x: 0,
                scale: 1,
                opacity: 1,
                filter: "blur(0px)",
                duration: 1,
                ease: ease.salida,
                stagger: 0.09,
                delay: Number((lote[0] as HTMLElement).dataset.revealRetraso ?? 0),
                onComplete() {
                  // Se suelta la pista de composición cuando ya no hace falta.
                  (this.targets() as HTMLElement[]).forEach((el) => {
                    el.style.willChange = "auto";
                  });
                },
              }),
          });
        });
      });

      const refresco = window.setTimeout(() => ScrollTrigger.refresh(), 300);

      return () => {
        window.clearTimeout(refresco);
        ctx.revert();
      };
    }
  }, [reduce]);

  return null;
}
