"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Boton } from "@/components/ui/Boton";
import { TextoPartido } from "@/components/ui/TextoPartido";
import { HeroFondo } from "./HeroFondo";
import {
  BANDAS,
  POSTER,
  PUERTAS_ESTATICAS,
  VIDEO_BYTES_ESTIMADOS,
  VIDEO_ESCRITORIO,
  VIDEO_MOVIL,
  armadoBanda,
  limitar,
  opacidadBanda,
} from "@/lib/hero";
import { hero } from "@/lib/content";
import { site } from "@/lib/site";

const CIRCUNFERENCIA = 126;

type Props = {
  /** Lo decide el servidor: qué archivos existen ya en /public/videos. */
  hayVideo?: boolean;
  hayVideo720?: boolean;
  hayPoster?: boolean;
};

export function Hero({ hayVideo = false, hayVideo720 = false, hayPoster = false }: Props) {
  const seccion = useRef<HTMLElement>(null);
  const escenario = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const poster = useRef<HTMLDivElement>(null);
  const anillo = useRef<SVGCircleElement>(null);
  const lectura = useRef<HTMLSpanElement>(null);
  const bandas = useRef<(HTMLDivElement | null)[]>([]);

  /* Cachés para escribir en el DOM solo cuando algo cambia */
  const cacheOpacidad = useRef<number[]>(BANDAS.map(() => -1));
  const cacheArmado = useRef<number[]>(BANDAS.map(() => -1));
  const cacheLectura = useRef({ texto: "", cuando: 0 });

  /* Estado del bucle */
  const objetivo = useRef(0);
  const mostrado = useRef(0);
  const rafId = useRef<number | null>(null);
  const ultimoTic = useRef(0);
  const enPantalla = useRef(true);
  const cargaK = useRef(0);

  /* Compuerta de seeks */
  const seekOcupado = useRef(false);
  const seekPendiente = useRef<number | null>(null);

  const armado = useRef(false);
  const iniciado = useRef(false);

  const [estadoVideo, setEstadoVideo] = useState<"espera" | "cargando" | "listo" | "fallo">(
    "espera",
  );
  const [modoScrub, setModoScrub] = useState(false);

  /* ---------------- Progreso del hero ---------------- */
  const progreso = useCallback(() => {
    const el = seccion.current;
    if (!el) return 0;
    const total = el.offsetHeight - window.innerHeight;
    if (total <= 0) return 0;
    return limitar(-el.getBoundingClientRect().top / total, 0, 1);
  }, []);

  /* ---------------- Compuerta de seeks ---------------- */
  const pedirSeek = useCallback((t: number) => {
    const v = video.current;
    if (!v || !v.duration) return;
    if (seekOcupado.current) {
      seekPendiente.current = t;
      return;
    }
    seekOcupado.current = true;
    v.currentTime = t;
  }, []);

  /* ---------------- Pintado de las bandas ---------------- */
  const pintarBandas = useCallback((p: number, ahora: number) => {
    BANDAS.forEach((banda, i) => {
      const el = bandas.current[i];
      if (!el) return;

      const op = opacidadBanda(banda, p, i, BANDAS.length);
      if (Math.abs(op - cacheOpacidad.current[i]) > 0.004) {
        cacheOpacidad.current[i] = op;
        el.style.opacity = op.toFixed(3);
        // Solo la banda visible recibe clics, para que el botón de abajo no quede atrapado.
        el.style.pointerEvents = op > 0.6 ? "auto" : "none";
      }

      // La primera banda abre ya armada: una rampa de carga que cede el mando al scroll.
      const k = i === 0 ? Math.max(armadoBanda(banda, p), cargaK.current) : armadoBanda(banda, p);
      if (Math.abs(k - cacheArmado.current[i]) > 0.008) {
        cacheArmado.current[i] = k;
        el.style.setProperty("--k", k.toFixed(3));
      }
    });

    /* La lectura del análisis: 10 veces por segundo y solo si el texto cambió */
    const el = lectura.current;
    if (el) {
      const texto = `Análisis ${String(Math.round(p * 100)).padStart(3, "0")}%`;
      if (ahora - cacheLectura.current.cuando > 100 && texto !== cacheLectura.current.texto) {
        cacheLectura.current = { texto, cuando: ahora };
        el.textContent = texto;
      }
    }
  }, []);

  /* ---------------- Bucle que descansa ---------------- */
  const tic = useCallback(
    (ahora: number) => {
      const dt = Math.min(100, ahora - (ultimoTic.current || ahora));
      ultimoTic.current = ahora;

      const k = 0.16;
      mostrado.current +=
        (objetivo.current - mostrado.current) * (1 - Math.pow(1 - k, dt / 16.667));

      const convergido = Math.abs(objetivo.current - mostrado.current) < 0.0005;
      const rampaViva = cargaK.current < 1;

      if (convergido) mostrado.current = objetivo.current;

      if (rampaViva) {
        cargaK.current = Math.min(1, cargaK.current + dt / 900);
      }

      if (convergido && !rampaViva) {
        rafId.current = null;
        ultimoTic.current = 0;
      } else {
        rafId.current = requestAnimationFrame(tic);
      }

      const v = video.current;
      if (v && v.duration) pedirSeek(mostrado.current * v.duration);
      pintarBandas(mostrado.current, ahora);
    },
    [pedirSeek, pintarBandas],
  );

  const alScroll = useCallback(() => {
    objetivo.current = progreso();
    if (rafId.current === null && enPantalla.current) {
      rafId.current = requestAnimationFrame(tic);
    }
  }, [progreso, tic]);

  /* ---------------- Carga del video en Blob, con anillo ---------------- */
  const fallarVideo = useCallback(() => {
    setEstadoVideo("fallo");
  }, []);

  const cargarBlob = useCallback(async () => {
    const v = video.current;
    if (!v) return;

    // La versión ligera entra en laptops angostas; si falta alguna, se usa la que haya.
    const prefiereLigera = window.innerWidth <= 1180;
    const fuente =
      prefiereLigera && hayVideo720
        ? VIDEO_MOVIL
        : hayVideo
          ? VIDEO_ESCRITORIO
          : hayVideo720
            ? VIDEO_MOVIL
            : null;

    if (!fuente) {
      fallarVideo();
      return;
    }

    setEstadoVideo("cargando");

    const ctrl = new AbortController();
    let vigilante = window.setTimeout(() => ctrl.abort(), 20000);

    try {
      const res = await fetch(fuente, { signal: ctrl.signal });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

      const total = Number(res.headers.get("Content-Length")) || VIDEO_BYTES_ESTIMADOS;
      const lector = res.body.getReader();
      const trozos: Uint8Array[] = [];
      let recibido = 0;
      let ultimoAnillo = 0;

      for (;;) {
        const { done, value } = await lector.read();
        if (done) break;
        window.clearTimeout(vigilante);
        vigilante = window.setTimeout(() => ctrl.abort(), 20000);
        trozos.push(value);
        recibido += value.length;

        const parte = Math.min(1, recibido / total);
        const ahora = performance.now();
        if (ahora - ultimoAnillo > 100 || parte === 1) {
          ultimoAnillo = ahora;
          anillo.current?.style.setProperty(
            "stroke-dashoffset",
            String(Math.round(CIRCUNFERENCIA * (1 - parte))),
          );
        }
      }

      window.clearTimeout(vigilante);
      anillo.current?.style.setProperty("stroke-dashoffset", "0");

      const blob = new Blob(trozos as BlobPart[], { type: "video/mp4" });
      v.src = URL.createObjectURL(blob);
      v.load();
      v.addEventListener(
        "canplay",
        () => {
          setEstadoVideo("listo");
          pedirSeek(progreso() * (v.duration || 0));
        },
        { once: true },
      );
    } catch {
      window.clearTimeout(vigilante);
      fallarVideo();
    }
  }, [fallarVideo, hayVideo, hayVideo720, pedirSeek, progreso]);

  /* El póster gana la carrera del ancho de banda: primero se pinta, luego baja el video. */
  const iniciarUnaVez = useCallback(() => {
    if (iniciado.current) return;
    iniciado.current = true;

    if (!hayVideo && !hayVideo720) {
      fallarVideo();
      return;
    }

    const capa = poster.current;
    let arrancado = false;
    const arrancar = () => {
      if (arrancado) return;
      arrancado = true;
      void cargarBlob();
    };

    if (!hayPoster) {
      arrancar();
      return;
    }

    const img = new Image();
    img.onload = () => {
      if (capa) capa.style.backgroundImage = `url('${POSTER}')`;
      arrancar();
    };
    img.onerror = arrancar;
    img.src = POSTER;
    window.setTimeout(arrancar, 4000);
  }, [cargarBlob, fallarVideo, hayPoster, hayVideo, hayVideo720]);

  /* ---------------- Armar y desarmar el scrub ---------------- */
  const armar = useCallback(() => {
    if (armado.current) return;
    armado.current = true;
    setModoScrub(true);

    iniciarUnaVez();
    window.addEventListener("scroll", alScroll, { passive: true });
    window.addEventListener("resize", alScroll);

    // Las cachés se reinician para que un estado viejo se vuelva a escribir.
    cacheOpacidad.current = BANDAS.map(() => -1);
    cacheArmado.current = BANDAS.map(() => -1);
    cacheLectura.current = { texto: "", cuando: 0 };

    objetivo.current = progreso();
    mostrado.current = objetivo.current;
    pintarBandas(objetivo.current, performance.now());
    alScroll();
  }, [alScroll, iniciarUnaVez, pintarBandas, progreso]);

  const desarmar = useCallback(() => {
    if (!armado.current) return;
    armado.current = false;
    setModoScrub(false);
    window.removeEventListener("scroll", alScroll);
    window.removeEventListener("resize", alScroll);
    if (rafId.current !== null) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
  }, [alScroll]);

  /* Las cinco puertas, decididas en vivo */
  useEffect(() => {
    const listas = PUERTAS_ESTATICAS.map((q) => window.matchMedia(q));
    const aplicar = () => {
      if (listas.some((m) => m.matches)) desarmar();
      else armar();
    };
    listas.forEach((m) => m.addEventListener("change", aplicar));
    aplicar();
    return () => {
      listas.forEach((m) => m.removeEventListener("change", aplicar));
      desarmar();
    };
  }, [armar, desarmar]);

  /* El bucle no corre con el hero fuera de pantalla */
  useEffect(() => {
    const el = seccion.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entrada]) => {
        enPantalla.current = entrada.isIntersecting;
        if (!entrada.isIntersecting && rafId.current !== null) {
          cancelAnimationFrame(rafId.current);
          rafId.current = null;
          ultimoTic.current = 0;
        } else if (entrada.isIntersecting && armado.current) {
          alScroll();
        }
      },
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [alScroll]);

  /* Compuerta de seeks: una sola continuación por seek, y escape del bloqueo */
  useEffect(() => {
    const v = video.current;
    if (!v) return;

    const alTerminarSeek = () => {
      seekOcupado.current = false;
      if (seekPendiente.current !== null) {
        const t = seekPendiente.current;
        seekPendiente.current = null;
        pedirSeek(t);
      }
    };
    const alFallar = () => {
      seekOcupado.current = false;
      seekPendiente.current = null;
      fallarVideo();
    };

    v.addEventListener("seeked", alTerminarSeek);
    v.addEventListener("error", alFallar);
    return () => {
      v.removeEventListener("seeked", alTerminarSeek);
      v.removeEventListener("error", alFallar);
    };
  }, [fallarVideo, pedirSeek]);

  const sinVideo = estadoVideo === "fallo" || estadoVideo === "espera";

  return (
    <section
      ref={seccion}
      id="inicio"
      aria-label="Presentación de ORVANTA"
      className="hero-seccion relative"
    >
      {/* ===================== El recorrido con scroll ===================== */}
      <div className="escenario-scrub">
        <div
          ref={escenario}
          className={`sticky top-0 h-svh min-h-[600px] w-full overflow-hidden ${
            sinVideo ? "sin-video" : ""
          }`}
        >
          {/* Póster, puesto desde JS para que nadie lo baje sin necesitarlo */}
          <div
            ref={poster}
            aria-hidden
            className="absolute inset-0 bg-cover bg-center"
          />

          {/* Respaldo dibujado: el hero se ve completo aunque el video nunca llegue.
              Con póster no hace falta, y taparía el primer cuadro real. */}
          {sinVideo && !hayPoster ? <HeroFondo faltaVideo={estadoVideo === "fallo"} /> : null}

          <video
            ref={video}
            preload="none"
            muted
            playsInline
            webkit-playsinline="true"
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            className={`capa-video absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              estadoVideo === "listo" ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Velos cinematográficos */}
          <div aria-hidden className="velo-base" />
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-void via-void/70 to-transparent"
          />
          <div aria-hidden className="absolute inset-0 grid-tech opacity-[0.28]" />

          {/* Marco de análisis: el elemento de firma de ORVANTA */}
          <MarcoAnalisis />

          {/* Las bandas del recorrido */}
          {BANDAS.map((banda, i) => (
            <div
              key={banda.id}
              ref={(el) => {
                bandas.current[i] = el;
              }}
              className={`banda ent-${banda.entrada} px-6`}
              style={{ "--velo": banda.velo } as React.CSSProperties}
            >
              <div className="mx-auto w-full max-w-5xl text-center">
                <h1
                  className={`font-display font-semibold tracking-[-0.045em] text-white ${
                    i === 0
                      ? "text-[clamp(2.4rem,6.4vw,5rem)] leading-[1.0]"
                      : "text-[clamp(2rem,5vw,3.9rem)] leading-[1.06]"
                  }`}
                >
                  <TextoPartido
                    texto={banda.titulo}
                    entrada={banda.entrada}
                    semilla={1000 + i * 977}
                    reparto={banda.reparto ?? 0.5}
                    enfasis={banda.enfasis}
                  />
                </h1>

                <p className="sub mx-auto mt-7 max-w-[62ch] text-[0.975rem] leading-relaxed text-ink/80 sm:text-lg">
                  {banda.subtitulo}
                </p>

                {banda.conBoton ? (
                  <div className="cta mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                    <Boton
                      href={site.contacto.agenda || "#contacto"}
                      variante="primario"
                      className="toque"
                    >
                      {hero.cta}
                      <FlechaDerecha />
                    </Boton>
                    {i === 0 ? (
                      <Boton href="#metodo" variante="secundario" className="toque">
                        {hero.ctaSecundario}
                      </Boton>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          ))}

          {/* Anillo de carga, solo mientras el video viaja */}
          {estadoVideo === "cargando" ? (
            <div
              aria-hidden
              className="solo-alto absolute bottom-8 right-8 z-10 text-electric-soft/80"
            >
              <svg className="anillo" width="36" height="36" viewBox="0 0 48 48">
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.18"
                  strokeWidth="3"
                />
                <circle
                  ref={anillo}
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={CIRCUNFERENCIA}
                  style={{ strokeDashoffset: CIRCUNFERENCIA, transform: "rotate(-90deg)", transformOrigin: "center" }}
                />
              </svg>
            </div>
          ) : null}

          {/* Lectura del análisis y señal de scroll */}
          <div
            aria-hidden
            className="solo-alto absolute bottom-8 left-8 z-10 flex items-center gap-3"
          >
            <span className="chip px-3 py-1.5 font-display text-[0.62rem] uppercase tracking-[0.2em] text-electric-soft/90">
              <span ref={lectura}>Análisis 000%</span>
            </span>
          </div>

          <div
            aria-hidden
            className="solo-alto absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
          >
            <span className="font-display text-[0.6rem] uppercase tracking-[0.3em] text-ink/75">
              Scroll
            </span>
            <span className="relative h-10 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-x-0 top-0 h-4 bg-electric-bright animate-scan motion-reduce:animate-none" />
            </span>
          </div>
        </div>
      </div>

      {/* ===================== El hero compuesto, sin recorrido ===================== */}
      <div className="hero-estatico relative min-h-svh place-items-center overflow-hidden px-6 py-28">
        {/* En teléfono no se baja el video, pero sí el primer cuadro: 44 KB que
            dejan el hero con la imagen real en vez de un fondo dibujado. */}
        {hayPoster ? (
          <div
            aria-hidden
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${POSTER}')` }}
          />
        ) : (
          <HeroFondo faltaVideo={false} />
        )}
        <div aria-hidden className="velo-base" />
        <div aria-hidden className="absolute inset-0 grid-tech opacity-[0.28]" />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-void via-void/70 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-2xl text-center [text-shadow:var(--tshadow)]">
          <p className="chip mono-label inline-flex items-center gap-2 px-4 py-1.5 text-electric-soft/90">
            <span className="h-1.5 w-1.5 rounded-full bg-electric-bright" />
            {hero.etiqueta}
          </p>

          <h1 className="mt-8 font-display text-[clamp(2.4rem,10vw,3.8rem)] leading-[1.0] font-semibold tracking-[-0.04em] text-white">
            Investigamos <span className="text-electric-soft">antes</span> de proponer
          </h1>

          <p className="mx-auto mt-7 max-w-[46ch] text-[0.975rem] leading-relaxed text-ink/80">
            {hero.apoyo}
          </p>

          <div className="mt-9 flex flex-col items-center gap-3">
            <Boton
              href={site.contacto.agenda || "#contacto"}
              variante="primario"
              className="toque w-full sm:w-auto"
              magnetico={false}
            >
              {hero.cta}
              <FlechaDerecha />
            </Boton>
            <Boton href="#metodo" variante="fantasma" className="toque" magnetico={false}>
              {hero.ctaSecundario}
            </Boton>
          </div>

          <p className="mt-10 text-xs uppercase tracking-[0.2em] text-ink/70">{hero.pie}</p>
        </div>
      </div>

      {/* Marca de que el scrub está armado, útil para pruebas */}
      <span className="sr-only" data-modo-hero={modoScrub ? "scrub" : "estatico"} />
    </section>
  );
}

function FlechaDerecha() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path
        d="M3 8h10m0 0-3.6-3.6M13 8l-3.6 3.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Las escuadras del marco de análisis: la firma visual de la marca. */
function MarcoAnalisis() {
  const comun = "pointer-events-none absolute h-7 w-7 border-electric-soft/30";
  return (
    <div aria-hidden className="solo-alto absolute inset-7 z-[1]">
      <span className={`${comun} left-0 top-0 border-l border-t`} />
      <span className={`${comun} right-0 top-0 border-r border-t`} />
      <span className={`${comun} bottom-0 left-0 border-b border-l`} />
      <span className={`${comun} bottom-0 right-0 border-b border-r`} />
    </div>
  );
}
