"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useEsEscritorio } from "@/hooks/useMediaQuery";

type Variante = "primario" | "secundario" | "fantasma";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variante?: Variante;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  /** Atrae ligeramente el botón hacia el cursor. */
  magnetico?: boolean;
};

const base =
  "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-tight transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-bright disabled:cursor-not-allowed disabled:opacity-50";

const variantes: Record<Variante, string> = {
  primario:
    "bg-electric text-white shadow-[0_0_0_1px_rgba(61,139,255,0.35),0_18px_50px_-18px_rgba(11,95,255,0.9)] hover:bg-electric-bright",
  secundario:
    "glass text-ink hover:border-line-strong hover:text-white",
  fantasma: "text-muted hover:text-ink",
};

export function Boton({
  children,
  href,
  onClick,
  variante = "primario",
  className = "",
  type = "button",
  disabled,
  magnetico = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduce = usePrefersReducedMotion();
  const escritorio = useEsEscritorio();
  const activo = magnetico && !reduce && escritorio;

  const onMove = (e: React.PointerEvent) => {
    if (!activo || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - (r.left + r.width / 2)) * 0.18,
      y: (e.clientY - (r.top + r.height / 2)) * 0.3,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  const onLeave = () => {
    if (!activo || !ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.5)" });
  };

  const contenido = (
    <>
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
      {variante === "primario" ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.45),transparent)] transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
        />
      ) : null}
      {variante === "secundario" ? (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(120% 120% at 50% 120%, rgba(11,95,255,0.35), transparent 60%)",
          }}
        />
      ) : null}
    </>
  );

  const clases = `${base} ${variantes[variante]} ${className}`;

  if (href) {
    const externo = /^(https?:|mailto:|tel:)/.test(href);
    if (externo) {
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={clases}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
        >
          {contenido}
        </a>
      );
    }
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={clases}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        {contenido}
      </Link>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clases}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {contenido}
    </button>
  );
}
