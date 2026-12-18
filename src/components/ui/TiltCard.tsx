"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useEsEscritorio } from "@/hooks/useMediaQuery";

type Props = {
  children: ReactNode;
  className?: string;
  /** Grados máximos de inclinación. */
  intensidad?: number;
  /** Brillo que sigue al cursor. */
  brillo?: boolean;
};

/** Tarjeta que flota en 3D siguiendo el mouse. En táctil y con movimiento reducido queda quieta. */
export function TiltCard({ children, className = "", intensidad = 7, brillo = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const interno = useRef<HTMLDivElement>(null);
  const quick = useRef<{
    rx: gsap.QuickToFunc;
    ry: gsap.QuickToFunc;
  } | null>(null);

  const reduce = usePrefersReducedMotion();
  const escritorio = useEsEscritorio();
  const activo = !reduce && escritorio;

  const asegurarQuick = () => {
    if (quick.current || !interno.current || !ref.current) return;
    quick.current = {
      rx: gsap.quickTo(interno.current, "rotationX", { duration: 0.6, ease: "power3.out" }),
      ry: gsap.quickTo(interno.current, "rotationY", { duration: 0.6, ease: "power3.out" }),
    };
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activo || !ref.current) return;
    asegurarQuick();
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    quick.current?.ry((px - 0.5) * intensidad * 2);
    quick.current?.rx((0.5 - py) * intensidad * 2);
    ref.current.style.setProperty("--mx", String(px * 100));
    ref.current.style.setProperty("--my", String(py * 100));
  };

  const onEnter = () => {
    if (!activo || !interno.current) return;
    gsap.to(interno.current, { z: 24, duration: 0.6, ease: "power3.out" });
    if (ref.current) ref.current.style.setProperty("--glow", "1");
  };

  const onLeave = () => {
    if (!activo) return;
    if (interno.current) {
      gsap.to(interno.current, {
        rotationX: 0,
        rotationY: 0,
        z: 0,
        duration: 0.9,
        ease: "elastic.out(1, 0.6)",
      });
    }
    if (ref.current) ref.current.style.setProperty("--glow", "0");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      className={`group/tilt relative isolate ${className}`}
      style={
        {
          perspective: "1100px",
          "--mx": "50",
          "--my": "50",
          "--glow": "0",
        } as React.CSSProperties
      }
    >
      <div
        ref={interno}
        className="relative h-full w-full [transform-style:preserve-3d]"
      >
        {children}
        {brillo && activo ? (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-[var(--glow)] transition-opacity duration-500"
            style={{
              background:
                "radial-gradient(420px circle at calc(var(--mx) * 1%) calc(var(--my) * 1%), rgba(61,139,255,0.16), transparent 62%)",
            }}
          />
        ) : null}
      </div>
    </div>
  );
}
