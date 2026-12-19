import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IconosFlotantes } from "@/components/ui/IconosFlotantes";
import { contacto } from "@/lib/content";
import {
  enlaceCorreo,
  enlaceWhatsapp,
  instagram,
  puesto,
  site,
} from "@/lib/site";

type Canal = {
  clave: string;
  nombre: string;
  icono: string;
  alt: string;
  brillo: string;
  /** Vacío mientras falte el dato real: entonces el icono no enlaza a nada. */
  href: string;
  retraso: number;
};

/** Los tres canales, leídos de un solo sitio: `src/lib/site.ts`. */
const CANALES: Canal[] = [
  {
    clave: "whatsapp",
    nombre: "WhatsApp",
    icono: "/redes/whatsapp.png",
    alt: `Escríbenos por WhatsApp al ${site.contacto.whatsapp}`,
    brillo: "rgba(37, 211, 102, 0.55)",
    href: enlaceWhatsapp,
    retraso: 0,
  },
  {
    clave: "correo",
    nombre: "Correo",
    icono: "/redes/gmail.png",
    alt: `Escríbenos a ${site.contacto.email}`,
    brillo: "rgba(61, 139, 255, 0.55)",
    href: enlaceCorreo,
    retraso: 1.6,
  },
  {
    clave: "instagram",
    nombre: "Instagram",
    icono: "/redes/instagram.png",
    alt: `Escríbenos por Instagram, ${instagram.usuario}`,
    brillo: "rgba(214, 73, 191, 0.55)",
    href: puesto(instagram.url) ? instagram.url : "",
    retraso: 3.2,
  },
];

export function Contacto() {
  const faltan = CANALES.filter((c) => !c.href).map((c) => c.nombre);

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

        <ul className="mt-16 flex flex-wrap items-start justify-center gap-x-4 gap-y-10 sm:gap-x-16 sm:gap-y-12">
          {CANALES.map((c) => (
            <li key={c.clave}>
              <Reveal variante="arriba" retraso={c.retraso / 16}>
                <CanalRed canal={c} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal variante="fade" retraso={0.3} className="mt-8 text-center">
          <p className="aviso-parpadeo mx-auto max-w-[42ch] text-[0.78rem] leading-relaxed text-electric-soft sm:text-[0.85rem]">
            Haz clic en el icono por donde prefieras escribirnos.
          </p>
        </Reveal>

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
    </>
  );

  if (!canal.href) {
    return <span className="block text-center opacity-65">{cuerpo}</span>;
  }

  return (
    <a
      href={canal.href}
      target={canal.href.startsWith("mailto:") ? undefined : "_blank"}
      rel={canal.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
      aria-label={canal.alt}
      className="toque canal-red block rounded-2xl text-center outline-none focus-visible:ring-2 focus-visible:ring-electric-bright/70"
    >
      {cuerpo}
    </a>
  );
}
