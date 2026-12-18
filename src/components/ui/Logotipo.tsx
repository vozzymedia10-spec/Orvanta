"use client";

import { useState } from "react";

type Props = {
  variante?: "completo" | "iso";
  className?: string;
  /** Clase de altura. Va aparte para que no choque con la de por defecto. */
  alto?: string;
  /** Lo decide el servidor: si el archivo no está, ni se pide. */
  disponible?: boolean;
};

/**
 * Usa /brand/logotipo.png e /brand/isotipo.png cuando existan.
 * Mientras no estén, cae en una marca dibujada para que nada se vea roto.
 */
export function Logotipo({
  variante = "completo",
  className = "",
  alto = "h-7",
  disponible = false,
}: Props) {
  const [falla, setFalla] = useState(false);
  const archivo = variante === "iso" ? "/brand/isotipo.png" : "/brand/logotipo.png";

  if (disponible && !falla) {
    return (
      // El archivo lo pone el usuario; next/image exige medidas que aún no conocemos.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={archivo}
        alt="ORVANTA"
        onError={() => setFalla(true)}
        className={`${alto} w-auto object-contain ${className}`}
      />
    );
  }

  if (variante === "iso") return <MarcaDibujada className={className} />;

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <MarcaDibujada />
      <span className="font-display text-[0.95rem] font-semibold uppercase tracking-[0.3em] text-ink">
        Orvanta
      </span>
    </span>
  );
}

function MarcaDibujada({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={`h-7 w-7 shrink-0 ${className}`}
      role="img"
      aria-label="ORVANTA"
    >
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeOpacity="0.28" />
      <circle cx="16" cy="16" r="7" fill="none" stroke="var(--color-electric-bright)" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="2.2" fill="var(--color-electric-bright)" />
      <path d="M16 1v5M16 26v5M1 16h5M26 16h5" stroke="currentColor" strokeOpacity="0.32" />
    </svg>
  );
}
