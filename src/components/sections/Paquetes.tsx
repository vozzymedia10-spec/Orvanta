"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { Boton } from "@/components/ui/Boton";
import { paquetes } from "@/lib/content";
import { site } from "@/lib/site";

const { adicional } = paquetes;
type Opcion = (typeof adicional.opciones)[number];

export function Paquetes() {
  const agenda = site.contacto.agenda || "#contacto";

  return (
    <section id="paquetes" className="relative isolate overflow-hidden py-28 sm:py-36">
      <ParedPlateada />

      <div className="relative mx-auto max-w-7xl px-6">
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

        {/* Los dos paquetes del método */}
        <div className="mx-auto mt-16 grid max-w-5xl gap-5 lg:grid-cols-2 lg:items-stretch">
          {paquetes.lista.map((p) => (
            <Reveal key={p.clave} variante="arriba" className="h-full">
              <TiltCard className="h-full" intensidad={5}>
                <article
                  /* Fondo opaco, no cristal: encima de la pared plateada un
                     panel translúcido se aclara y el texto pierde contraste. */
                  className={`relative flex h-full flex-col rounded-3xl border bg-void/92 p-8 backdrop-blur-xl ${
                    p.destacado
                      ? "border-electric-bright/35 glow-electric"
                      : "border-line"
                  }`}
                >
                  {p.destacado ? (
                    <span
                      aria-hidden
                      className="absolute -top-px left-1/2 block h-px w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-electric-bright to-transparent"
                    />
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
                    <p className="mt-2 font-display text-[0.78rem] uppercase tracking-[0.16em] text-electric-soft/80">
                      {p.promesa}
                    </p>
                  </header>

                  <p className="mt-5 text-sm leading-relaxed text-muted">{p.descripcion}</p>

                  <div className="mt-7 border-y border-line py-6">
                    <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
                      {p.precio}
                    </p>
                    <p className="mt-2 text-sm text-muted">{p.periodo}</p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {p.incluye.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                        <Tilde />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {p.nota ? (
                    <p className="mt-6 rounded-xl border border-electric-bright/25 bg-electric/10 px-4 py-3 text-xs leading-relaxed text-electric-soft">
                      {p.nota}
                    </p>
                  ) : null}

                  <div className="mt-8">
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
        </div>

        {/* Paquete adicional: la web, que se contrata aparte */}
        <div className="mx-auto mt-20 max-w-5xl">
          <Reveal variante="arriba">
            <div className="rounded-3xl border border-line bg-void/92 p-8 backdrop-blur-xl sm:p-10">
              <header className="text-center">
                <span className="mono-label text-electric-soft">{adicional.etiqueta}</span>
                <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
                  {adicional.titulo}
                </h3>
                <p className="mx-auto mt-4 max-w-[58ch] text-sm leading-relaxed text-muted">
                  {adicional.entrada}
                </p>
              </header>

              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {adicional.opciones.map((o) => (
                  <OpcionWeb key={o.clave} opcion={o} />
                ))}
              </div>

              <p className="mt-8 text-center text-xs leading-relaxed text-muted-soft">
                {adicional.notaPendiente}
              </p>

              <div className="mt-8 flex justify-center">
                <Boton href={agenda} variante="secundario" className="toque" magnetico={false}>
                  Pregunta por la web
                </Boton>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal variante="fade" className="mt-12 text-center">
          <p className="mx-auto max-w-[56ch] text-sm text-muted">{paquetes.pieDePagina}</p>
        </Reveal>
      </div>
    </section>
  );
}

/** Una opción de web con sus dos formas de pago, una debajo de la otra. */
function OpcionWeb({ opcion }: { opcion: Opcion }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white/[0.03] p-6">
      <h4 className="font-display text-lg font-medium tracking-tight text-ink">{opcion.nombre}</h4>
      <p className="mt-2 text-sm leading-relaxed text-muted">{opcion.resumen}</p>

      <div className="mt-6 flex-1 space-y-3">
        {opcion.formas.map((f, i) => (
          <div key={f.clave}>
            {i > 0 ? (
              <div aria-hidden className="flex items-center gap-3 py-3">
                <span className="h-px flex-1 bg-line" />
                <span className="font-display text-[0.65rem] uppercase tracking-[0.2em] text-muted-soft">
                  o
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>
            ) : null}

            <div className="rounded-xl border border-line bg-void/70 px-5 py-4">
              <span className="mono-label block text-[0.6rem] text-electric-soft">
                {f.etiqueta}
              </span>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {f.importe}
                </span>
                {f.mensual ? (
                  <>
                    <span className="text-sm text-muted-soft">+</span>
                    <span className="font-display text-xl font-medium tracking-[-0.02em] text-ink">
                      {f.mensual}
                    </span>
                  </>
                ) : null}
              </p>
              {f.nota ? <p className="mt-2 text-xs text-muted">{f.nota}</p> : null}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function Tilde() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" className="mt-1 shrink-0 text-electric-bright" aria-hidden>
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

/**
 * Pared de metal cepillado con el isotipo al fondo, parpadeando.
 * Los bordes se funden en negro para que el texto no pierda contraste.
 */
function ParedPlateada() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 pared-plata" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/isotipo.png"
        alt=""
        /* Arriba y grande: ahí la pared está despejada y el isotipo se ve
           entero, en vez de quedar tapado por las tarjetas. */
        className="iso-pared absolute left-1/2 top-[15%] w-[78vw] max-w-[33rem] -translate-x-1/2 object-contain"
      />
      <div className="absolute inset-0 pared-velo" />
    </div>
  );
}
