"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { HuecoLinea } from "@/components/ui/Hueco";
import { Boton } from "@/components/ui/Boton";
import { paquetes } from "@/lib/content";
import { site } from "@/lib/site";

export function Paquetes() {
  return (
    <section id="paquetes" className="relative py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          etiqueta={paquetes.etiqueta}
          titulo={
            <>
              Cómo trabajar <span className="text-electric-grad">con ORVANTA</span>
            </>
          }
          entrada={paquetes.entrada}
          alineacion="centro"
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {paquetes.lista.map((p) => (
            <Reveal key={p.clave} variante="arriba" className="h-full">
              <TiltCard className="h-full" intensidad={5}>
                <article
                  className={`relative flex h-full flex-col rounded-3xl p-8 ${
                    p.destacado
                      ? "glass-strong glow-electric lg:-mt-4 lg:mb-[-1rem]"
                      : "glass"
                  }`}
                >
                  {p.destacado ? (
                    <span className="absolute -top-px left-1/2 -translate-x-1/2">
                      <span className="block h-px w-24 bg-gradient-to-r from-transparent via-electric-bright to-transparent" />
                    </span>
                  ) : null}

                  <header>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                        {p.nombre}
                      </h3>
                      {p.destacado ? (
                        <span className="rounded-full border border-electric-bright/40 bg-electric/10 px-2.5 py-1 font-display text-[0.6rem] uppercase tracking-[0.18em] text-electric-soft">
                          El más pedido
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 font-display text-[0.78rem] uppercase tracking-[0.16em] text-electric-soft/70">
                      {p.promesa}
                    </p>
                  </header>

                  <p className="mt-5 text-sm leading-relaxed text-muted">{p.descripcion}</p>

                  <div className="mt-7 border-y border-line py-6">
                    <p className="flex items-baseline gap-2">
                      <HuecoLinea>Precio {p.precio}</HuecoLinea>
                    </p>
                    <p className="mt-2.5 text-xs text-muted-soft">{p.notaPrecio}</p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {p.incluye.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 14 14"
                          className="mt-1 shrink-0 text-electric-bright"
                          aria-hidden
                        >
                          <path
                            d="M2.5 7.4l3 3 6-6.4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Boton
                      href={site.contacto.agenda || "#contacto"}
                      variante={p.destacado ? "primario" : "secundario"}
                      className="toque w-full"
                      magnetico={false}
                    >
                      Agenda una llamada
                    </Boton>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal variante="fade" className="mt-12 text-center">
          <p className="mx-auto max-w-[56ch] text-sm text-muted">{paquetes.pieDePagina}</p>
        </Reveal>
      </div>
    </section>
  );
}
