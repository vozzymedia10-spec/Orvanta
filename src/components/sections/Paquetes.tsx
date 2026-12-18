"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Boton } from "@/components/ui/Boton";
import { PantallaInvestigacion } from "@/components/ui/PantallaInvestigacion";
import { paquetes } from "@/lib/content";
import { site } from "@/lib/site";

const { adicional } = paquetes;
type Opcion = (typeof adicional.opciones)[number];

export function Paquetes() {
  const agenda = site.contacto.agenda || "#contacto";

  return (
    <section
      id="paquetes"
      className="relative isolate overflow-hidden py-28 sm:py-36"
    >
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          etiqueta={paquetes.etiqueta}
          titulo={
            <>
              Cómo trabajar{" "}
              <span className="text-electric-grad">con ORVANTA</span>
            </>
          }
          entrada={paquetes.entrada}
          alineacion="centro"
        />

        {/* Los tres en fila, flotando sobre la pantalla de la laptop */}
        <div className="relative mx-auto mt-16 max-w-[62rem]">
          <PantallaInvestigacion />

          <div className="relative grid gap-4 lg:grid-cols-3 lg:items-stretch">
            {paquetes.lista.map((p) => (
              <Reveal key={p.clave} variante="arriba" className="h-full">
                <TiltCard className="h-full" intensidad={5}>
                  <article
                    className={`holo flex h-full flex-col rounded-2xl p-5 ${p.destacado ? "holo-fuerte" : ""}`}
                  >
                    <header>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                          {p.nombre}
                        </h3>
                        {p.destacado ? <Sello>El más pedido</Sello> : null}
                      </div>
                      <p className="mt-2 font-display text-[0.68rem] leading-snug uppercase tracking-[0.14em] text-electric-soft/85">
                        {p.promesa}
                      </p>
                    </header>

                    <p className="mt-3.5 text-[0.8rem] leading-relaxed text-muted">
                      {p.descripcion}
                    </p>

                    <div className="mt-4 border-y border-electric-bright/15 py-3.5">
                      <p className="font-display text-[1.7rem] font-semibold tracking-[-0.03em] text-ink">
                        {p.precio}
                      </p>
                      <p className="mt-1 text-[0.8rem] text-muted">
                        {p.periodo}
                      </p>
                    </div>

                    <ul className="mt-4 flex-1 space-y-2">
                      {p.incluye.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-[0.8rem] leading-relaxed text-ink/85"
                        >
                          <Tilde />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {p.nota ? (
                      <p className="mt-4 rounded-lg border border-electric-bright/25 bg-electric/12 px-3 py-2 text-[0.7rem] leading-relaxed text-electric-soft">
                        {p.nota}
                      </p>
                    ) : null}

                    <div className="mt-5">
                      <Boton
                        href={agenda}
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

            <Reveal variante="arriba" className="h-full">
              <TiltCard className="h-full" intensidad={5}>
                <article className="holo flex h-full flex-col rounded-2xl p-5">
                  <header>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                        {adicional.titulo}
                      </h3>
                      <Sello>{adicional.etiqueta}</Sello>
                    </div>
                    <p className="mt-2 font-display text-[0.68rem] leading-snug uppercase tracking-[0.14em] text-electric-soft/85">
                      Se contrata aparte
                    </p>
                  </header>

                  <p className="mt-3.5 text-[0.8rem] leading-relaxed text-muted">
                    {adicional.entrada}
                  </p>

                  <div className="mt-4 flex-1 space-y-2.5 border-t border-electric-bright/15 pt-4">
                    {adicional.opciones.map((o) => (
                      <OpcionWeb key={o.clave} opcion={o} />
                    ))}
                  </div>

                  <div className="mt-5">
                    <Boton
                      href={agenda}
                      variante="secundario"
                      className="toque w-full"
                      magnetico={false}
                    >
                      Pregunta por la web
                    </Boton>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          </div>
        </div>

        <Reveal variante="fade" className="mx-auto mt-10 max-w-3xl text-center">
          <p className="text-xs leading-relaxed text-muted-soft">
            {adicional.notaPendiente}
          </p>
        </Reveal>

        <Reveal variante="fade" className="mt-8 text-center">
          <p className="mx-auto max-w-[56ch] text-sm text-muted">
            {paquetes.pieDePagina}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** Una opción de web: el nombre y sus dos formas de pago, en una línea cada una. */
function OpcionWeb({ opcion }: { opcion: Opcion }) {
  const [unico, cuotas] = opcion.formas;

  return (
    <div className="rounded-xl border border-white/10 bg-void/45 px-3.5 py-2.5">
      <p className="font-display text-[0.86rem] font-medium tracking-tight text-ink">
        {opcion.nombre}
      </p>

      <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[0.82rem] text-ink/85">
        <span className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
          {unico.importe}
        </span>
        <span className="text-muted">de una vez</span>
      </p>

      <p className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-[0.82rem] text-ink/85">
        <span className="text-muted-soft">o</span>
        <span className="font-display text-base font-medium tracking-[-0.02em] text-ink">
          {cuotas.importe}
        </span>
        <span className="text-muted">+</span>
        <span className="font-display text-base font-medium tracking-[-0.02em] text-ink">
          {cuotas.mensual}
        </span>
      </p>

      {cuotas.nota ? (
        <p className="mt-1.5 text-[0.72rem] text-muted">{cuotas.nota}</p>
      ) : null}
    </div>
  );
}

function Sello({ children }: { children: React.ReactNode }) {
  return (
    <span className="shrink-0 rounded-full border border-electric-bright/40 bg-electric/12 px-2 py-1 font-display text-[0.55rem] uppercase tracking-[0.16em] text-electric-soft">
      {children}
    </span>
  );
}

function Tilde() {
  return (
    <svg
      width="12"
      height="12"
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
  );
}
