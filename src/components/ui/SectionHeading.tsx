import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  etiqueta: string;
  titulo: ReactNode;
  entrada?: string;
  alineacion?: "izquierda" | "centro";
  className?: string;
};

export function SectionHeading({
  etiqueta,
  titulo,
  entrada,
  alineacion = "izquierda",
  className = "",
}: Props) {
  const centro = alineacion === "centro";
  return (
    <header
      className={`${centro ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <Reveal variante="fade" className={`flex items-center gap-3 ${centro ? "justify-center" : ""}`}>
        <span className="h-px w-8 bg-gradient-to-r from-electric to-transparent" />
        <span className="mono-label">{etiqueta}</span>
      </Reveal>

      <Reveal
        as="h2"
        variante="desenfoque"
        className="mt-6 font-display text-[clamp(2rem,5.2vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-cinema text-balance-pretty"
      >
        {titulo}
      </Reveal>

      {entrada ? (
        <Reveal
          as="p"
          variante="arriba"
          retraso={0.05}
          className="mt-6 max-w-2xl text-[0.975rem] leading-relaxed text-muted sm:text-base"
          style={centro ? { marginInline: "auto" } : undefined}
        >
          {entrada}
        </Reveal>
      ) : null}
    </header>
  );
}
