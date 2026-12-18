"use client";

import { useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { portafolio } from "@/lib/content";

type Pieza = (typeof portafolio.piezas)[number];
type PiezaVideo = Extract<Pieza, { tipo: "video" }>;
type PiezaImagen = Extract<Pieza, { tipo: "imagen" }>;

const [RESTAURANTE, NEXORA, ...IMAGENES] = portafolio.piezas;

export function Portafolio() {
  /* Solo una pieza puede sonar a la vez: al encender una, la otra se calla. */
  const [sonando, setSonando] = useState<string | null>(null);

  return (
    <section
      id="portafolio"
      className="relative overflow-hidden py-28 sm:py-36"
    >
      <LucesNeon />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          etiqueta={portafolio.etiqueta}
          titulo={
            <>
              Trabajo <span className="text-electric-grad">reciente</span>
            </>
          }
          entrada={portafolio.entrada}
        />

        <div className="mt-14 space-y-4 sm:mt-18">
          {/*
            Los dos videos comparten altura: el ancho de cada uno crece en
            proporción a su formato (9/16 y 16/9), así que la altura que
            resulta de su propia proporción es la misma para ambos.
          */}
          <div className="flex flex-col gap-4 lg:flex-row">
            <Reveal variante="escala" className="lg:flex-[0.5625]">
              <TarjetaVideo
                pieza={RESTAURANTE}
                formato="aspect-[9/16]"
                sonando={sonando}
                setSonando={setSonando}
              />
            </Reveal>
            <Reveal
              variante="escala"
              retraso={0.08}
              className="lg:flex-[1.7778]"
            >
              <TarjetaVideo
                pieza={NEXORA}
                formato="aspect-video"
                sonando={sonando}
                setSonando={setSonando}
              />
            </Reveal>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
            {IMAGENES.map((pieza, i) => (
              <Reveal key={pieza.id} variante="escala" retraso={0.08 * i}>
                <TarjetaImagen pieza={pieza} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TarjetaVideo({
  pieza,
  formato,
  sonando,
  setSonando,
}: {
  pieza: PiezaVideo;
  formato: string;
  sonando: string | null;
  setSonando: Dispatch<SetStateAction<string | null>>;
}) {
  const caja = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const conSonido = sonando === pieza.id;

  /* Fuera de pantalla no se reproduce: ni gasta batería ni deja audio suelto. */
  useEffect(() => {
    const host = caja.current;
    if (!host) return;
    const io = new IntersectionObserver(
      (entradas) => {
        const v = video.current;
        if (!v) return;
        if (entradas.some((e) => e.intersectionRatio >= 0.25)) {
          void v.play().catch(() => {});
          return;
        }
        v.pause();
        /* Solo se apaga el sonido si era esta pieza la que sonaba: al
           desplazarse dentro de la sección una tarjeta sale de vista y no
           tiene por qué callar a la otra. */
        setSonando((actual) => (actual === pieza.id ? null : actual));
      },
      { threshold: [0, 0.25] },
    );
    io.observe(host);
    return () => io.disconnect();
  }, [setSonando, pieza.id]);

  return (
    <TiltCard className="h-full" intensidad={5}>
      <figure
        ref={caja}
        className={`group relative h-full w-full overflow-hidden rounded-2xl border border-line bg-black ${formato}`}
      >
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          src={pieza.archivo}
          poster={pieza.poster}
          autoPlay
          loop
          muted={!conSonido}
          playsInline
          preload="metadata"
          aria-label={pieza.alt}
        />

        <button
          type="button"
          onClick={() => setSonando(conSonido ? null : pieza.id)}
          /* El clic en el botón no debe arrastrar el tilt de la tarjeta. */
          onPointerDown={(e) => e.stopPropagation()}
          aria-pressed={conSonido}
          /* Fondo opaco: encima del video un panel translúcido no se lee. */
          className="toque absolute right-3 top-3 z-10 inline-flex items-center gap-2 rounded-full border border-line-strong bg-black/80 px-4 py-2.5 text-xs font-medium text-ink shadow-[0_8px_26px_rgba(0,0,0,0.7)] backdrop-blur-md transition hover:border-electric-soft/60 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-bright"
        >
          <Bocina encendida={conSonido} />
          <span>{conSonido ? "Silenciar" : "Oír"}</span>
        </button>

        <Pie formato={pieza.formato} nota={pieza.nota} />
      </figure>
    </TiltCard>
  );
}

function TarjetaImagen({ pieza }: { pieza: PiezaImagen }) {
  return (
    <TiltCard className="h-full" intensidad={5}>
      <figure className="group relative aspect-square h-full w-full overflow-hidden rounded-2xl border border-line bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pieza.archivo}
          alt={pieza.alt}
          width={1254}
          height={1254}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <Pie formato={pieza.formato} nota={pieza.nota} />
      </figure>
    </TiltCard>
  );
}

/** Franja inferior con el formato y de qué es la pieza. */
function Pie({ formato, nota }: { formato: string; nota: string }) {
  return (
    <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-4 pb-4 pt-12">
      <span className="mono-label block text-[0.6rem] text-electric-soft">
        {formato}
      </span>
      <span className="mt-1 block text-sm text-ink/90">{nota}</span>
    </figcaption>
  );
}

function Bocina({ encendida }: { encendida: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 shrink-0 ${encendida ? "text-electric-bright" : "text-ink"}`}
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      {encendida ? (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 5.5a9 9 0 0 1 0 13" />
        </>
      ) : (
        <>
          <path d="m16 9 5 6" />
          <path d="m21 9-5 6" />
        </>
      )}
    </svg>
  );
}

/* Luces difusas que laten detrás de la rejilla. Cada una con su tamaño,
   su ritmo y su desfase, para que no se vea el bucle. */
const LUCES = [
  {
    izq: "6%",
    arr: "4%",
    d: 30,
    color: "var(--color-electric)",
    dur: 7.5,
    retraso: 0,
  },
  {
    izq: "72%",
    arr: "0%",
    d: 26,
    color: "var(--color-electric-bright)",
    dur: 9.5,
    retraso: 1.4,
  },
  {
    izq: "38%",
    arr: "36%",
    d: 34,
    color: "var(--color-electric)",
    dur: 11,
    retraso: 2.6,
  },
  {
    izq: "2%",
    arr: "62%",
    d: 22,
    color: "var(--color-electric-bright)",
    dur: 8.5,
    retraso: 3.8,
  },
  {
    izq: "80%",
    arr: "58%",
    d: 28,
    color: "var(--color-electric-soft)",
    dur: 10.5,
    retraso: 0.8,
  },
];

function LucesNeon() {
  return (
    <div
      aria-hidden
      /* El degradado de los extremos evita que el fondo arranque de golpe y
         se vea el corte entre una sección y la siguiente. */
      className="desvanece-bordes pointer-events-none absolute inset-0 overflow-hidden"
    >
      {LUCES.map((l) => (
        <span
          key={`${l.izq}-${l.arr}`}
          className="neon"
          style={{
            left: l.izq,
            top: l.arr,
            width: `${l.d}rem`,
            height: `${l.d}rem`,
            background: `radial-gradient(circle, ${l.color} 0%, transparent 68%)`,
            ["--neon-dur" as string]: `${l.dur}s`,
            ["--neon-retraso" as string]: `${l.retraso}s`,
          }}
        />
      ))}
      <div className="absolute inset-0 grid-tech opacity-[0.35]" />
    </div>
  );
}
