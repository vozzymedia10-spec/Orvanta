"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { metodo } from "@/lib/content";

/**
 * El método se cuenta en video. Dos cortes del mismo montaje:
 * el 16:9 para escritorio y el 1:1 para teléfono, donde un 16:9
 * dejaría el texto del panel demasiado pequeño para leerlo.
 */
const ANCHO = {
  video: "/videos/metodo-orvanta-16x9-1080.mp4",
  poster: "/videos/metodo-orvanta-16x9-poster.jpg",
};

const ANGOSTO = {
  video: "/videos/metodo-orvanta-1x1-720.mp4",
  poster: "/videos/metodo-orvanta-1x1-poster.jpg",
};

export function Metodo() {
  const reduce = usePrefersReducedMotion();
  /* La misma frontera que `md:` en Tailwind, para que el corte del video
     y la caja que lo encuadra cambien en el mismo punto. */
  const ancho = useMediaQuery("(min-width: 768px)");
  const fuente = ancho ? ANCHO : ANGOSTO;

  const caja = useRef<HTMLDivElement>(null);
  const [cerca, setCerca] = useState(false);

  /*
   * El archivo no se pide hasta que la sección se acerca. Dos razones:
   * `autoplay` baja el video entero aunque esté muy por debajo del pliegue,
   * y en el primer render el servidor todavía no sabe el ancho de pantalla,
   * así que esperar evita bajar el corte equivocado y luego el bueno.
   */
  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        setCerca(true);
        io.disconnect();
      },
      { rootMargin: "700px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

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

        <Reveal variante="escala" className="mt-14 sm:mt-16">
          <figure className="mx-auto max-w-4xl">
            <div className="glass group relative overflow-hidden rounded-3xl p-2 sm:p-3">
              <Esquinas />
              <div
                ref={caja}
                className="relative aspect-square overflow-hidden rounded-2xl bg-black md:aspect-video"
              >
                {/*
                  `key` fuerza un elemento nuevo al cambiar de corte: así el
                  navegador arranca limpio en vez de recargar la fuente a
                  mitad de reproducción.
                */}
                {cerca ? (
                  <video
                    key={fuente.video}
                    className="h-full w-full object-cover"
                    src={fuente.video}
                    poster={fuente.poster}
                    /* Sin movimiento automático: queda el póster y el control
                       para quien quiera verlo. */
                    autoPlay={!reduce}
                    loop={!reduce}
                    controls={reduce}
                    muted
                    playsInline
                    preload="metadata"
                    aria-label="El método ORVANTA, paso a paso"
                  />
                ) : null}
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-electric-soft/0 transition duration-700 group-hover:ring-electric-soft/20"
              />
            </div>

            {/* El video lleva el texto quemado; esta copia es la que leen
                los lectores de pantalla y los buscadores. */}
            <figcaption className="sr-only">
              <ol>
                {metodo.pasos.map((paso) => (
                  <li key={paso.numero}>
                    Paso {paso.numero} de 05. {paso.titulo}. {paso.resumen}{" "}
                    {paso.detalles.join(". ")}.
                  </li>
                ))}
              </ol>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal variante="fade" className="mt-12 text-center">
          <p className="mono-label">Cada paso alimenta al siguiente · sin atajos</p>
        </Reveal>
      </div>
    </section>
  );
}

function Esquinas() {
  const comun =
    "pointer-events-none absolute z-10 h-5 w-5 border-electric-soft/25 transition-colors duration-500 group-hover:border-electric-soft/70";
  return (
    <span aria-hidden>
      <span className={`${comun} left-4 top-4 border-l border-t`} />
      <span className={`${comun} right-4 top-4 border-r border-t`} />
      <span className={`${comun} bottom-4 left-4 border-b border-l`} />
      <span className={`${comun} bottom-4 right-4 border-b border-r`} />
    </span>
  );
}
