import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IconosFlotantes } from "@/components/ui/IconosFlotantes";
import { contacto } from "@/lib/content";
import { site } from "@/lib/site";

type Canal = {
  clave: string;
  nombre: string;
  icono: string;
  alt: string;
  brillo: string;
  /** Vacío mientras falte el dato real: entonces el icono no enlaza a nada. */
  href: string;
  detalle: string;
  retraso: number;
};

/** Un dato está puesto cuando existe y no es uno de los espacios a completar. */
const puesto = (v: string) => v.length > 0 && !v.startsWith("PENDIENTE");

function canales(): Canal[] {
  const numero = site.contacto.whatsappNumero;
  const correo = site.contacto.email;
  const instagram = site.redes.find((r) => r.nombre === "Instagram");

  return [
    {
      clave: "whatsapp",
      nombre: "WhatsApp",
      icono: "/redes/whatsapp.png",
      alt: "Escríbenos por WhatsApp",
      brillo: "rgba(37, 211, 102, 0.55)",
      href: puesto(numero) ? `https://wa.me/${numero}` : "",
      detalle: puesto(site.contacto.whatsapp)
        ? site.contacto.whatsapp
        : "PENDIENTE: tu número",
      retraso: 0,
    },
    {
      clave: "correo",
      nombre: "Correo",
      icono: "/redes/gmail.png",
      alt: "Escríbenos por correo",
      brillo: "rgba(61, 139, 255, 0.55)",
      href: puesto(correo) ? `mailto:${correo}` : "",
      detalle: puesto(correo) ? correo : "PENDIENTE: tu correo",
      retraso: 1.6,
    },
    {
      clave: "instagram",
      nombre: "Instagram",
      icono: "/redes/instagram.png",
      alt: "Escríbenos por Instagram",
      brillo: "rgba(214, 73, 191, 0.55)",
      href: instagram && puesto(instagram.url) ? instagram.url : "",
      detalle:
        instagram && puesto(instagram.usuario)
          ? instagram.usuario
          : "PENDIENTE: tu usuario",
      retraso: 3.2,
    },
  ];
}

export function Contacto() {
  const lista = canales();
  const faltan = lista.filter((c) => !c.href).map((c) => c.nombre);

  return (
    <section
      id="contacto"
      className="relative isolate overflow-hidden py-24 sm:py-32"
    >
      <IconosFlotantes />

      <div className="relative mx-auto max-w-5xl px-6">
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

        <ul className="mt-16 flex flex-wrap items-start justify-center gap-x-3 gap-y-10 sm:gap-x-16 sm:gap-y-12">
          {lista.map((c) => (
            <li key={c.clave}>
              <Reveal variante="arriba" retraso={c.retraso / 16}>
                <CanalRed canal={c} />
              </Reveal>
            </li>
          ))}
        </ul>

        {faltan.length > 0 ? (
          <Reveal variante="fade" className="mt-14 text-center">
            <p className="mx-auto max-w-[56ch] text-xs leading-relaxed text-muted-soft">
              PENDIENTE: pásame el número de WhatsApp, el correo y el usuario de
              Instagram y los tres iconos quedan activos. Por ahora{" "}
              {faltan.join(", ")} no enlaza a ninguna parte.
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

function CanalRed({ canal }: { canal: Canal }) {
  const cuerpo = (
    <>
      <span
        className="icono-red relative mx-auto block h-[4.1rem] w-[4.1rem] sm:h-[7.5rem] sm:w-[7.5rem]"
        style={{
          ["--brillo" as string]: canal.brillo,
          ["--brillo-retraso" as string]: `${canal.retraso}s`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={canal.icono}
          alt=""
          width={320}
          height={320}
          loading="lazy"
          decoding="async"
          className="relative block h-full w-full object-contain"
        />
      </span>

      <span className="mt-4 block font-display text-[0.8rem] font-medium tracking-tight text-ink sm:mt-5 sm:text-[0.95rem]">
        {canal.nombre}
      </span>
      <span className="mt-1 block text-[0.68rem] leading-snug text-muted sm:text-[0.78rem]">
        {canal.detalle}
      </span>
    </>
  );

  if (!canal.href) {
    return (
      <span className="block w-[6rem] text-center opacity-65 sm:w-[12rem]">{cuerpo}</span>
    );
  }

  return (
    <a
      href={canal.href}
      target={canal.href.startsWith("mailto:") ? undefined : "_blank"}
      rel={canal.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      aria-label={canal.alt}
      className="toque canal-red block w-[6rem] rounded-2xl text-center outline-none focus-visible:ring-2 focus-visible:ring-electric-bright/70 sm:w-[12rem]"
    >
      {cuerpo}
    </a>
  );
}
