"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useEsEscritorio } from "@/hooks/useMediaQuery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { metodo } from "@/lib/content";

const HoloNucleo = dynamic(
  () => import("@/components/ui/HoloNucleo").then((m) => m.HoloNucleo),
  { ssr: false },
);

export function Metodo() {
  const seccion = useRef<HTMLDivElement>(null);
  const linea = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const escritorio = useEsEscritorio();

  useEffect(() => {
    if (reduce) return;
    const host = seccion.current;
    if (!host) return;

    const ctx = gsap.context(() => {
      /* La línea que conecta los pasos se dibuja con el scroll */
      if (linea.current) {
        gsap.fromTo(
          linea.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: host,
              start: "top 72%",
              end: "bottom 78%",
              scrub: 0.5,
            },
          },
        );
      }

      /* Cada paso se arma al entrar: gira, se enfoca y aterriza */
      gsap.utils.toArray<HTMLElement>("[data-paso]").forEach((paso, i) => {
        const lado = i % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          paso,
          {
            opacity: 0,
            y: 80,
            z: -180,
            rotationY: 16 * lado,
            rotationX: -8,
            filter: "blur(14px)",
          },
          {
            opacity: 1,
            y: 0,
            z: 0,
            rotationY: 0,
            rotationX: 0,
            filter: "blur(0px)",
            ease: "power2.out",
            scrollTrigger: {
              trigger: paso,
              start: "top 88%",
              end: "top 52%",
              scrub: 0.6,
            },
          },
        );

        /* El nodo se enciende cuando el paso queda en el centro */
        const nodo = paso.querySelector("[data-nodo]");
        if (nodo) {
          gsap.to(nodo, {
            scale: 1,
            opacity: 1,
            boxShadow: "0 0 0 6px rgba(11,95,255,0.14), 0 0 26px 4px rgba(61,139,255,0.65)",
            duration: 0.5,
            ease: "back.out(2)",
            scrollTrigger: { trigger: paso, start: "top 72%", once: true },
          });
        }
      });
    }, host);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section id="metodo" className="relative overflow-hidden py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line-strong to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(11,95,255,0.10),transparent_66%)] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          etiqueta={metodo.etiqueta}
          titulo={
            <>
              Cinco pasos, <span className="text-electric-grad">en este orden</span>
            </>
          }
          entrada={metodo.entrada}
          alineacion="centro"
        />

        {/* Detalle 3D: núcleo holográfico (solo escritorio, se carga aparte) */}
        {escritorio && !reduce ? (
          <div className="pointer-events-none mt-10 h-48 w-full">
            <HoloNucleo />
          </div>
        ) : (
          <div className="mt-10" />
        )}

        <div ref={seccion} className="relative mt-6 [perspective:1400px]">
          {/* Riel vertical */}
          <div
            aria-hidden
            className="absolute left-[21px] top-2 bottom-10 w-px bg-line md:left-1/2 md:-translate-x-1/2"
          >
            <div
              ref={linea}
              className="h-full w-full origin-top bg-gradient-to-b from-electric-soft via-electric to-electric/0 shadow-[0_0_14px_1px_rgba(11,95,255,0.6)]"
            />
          </div>

          <ol className="relative space-y-6 md:space-y-2">
            {metodo.pasos.map((paso, i) => {
              const derecha = i % 2 === 1;
              return (
                <li
                  key={paso.numero}
                  data-paso
                  className="relative pl-14 md:grid md:grid-cols-2 md:items-center md:gap-14 md:pl-0 [transform-style:preserve-3d]"
                >
                  {/* Nodo */}
                  <span
                    data-nodo
                    aria-hidden
                    className="absolute left-[14px] top-9 z-10 h-3.5 w-3.5 scale-50 rounded-full border border-electric-soft/60 bg-electric opacity-40 md:left-1/2 md:-translate-x-1/2"
                  />

                  <div className={derecha ? "md:col-start-2" : "md:col-start-1 md:row-start-1"}>
                    <article className="glass group relative overflow-hidden rounded-2xl p-7 transition-colors duration-500 hover:border-line-strong sm:p-8">
                      {/* Esquinas tipo holograma */}
                      <Esquinas />
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-4xl font-semibold tracking-[-0.04em] text-electric-soft/25 transition-colors duration-500 group-hover:text-electric-soft/50">
                          {paso.numero}
                        </span>
                        <h3 className="font-display text-xl font-medium leading-tight tracking-tight text-ink sm:text-2xl">
                          {paso.titulo}
                        </h3>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                        {paso.resumen}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                        {paso.detalles.map((d) => (
                          <li key={d} className="flex gap-3 text-sm text-muted">
                            <span
                              aria-hidden
                              className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-electric-bright"
                            />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>

                  {/* Espacio del otro lado en escritorio */}
                  <div className="hidden md:block" aria-hidden />
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal variante="fade" className="mt-16 text-center">
          <p className="mono-label">
            Cada paso alimenta al siguiente · sin atajos
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Esquinas() {
  const comun =
    "pointer-events-none absolute h-4 w-4 border-electric-soft/25 transition-colors duration-500 group-hover:border-electric-soft/70";
  return (
    <span aria-hidden>
      <span className={`${comun} left-3 top-3 border-l border-t`} />
      <span className={`${comun} right-3 top-3 border-r border-t`} />
      <span className={`${comun} bottom-3 left-3 border-b border-l`} />
      <span className={`${comun} bottom-3 right-3 border-b border-r`} />
    </span>
  );
}
