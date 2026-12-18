"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { preguntas } from "@/lib/content";

export function Preguntas() {
  const [abierta, setAbierta] = useState<number | null>(0);

  return (
    <section id="preguntas" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <SectionHeading
              etiqueta={preguntas.etiqueta}
              titulo={
                <>
                  Lo que suelen <span className="text-electric-grad">preguntarnos</span>
                </>
              }
            />
            <Reveal variante="fade" className="mt-8">
              <p className="max-w-[40ch] text-sm leading-relaxed text-muted">
                Si tu duda no está aquí, pregúntala en la llamada. Respondemos con lo que sabemos y
                decimos cuando algo no lo sabemos todavía.
              </p>
            </Reveal>
          </div>

          <ul className="divide-y divide-line border-y border-line">
            {preguntas.lista.map((item, i) => {
              const activa = abierta === i;
              return (
                <li key={item.pregunta}>
                  <Reveal variante="fade" className="block">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setAbierta(activa ? null : i)}
                        aria-expanded={activa}
                        aria-controls={`respuesta-${i}`}
                        className="toque group flex w-full items-baseline gap-5 py-6 text-left"
                      >
                        <span className="font-display text-[0.68rem] tabular-nums tracking-[0.2em] text-muted-soft transition-colors group-hover:text-electric-soft">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 font-display text-[1.02rem] font-medium leading-snug tracking-tight text-ink sm:text-[1.1rem]">
                          {item.pregunta}
                        </span>
                        <span
                          aria-hidden
                          className={`mt-1 shrink-0 text-electric-soft/70 transition-transform duration-500 ${
                            activa ? "rotate-45" : ""
                          }`}
                        >
                          <svg width="14" height="14" viewBox="0 0 14 14">
                            <path
                              d="M7 1.5v11M1.5 7h11"
                              stroke="currentColor"
                              strokeWidth="1.3"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`respuesta-${i}`}
                      hidden={!activa}
                      className="grid grid-cols-[auto_1fr] gap-5 pb-7"
                    >
                      <span aria-hidden className="w-[1.6rem]" />
                      <p className="max-w-[62ch] text-sm leading-relaxed text-muted">
                        {item.respuesta}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
