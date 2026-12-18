"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Boton } from "@/components/ui/Boton";
import { HuecoLinea } from "@/components/ui/Hueco";
import { contacto } from "@/lib/content";
import { site } from "@/lib/site";

type Estado = "quieto" | "enviando" | "listo" | "error";

export function Contacto() {
  const [estado, setEstado] = useState<Estado>("quieto");
  const f = contacto.formulario;

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(e.currentTarget));
    setEstado("enviando");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      setEstado(res.ok ? "listo" : "error");
    } catch {
      setEstado("error");
    }
  };

  const campo =
    "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-ink outline-none transition-colors duration-300 placeholder:text-muted-soft focus:border-electric-bright/60";

  return (
    <section id="contacto" className="relative py-28 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(11,95,255,0.13),transparent_66%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          etiqueta={contacto.etiqueta}
          titulo={
            <>
              Agenda <span className="text-electric-grad">una llamada</span>
            </>
          }
          entrada={contacto.entrada}
          alineacion="centro"
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          {/* Formulario */}
          <Reveal variante="arriba">
            <div className="glass-strong rounded-3xl p-7 sm:p-10">
              {estado === "listo" ? (
                <div className="grid min-h-[22rem] place-items-center text-center">
                  <div>
                    <span
                      aria-hidden
                      className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-electric-bright/40 bg-electric/10 text-electric-soft"
                    >
                      <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
                        <path
                          d="M5 11.6l4 4 8-9"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <p className="mx-auto mt-6 max-w-[42ch] text-[0.95rem] leading-relaxed text-ink">
                      {f.exito}
                    </p>
                    <button
                      type="button"
                      onClick={() => setEstado("quieto")}
                      className="toque mt-6 text-xs uppercase tracking-[0.18em] text-muted underline-offset-4 hover:text-ink hover:underline"
                    >
                      Enviar otro mensaje
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={enviar} className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm">
                    <span className="mono-label">{f.nombre}</span>
                    <input name="nombre" required autoComplete="name" className={campo} />
                  </label>

                  <label className="grid gap-2 text-sm">
                    <span className="mono-label">{f.email}</span>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className={campo}
                    />
                  </label>

                  <label className="grid gap-2 text-sm">
                    <span className="mono-label">{f.negocio}</span>
                    <input name="negocio" autoComplete="organization" className={campo} />
                  </label>

                  <label className="grid gap-2 text-sm">
                    <span className="mono-label">{f.tipo}</span>
                    <select name="tipo" className={campo} defaultValue={f.tipos[0]}>
                      {f.tipos.map((t) => (
                        <option key={t} value={t} className="bg-carbon">
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="grid gap-2 text-sm sm:col-span-2">
                    <span className="mono-label">{f.mensaje}</span>
                    <textarea name="mensaje" rows={4} required className={`${campo} resize-y`} />
                  </label>

                  <div className="sm:col-span-2">
                    <Boton
                      type="submit"
                      variante="primario"
                      className="toque w-full sm:w-auto"
                      disabled={estado === "enviando"}
                      magnetico={false}
                    >
                      {estado === "enviando" ? f.enviando : f.enviar}
                    </Boton>

                    {estado === "error" ? (
                      <p role="alert" className="mt-4 text-sm text-electric-soft">
                        {f.error}
                      </p>
                    ) : null}

                    <p className="mt-5 text-xs leading-relaxed text-muted-soft">{f.aviso}</p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>

          {/* Canales directos */}
          <Reveal variante="arriba" retraso={0.06}>
            <div className="glass flex h-full flex-col gap-6 rounded-3xl p-7 sm:p-8">
              <div>
                <h3 className="mono-label">Por si prefieres escribir</h3>
                <ul className="mt-5 space-y-3">
                  <li className="flex flex-col gap-1.5">
                    <span className="text-xs text-muted-soft">WhatsApp</span>
                    <HuecoLinea>{site.contacto.whatsapp}</HuecoLinea>
                  </li>
                  <li className="flex flex-col gap-1.5">
                    <span className="text-xs text-muted-soft">Correo</span>
                    <HuecoLinea>{site.contacto.email}</HuecoLinea>
                  </li>
                  <li className="flex flex-col gap-1.5">
                    <span className="text-xs text-muted-soft">Horario</span>
                    <HuecoLinea>{site.contacto.horario}</HuecoLinea>
                  </li>
                </ul>
              </div>

              <div className="border-t border-line pt-6">
                <h3 className="mono-label">Redes</h3>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {site.redes.map((r) => (
                    <li key={r.nombre}>
                      <span className="glass block rounded-xl px-3 py-2.5 text-[0.78rem] text-muted">
                        <span className="block text-ink">{r.nombre}</span>
                        <span className="block truncate text-muted-soft">{r.usuario}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-auto text-xs leading-relaxed text-muted-soft">
                Los datos de arriba son espacios a completar. En cuanto me pases los reales, los
                botones quedan activos y enlazan a WhatsApp, al correo y a cada red.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
