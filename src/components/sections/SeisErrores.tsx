"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const PORTADA = "/videos/orvanta_seis_errores_portada.jpg";

/**
 * Tres copias del mismo montaje. Se baja una sola: la más pequeña que
 * todavía cubre los píxeles reales de la pantalla, para que no se vea
 * borroso en un monitor grande ni pese de más en un teléfono.
 */
const FUENTES = [
  { hasta: 1366, src: "/videos/orvanta_seis_errores_720p_con_voz.mp4" },
  { hasta: 2048, src: "/videos/orvanta_seis_errores_1080p_con_voz.mp4" },
  { hasta: Infinity, src: "/videos/orvanta_seis_errores_1440p_con_voz.mp4" },
] as const;

/* Solo se va a pantalla completa en ventanas apaisadas. En una alta y
   estrecha, `object-fit: cover` recortaría el texto de los costados. */
const PANTALLA_COMPLETA = "(min-width: 768px) and (min-aspect-ratio: 4/3)";

/** Ancho de video, en píxeles reales, que hace falta para no interpolar. */
function fuenteParaLaPantalla() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const completa = window.matchMedia(PANTALLA_COMPLETA).matches;
  /* Con `cover` sobre una caja apaisada manda el alto: el video se amplía
     hasta taparla y sobra por los lados. */
  const anchoCss = completa
    ? Math.max(window.innerWidth, (window.innerHeight * 16) / 9)
    : window.innerWidth;
  const necesario = anchoCss * dpr;
  return (FUENTES.find((f) => necesario <= f.hasta) ?? FUENTES[2]).src;
}

/* `useSyncExternalStore` devuelve una cadena, que se compara por valor: no
   hace falta memorizarla y no hay desajuste con el HTML del servidor. */
function suscribirAPantalla(alCambiar: () => void) {
  window.addEventListener("resize", alCambiar);
  window.addEventListener("orientationchange", alCambiar);
  return () => {
    window.removeEventListener("resize", alCambiar);
    window.removeEventListener("orientationchange", alCambiar);
  };
}

/** Lo que dice el video, en texto, para lectores de pantalla y buscadores. */
const ERRORES = [
  "Se publica sin saber a quién",
  "Se copia a la competencia",
  "Contenido que gusta pero no convierte",
  "Anuncios sin estrategia detrás",
  "Sin embudo, solo publicaciones",
  "Se produce mucho y se decide poco",
];

/* Eventos que el navegador acepta como interacción del usuario. `scroll` y
   `wheel` no siempre cuentan como gesto, pero se escuchan igual: si al
   quitar el silencio el navegador frena la reproducción, se vuelve atrás. */
const INTERACCIONES = [
  "pointerdown",
  "touchend",
  "keydown",
  "click",
  "wheel",
  "scroll",
] as const;

export function SeisErrores() {
  const reduce = usePrefersReducedMotion();
  const seccion = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fuente = useSyncExternalStore(
    suscribirAPantalla,
    fuenteParaLaPantalla,
    () => null,
  );
  /* El archivo pesa: se empieza a bajar cuando la sección se acerca, no al
     abrir la página, para no competir con el video del inicio. */
  const [cerca, setCerca] = useState(false);
  /* Si el usuario silencia a mano, no se le vuelve a subir el volumen solo. */
  const quiereSonido = useRef(true);
  const [conSonido, setConSonido] = useState(false);

  /** Intenta sonar. Si el navegador lo bloquea, sigue en silencio. */
  const reproducir = useCallback(async (desdeElInicio: boolean) => {
    const v = video.current;
    if (!v) return;
    if (desdeElInicio) v.currentTime = 0;

    if (quiereSonido.current) {
      v.muted = false;
      try {
        await v.play();
        return;
      } catch {
        /* Autoplay con sonido bloqueado: se queda mudo y espera un gesto. */
      }
    }
    v.muted = true;
    try {
      await v.play();
    } catch {
      /* Ni mudo pudo arrancar: queda el póster. */
    }
  }, []);

  /* Entra en pantalla: arranca desde el principio. Sale: se detiene, para
     que la voz no siga sonando sobre otra sección. */
  useEffect(() => {
    const host = seccion.current;
    if (!host) return;

    const io = new IntersectionObserver(
      (entradas) => {
        const dentro = entradas.some((e) => e.intersectionRatio >= 0.4);
        if (dentro) {
          if (!reduce) void reproducir(true);
          return;
        }
        video.current?.pause();
      },
      { threshold: [0, 0.4, 0.75] },
    );
    io.observe(host);
    return () => io.disconnect();
    /* `fuente` y `cerca` cambian el elemento de video: hay que volver a
       observar para que el nuevo arranque si la sección ya está a la vista. */
  }, [reduce, reproducir, fuente, cerca]);

  /* Se adelanta a la llegada: pide el archivo con una pantalla y media de
     margen, tiempo de sobra mientras se recorre el inicio. */
  useEffect(() => {
    const host = seccion.current;
    if (!host) return;
    const io = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        setCerca(true);
        io.disconnect();
      },
      { rootMargin: "1500px 0px" },
    );
    io.observe(host);
    return () => io.disconnect();
  }, []);

  /* Primera interacción con la página: se le quita el silencio. */
  useEffect(() => {
    if (reduce) return;

    const alInteractuar = () => {
      const v = video.current;
      if (!v) return;
      /* El usuario pidió silencio: no se le devuelve el sonido por la espalda. */
      if (!quiereSonido.current) {
        quitar();
        return;
      }
      if (!v.muted) {
        quitar();
        return;
      }

      v.muted = false;
      if (v.paused) {
        /* Aún no toca reproducir. El sonido queda preparado, pero los
           escuchas siguen puestos: un scroll no es gesto para el navegador
           y hace falta el clic o la tecla que vengan después. */
        return;
      }
      v.play().then(
        () => {
          if (!v.muted) quitar();
        },
        () => {
          /* El evento no contó como gesto: se vuelve al silencio y se espera. */
          v.muted = true;
          void v.play().catch(() => {});
        },
      );
    };

    function quitar() {
      for (const evento of INTERACCIONES) {
        window.removeEventListener(evento, alInteractuar);
      }
    }

    for (const evento of INTERACCIONES) {
      window.addEventListener(evento, alInteractuar, { passive: true });
    }
    return quitar;
  }, [reduce]);

  const alternarSonido = () => {
    const v = video.current;
    if (!v) return;
    if (v.muted) {
      quiereSonido.current = true;
      v.muted = false;
      void v.play().catch(() => {});
    } else {
      quiereSonido.current = false;
      v.muted = true;
    }
  };

  return (
    <section
      id="errores"
      ref={seccion}
      /* De borde a borde: sin contenedor ni márgenes. `w-full` en vez de
         `100vw` porque con barra de scroll visible 100vw desborda a lo ancho. */
      className="relative w-full bg-black"
    >
      <h2 className="sr-only">Los seis errores</h2>

      <div className="lienzo-errores relative w-full overflow-hidden">
        <video
          key={fuente ?? "sin-fuente"}
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          src={cerca && fuente ? fuente : undefined}
          poster={PORTADA}
          autoPlay={!reduce}
          loop
          muted
          playsInline
          controls={reduce}
          preload={reduce ? "metadata" : "auto"}
          /* En el elemento, no en un efecto: al cambiar de nivel React
             reemplaza el <video> y un escucha suelto se quedaría atrás. */
          onVolumeChange={(e) => setConSonido(!e.currentTarget.muted)}
          aria-label="Los seis errores que hacen que un buen producto no venda"
        />

        {reduce ? null : (
          <button
            type="button"
            onClick={alternarSonido}
            aria-pressed={conSonido}
            /* Fondo opaco, no cristal: el video de debajo es claro a ratos y
               un panel translúcido dejaría el botón ilegible. */
            className="toque absolute bottom-5 right-5 z-10 inline-flex items-center gap-3 rounded-full border border-line-strong bg-black/80 px-5 py-3.5 text-sm font-medium text-ink shadow-[0_10px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl transition hover:border-electric-soft/60 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric-bright md:bottom-10 md:right-10 md:px-6 md:py-4 md:text-base"
          >
            <Bocina encendida={conSonido} />
            <span>{conSonido ? "Silenciar" : "Activar sonido"}</span>
          </button>
        )}
      </div>

      <ol className="sr-only">
        {ERRORES.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ol>
    </section>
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
      className={`h-5 w-5 shrink-0 ${encendida ? "text-electric-bright" : "text-ink"}`}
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
