"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { servicios } from "@/lib/content";

export function Servicios() {
  const filas = useRef<(HTMLLIElement | null)[]>([]);
  const [activo, setActivo] = useState(0);

  /* La fila que cruza el centro de la pantalla manda en el panel fijo. */
  useEffect(() => {
    const nodos = filas.current.filter(Boolean) as HTMLLIElement[];
    if (!nodos.length) return;

    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            const i = nodos.indexOf(e.target as HTMLLIElement);
            if (i >= 0) setActivo(i);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    nodos.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const servicioActivo = servicios.lista[activo];

  return (
    <section id="servicios" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          {/* Panel fijo */}
          <div className="lg:sticky lg:top-28 lg:h-fit lg:self-start">
            <Reveal variante="fade" className="flex items-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-electric to-transparent" />
              <span className="mono-label">{servicios.etiqueta}</span>
            </Reveal>

            <Reveal
              as="h2"
              variante="desenfoque"
              className="mt-6 font-display text-[clamp(2rem,5vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-cinema"
            >
              Lo que hacemos
            </Reveal>

            <Reveal
              as="p"
              variante="arriba"
              className="mt-6 max-w-[48ch] text-[0.95rem] leading-relaxed text-muted"
            >
              {servicios.entrada}
            </Reveal>

            {/* Detalle del servicio activo */}
            <Reveal variante="escala" className="mt-10 hidden lg:block">
              <div className="glass relative overflow-hidden rounded-2xl p-7">
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-bright/50 to-transparent"
                />
                <div className="flex items-baseline justify-between gap-4">
                  <span className="mono-label">Incluye</span>
                  <span className="font-display text-5xl font-semibold tracking-[-0.05em] text-electric-soft/25 tabular-nums">
                    {String(activo + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-medium tracking-tight text-ink">
                  {servicioActivo.titulo}
                </h3>

                <ul className="mt-5 space-y-3 border-t border-line pt-5">
                  {servicioActivo.incluye.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span
                        aria-hidden
                        className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-electric-bright"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Las filas */}
          <ol className="relative">
            {servicios.lista.map((s, i) => {
              const esActivo = i === activo;
              return (
                <li
                  key={s.clave}
                  ref={(el) => {
                    filas.current[i] = el;
                  }}
                  className="border-t border-line last:border-b"
                >
                  <Reveal variante="arriba" className="block">
                    <div className="group relative grid gap-5 py-9 sm:grid-cols-[auto_1fr] sm:gap-7">
                      {/* La barra del acento marca la fila activa sin apagar el texto */}
                      <span
                        aria-hidden
                        className={`absolute -left-4 top-9 w-px bg-electric-bright transition-all duration-500 ${
                          esActivo ? "h-10 opacity-100" : "h-0 opacity-0"
                        }`}
                      />
                      <span
                        className={`font-mono text-[0.7rem] uppercase tracking-[0.2em] tabular-nums transition-colors duration-500 ${
                          esActivo ? "text-electric-bright" : "text-muted-soft"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <h3
                          className={`font-display text-[1.45rem] font-medium leading-tight tracking-[-0.02em] transition-colors duration-500 sm:text-[1.75rem] ${
                            esActivo ? "text-white" : "text-ink/80"
                          }`}
                        >
                          {s.titulo}
                        </h3>
                        <p className="mt-3.5 max-w-[56ch] text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                          {s.texto}
                        </p>

                        {/* En pantallas chicas el detalle viaja con la fila */}
                        <ul className="mt-5 space-y-2.5 lg:hidden">
                          {s.incluye.map((item) => (
                            <li key={item} className="flex gap-3 text-sm text-muted">
                              <span
                                aria-hidden
                                className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-electric-bright"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
