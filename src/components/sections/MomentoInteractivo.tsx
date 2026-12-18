"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Hueco } from "@/components/ui/Hueco";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const CAPAS = [
  {
    clave: "siente",
    pregunta: "Qué siente",
    extraemos:
      "Los miedos y frustraciones con los que llega, dichos con sus palabras y no con las nuestras.",
  },
  {
    clave: "busca",
    pregunta: "Qué busca",
    extraemos:
      "El resultado que persigue de verdad y cómo lo nombra cuando pregunta o compara.",
  },
  {
    clave: "frena",
    pregunta: "Qué lo frena",
    extraemos:
      "La objeción concreta que aparece justo antes de decidir y que casi nunca dice en voz alta.",
  },
];

const DURACION_MS = 1400;

export function MomentoInteractivo() {
  const contenedor = useRef<HTMLDivElement>(null);
  const progreso = useRef(0);
  const sentido = useRef<1 | -1>(-1);
  const rafId = useRef<number | null>(null);
  const ultimo = useRef(0);

  const [terminado, setTerminado] = useState(false);
  const [sosteniendo, setSosteniendo] = useState(false);
  const reduce = usePrefersReducedMotion();

  // Con movimiento reducido el estado final se da hecho, sin sostener nada.
  const completo = reduce || terminado;

  const escribir = useCallback((p: number) => {
    contenedor.current?.style.setProperty("--p", p.toFixed(3));
  }, []);

  /* El bucle se guarda en una ref para poder llamarse a sí mismo. */
  const ticRef = useRef<(ahora: number) => void>(() => {});

  const tic = useCallback(
    (ahora: number) => {
      const dt = Math.min(100, ahora - (ultimo.current || ahora));
      ultimo.current = ahora;

      // Al soltar antes de tiempo baja suave: nunca salta a cero.
      const paso = (dt / DURACION_MS) * (sentido.current === 1 ? 1 : -0.72);
      progreso.current = Math.min(1, Math.max(0, progreso.current + paso));
      escribir(progreso.current);

      if (progreso.current >= 1) {
        setTerminado(true);
        rafId.current = null;
        ultimo.current = 0;
        return;
      }
      if (progreso.current <= 0 && sentido.current === -1) {
        rafId.current = null;
        ultimo.current = 0;
        return;
      }
      rafId.current = requestAnimationFrame(ticRef.current);
    },
    [escribir],
  );

  useEffect(() => {
    ticRef.current = tic;
  }, [tic]);

  /* Movimiento reducido: el panel ya queda armado y el bucle se detiene. */
  useEffect(() => {
    if (!reduce) return;
    progreso.current = 1;
    escribir(1);
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
  }, [reduce, escribir]);

  const arrancar = useCallback(() => {
    if (reduce || completo) return;
    sentido.current = 1;
    setSosteniendo(true);
    if (rafId.current === null) rafId.current = requestAnimationFrame(ticRef.current);
  }, [completo, reduce]);

  const soltar = useCallback(() => {
    if (reduce || completo) return;
    sentido.current = -1;
    setSosteniendo(false);
    if (rafId.current === null) rafId.current = requestAnimationFrame(ticRef.current);
  }, [completo, reduce]);

  useEffect(
    () => () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    },
    [],
  );

  return (
    <section
      id="analisis"
      aria-label="Cómo se ve el análisis del cliente ideal"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal variante="escala">
          <div
            ref={contenedor}
            className="panel-analisis glass-strong relative overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-14"
          >
            {/* Barrido del escáner, atado al progreso del sostenido */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-full opacity-[calc(1_-_var(--p))]"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, rgba(61,139,255,0.16), transparent)",
                transform: "translateY(calc(var(--p) * 100% - 50%))",
                height: "50%",
              }}
            />

            <div className="relative text-center">
              <span className="mono-label">El paso que casi nadie da</span>
              <h2 className="mx-auto mt-5 max-w-[22ch] font-display text-[clamp(1.6rem,4vw,2.5rem)] leading-tight font-semibold tracking-[-0.03em] text-cinema">
                Lo que se ve, y lo que hay debajo
              </h2>
              <p className="mx-auto mt-4 max-w-[52ch] text-sm leading-relaxed text-muted">
                En la superficie solo se ve un cliente que no compra. Mantén presionado para ver las
                tres capas que levanta nuestro análisis.
              </p>
            </div>

            {/* La superficie se desvanece mientras aparece lo de abajo */}
            <div className="relative mt-10">
              <div
                aria-hidden={completo}
                className="grid place-items-center pb-8 text-center"
                style={{
                  opacity: "calc(1 - var(--p) * 1.3)",
                  transform: "scale(calc(1 - var(--p) * 0.04))",
                }}
              >
                <p className="font-display text-[clamp(1.3rem,3vw,1.85rem)] font-medium tracking-[-0.02em] text-muted">
                  «Publico todos los días y no vendo.»
                </p>
              </div>

              <ul className="grid gap-4 sm:grid-cols-3">
                {CAPAS.map((capa, i) => (
                  <li
                    key={capa.clave}
                    className="rounded-2xl border border-line p-5"
                    style={
                      {
                        // Cada capa llega escalonada dentro del mismo sostenido.
                        // El marco se insinúa desde el principio: el sitio reservado
                        // se lee como tres capas por descubrir, no como un hueco.
                        "--kc": `clamp(0, (var(--p) - ${(i * 0.16).toFixed(2)}) * 2.6, 1)`,
                        opacity: "calc(0.68 + 0.32 * var(--kc))",
                        borderColor: "color-mix(in oklab, var(--color-electric-soft) calc(var(--kc) * 26%), var(--color-line))",
                        transform: "translateY(calc((1 - var(--kc)) * 14px))",
                      } as React.CSSProperties
                    }
                  >
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-electric-soft/80">
                      0{i + 1}
                    </span>
                    <h3 className="mt-2.5 font-display text-base font-medium tracking-tight text-ink">
                      {capa.pregunta}
                    </h3>
                    {/* En reposo el contenido se insinúa desenfocado: hay algo ahí,
                        todavía sin resolver. Al sostener, enfoca. */}
                    <div
                      style={{
                        opacity: "calc(0.5 + 0.5 * var(--kc))",
                        filter: "blur(calc((1 - var(--kc)) * 6px))",
                      }}
                    >
                      <p className="mt-2.5 text-[0.82rem] leading-relaxed text-muted">
                        {capa.extraemos}
                      </p>
                      <Hueco
                        titulo="Hallazgo de tu negocio"
                        nota="Se completa con la investigación"
                        className="mt-4 !p-4"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* El control */}
            <div className="mt-10 flex flex-col items-center gap-3">
              <button
                type="button"
                onPointerDown={arrancar}
                onPointerUp={soltar}
                onPointerLeave={soltar}
                onPointerCancel={soltar}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    arrancar();
                  }
                }}
                onKeyUp={(e) => {
                  if (e.key === "Enter" || e.key === " ") soltar();
                }}
                aria-pressed={sosteniendo}
                className="toque group relative select-none overflow-hidden rounded-full border border-line-strong bg-white/[0.04] px-7 py-3.5 font-display text-[0.8rem] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-electric-bright/50"
                style={{ touchAction: "none" }}
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 bg-electric/35"
                  style={{ width: "calc(var(--p) * 100%)" }}
                />
                <span className="relative">
                  {completo ? "Análisis completo" : "Mantén presionado para investigar"}
                </span>
              </button>

              <p className="text-xs text-muted-soft">
                {completo
                  ? "Así se ve el punto de partida de cualquier proyecto con nosotros."
                  : "Suéltalo y vuelve a la superficie."}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
