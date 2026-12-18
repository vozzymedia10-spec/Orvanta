"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { problema } from "@/lib/content";

export function Problema() {
  return (
    <section id="problema" className="relative py-28 sm:py-36">
      {/* Resplandor lateral */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(11,95,255,0.12),transparent_68%)] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          etiqueta={problema.etiqueta}
          titulo={
            <>
              Negocios que publican todos los días{" "}
              <span className="text-electric-grad">y aun así no venden</span>
            </>
          }
          entrada={problema.entrada}
        />

        <div className="mt-16 grid gap-4 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {problema.sintomas.map((s, i) => (
            <Reveal key={s.titulo} variante="arriba" className="h-full">
              <TiltCard className="h-full" intensidad={5}>
                <article className="glass flex h-full flex-col gap-3 rounded-2xl p-7 transition-colors duration-500 hover:border-line-strong">
                  <span className="font-display text-xs tracking-[0.18em] text-electric-soft/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-medium tracking-tight text-ink">
                    {s.titulo}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{s.texto}</p>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal variante="escala" className="mt-14 sm:mt-20">
          <div className="glass-strong relative overflow-hidden rounded-3xl px-7 py-12 text-center sm:px-16 sm:py-16">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-bright/70 to-transparent"
            />
            <p className="mono-label">Lo que cambia con ORVANTA</p>
            <p className="mx-auto mt-6 max-w-3xl font-display text-[clamp(1.25rem,2.8vw,2rem)] leading-snug font-medium tracking-[-0.02em] text-ink text-balance-pretty">
              {problema.cierre}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
