"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = {
  hasta: number;
  sufijo?: string;
  prefijo?: string;
  duracion?: number;
  className?: string;
};

/** Contador que sube cuando entra en pantalla. */
export function Counter({ hasta, sufijo = "", prefijo = "", duracion = 1.6, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduce) {
      el.textContent = `${prefijo}${hasta}${sufijo}`;
      return;
    }

    const obj = { valor: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        valor: hasta,
        duration: duracion,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = `${prefijo}${Math.round(obj.valor)}${sufijo}`;
        },
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, [hasta, sufijo, prefijo, duracion, reduce]);

  return (
    <span ref={ref} className={className}>
      {prefijo}0{sufijo}
    </span>
  );
}
