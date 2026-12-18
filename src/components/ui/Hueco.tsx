import type { ReactNode } from "react";

type Props = {
  /** Qué va en este espacio. */
  titulo: string;
  nota?: string;
  className?: string;
  children?: ReactNode;
};

/**
 * Espacio marcado como pendiente.
 * Sirve para dejar claro qué falta sin inventar contenido.
 */
export function Hueco({ titulo, nota, className = "", children }: Props) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border border-dashed border-line-strong bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.028)_0px,rgba(255,255,255,0.028)_1px,transparent_1px,transparent_9px)] p-6 text-center ${className}`}
    >
      <span className="absolute left-3 top-3 h-1.5 w-1.5 rounded-full bg-electric-bright/70" />
      <span className="mono-label text-electric-soft/80">Pendiente</span>
      <p className="font-display text-sm font-medium tracking-tight text-ink/90">{titulo}</p>
      {nota ? <p className="max-w-[26ch] text-xs leading-relaxed text-muted-soft">{nota}</p> : null}
      {children}
    </div>
  );
}

/** Versión en línea, para precios y datos sueltos. */
export function HuecoLinea({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-line-strong bg-white/[0.03] px-2 py-0.5 align-middle font-display text-[0.7rem] uppercase tracking-[0.14em] text-electric-soft/90">
      {children}
    </span>
  );
}
