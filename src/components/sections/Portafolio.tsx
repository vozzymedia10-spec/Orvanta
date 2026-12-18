"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Hueco } from "@/components/ui/Hueco";
import { portafolio } from "@/lib/content";

const SPANS: Record<string, string> = {
  alto: "row-span-2 aspect-[9/16] sm:aspect-auto",
  ancho: "sm:col-span-2 aspect-video",
  normal: "aspect-[4/5]",
};

export function Portafolio() {
  return (
    <section id="portafolio" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            etiqueta={portafolio.etiqueta}
            titulo={
              <>
                Trabajo <span className="text-electric-grad">reciente</span>
              </>
            }
            entrada={portafolio.entrada}
          />

          <Reveal variante="fade" className="lg:pb-3">
            <p className="chip max-w-[34ch] px-4 py-3 text-xs leading-relaxed text-muted">
              {portafolio.aviso}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4 sm:mt-18 sm:grid-cols-2 lg:grid-cols-4">
          {portafolio.piezas.map((pieza) => (
            <Reveal
              key={pieza.id}
              variante="escala"
              className={`${SPANS[pieza.span] ?? SPANS.normal}`}
            >
              <TiltCard className="h-full" intensidad={6}>
                <Hueco
                  titulo={pieza.formato}
                  nota={pieza.nota}
                  className="h-full min-h-[11rem]"
                />
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal variante="fade" className="mt-10">
          <p className="mono-label">
            Sustituye cada marcador por tu video o imagen en /public/portafolio
          </p>
        </Reveal>
      </div>
    </section>
  );
}
