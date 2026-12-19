import { Logotipo } from "@/components/ui/Logotipo";
import { Anio } from "@/components/ui/Anio";
import { HuecoLinea } from "@/components/ui/Hueco";
import { footer } from "@/lib/content";
import { enlaceCorreo, enlaceWhatsapp, puesto, site } from "@/lib/site";

export function Footer({
  logoDisponible = false,
}: {
  logoDisponible?: boolean;
}) {
  return (
    <footer className="relative border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logotipo disponible={logoDisponible} alto="h-10" />
            <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-muted">
              {footer.descripcion}
            </p>
            <p className="mt-5 font-display text-[0.8rem] uppercase tracking-[0.2em] text-electric-soft/70">
              {footer.lema}
            </p>
          </div>

          {footer.columnas.map((col) => (
            <div key={col.titulo}>
              <h2 className="mono-label">{col.titulo}</h2>
              <ul className="mt-5 space-y-3">
                {col.enlaces.map((e) => (
                  <li key={e.href + e.etiqueta}>
                    <a
                      href={e.href}
                      className="text-sm text-muted transition-colors duration-300 hover:text-ink"
                    >
                      {e.etiqueta}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="mono-label">Contacto</h2>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li>
                {enlaceCorreo ? (
                  <a
                    href={enlaceCorreo}
                    className="toque transition-colors duration-300 hover:text-ink"
                  >
                    {site.contacto.email}
                  </a>
                ) : (
                  <HuecoLinea>{site.contacto.email}</HuecoLinea>
                )}
              </li>
              <li>
                {enlaceWhatsapp ? (
                  <a
                    href={enlaceWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="toque transition-colors duration-300 hover:text-ink"
                  >
                    {site.contacto.whatsapp}
                  </a>
                ) : (
                  <HuecoLinea>{site.contacto.whatsapp}</HuecoLinea>
                )}
              </li>
              <li>
                <HuecoLinea>{site.contacto.ciudad}</HuecoLinea>
              </li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-2">
              {site.redes.map((r) => (
                <li key={r.nombre}>
                  {/* La red solo se enlaza cuando tiene URL; si no, queda como
                      etiqueta apagada, que un enlace muerto se siente roto. */}
                  {puesto(r.url) ? (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="toque glass inline-flex rounded-full px-3 py-1.5 text-[0.72rem] text-muted transition-colors duration-300 hover:text-ink"
                    >
                      {r.nombre}
                    </a>
                  ) : (
                    <span className="glass inline-flex rounded-full px-3 py-1.5 text-[0.72rem] text-muted-soft">
                      {r.nombre}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-soft">
            © <Anio /> {site.nombre}. Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap gap-5">
            {footer.legales.map((l) => (
              <li key={l.etiqueta}>
                {/* Mientras no exista la página, no se enlaza a ninguna parte:
                    un href="#" devolvería al inicio y eso se siente roto. */}
                {l.href === "#" ? (
                  <span className="text-xs text-muted-soft underline decoration-dashed decoration-line-strong underline-offset-4">
                    {l.etiqueta}
                  </span>
                ) : (
                  <a
                    href={l.href}
                    className="text-xs text-muted-soft underline-offset-4 transition-colors hover:text-muted hover:underline"
                  >
                    {l.etiqueta}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
