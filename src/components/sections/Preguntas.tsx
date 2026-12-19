"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { RostroAnalista } from "@/components/ui/RostroAnalista";
import { preguntas } from "@/lib/content";

export function Preguntas() {
  /* Cada pregunta se abre por su cuenta. En dos columnas, abrir una y cerrar
     la otra haría saltar la rejilla entera. */
  const [abiertas, setAbiertas] = useState<number[]>([0]);

  const alternar = (i: number) =>
    setAbiertas((previas) =>
      previas.includes(i) ? previas.filter((n) => n !== i) : [...previas, i],
    );

  return (
    <section
      id="preguntas"
      className="relative isolate overflow-hidden py-20 sm:py-28"
    >
      <RostroAnalista />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          etiqueta={preguntas.etiqueta}
          titulo={
            <>
              Lo que suelen{" "}
              <span className="text-electric-grad">preguntarnos</span>
            </>
          }
          entrada="Si tu duda no está aquí, pregúntala en la llamada. Respondemos con lo que sabemos y decimos cuándo algo no lo sabemos todavía."
          className="max-w-[46rem]"
        />

        <ul className="mt-12 grid gap-3 md:grid-cols-2 md:items-start lg:max-w-[46rem]">
          {preguntas.lista.map((item, i) => {
            const activa = abiertas.includes(i);
            return (
              <li key={item.pregunta}>
                <Reveal variante="fade" className="block">
                  <div
                    className={`rounded-xl border backdrop-blur-sm transition-colors duration-300 ${
                      activa
                        ? "border-electric-bright/35 bg-electric/[0.07]"
                        : "border-line bg-void/55 hover:border-electric-bright/25"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => alternar(i)}
                        aria-expanded={activa}
                        aria-controls={`respuesta-${i}`}
                        className="toque group flex w-full items-start gap-3 px-4 py-3.5 text-left"
                      >
                        <span className="mt-[0.15rem] font-display text-[0.62rem] tabular-nums tracking-[0.18em] text-muted-soft transition-colors group-hover:text-electric-soft">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 font-display text-[0.92rem] font-medium leading-snug tracking-tight text-ink">
                          {item.pregunta}
                        </span>
                        <span
                          aria-hidden
                          className={`mt-[0.2rem] shrink-0 text-electric-soft/70 transition-transform duration-400 ${
                            activa ? "rotate-45" : ""
                          }`}
                        >
                          <svg width="12" height="12" viewBox="0 0 14 14">
                            <path
                              d="M7 1.5v11M1.5 7h11"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`respuesta-${i}`}
                      hidden={!activa}
                      className="px-4 pb-4 pl-[3.1rem]"
                    >
                      <p className="text-[0.82rem] leading-relaxed text-muted">
                        {item.respuesta}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
