"use client";

/**
 * Fondo de respaldo del hero: se muestra mientras no exista el video
 * /public/videos/hero-scroll.mp4. Es puro CSS/SVG, así que no pesa.
 */
export function HeroFondo({ faltaVideo }: { faltaVideo: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {/* Horizonte y resplandor */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_112%,rgba(11,95,255,0.30),transparent_58%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_42%_at_50%_0%,rgba(61,139,255,0.10),transparent_70%)]" />

      {/* Rejilla en perspectiva */}
      <div
        className="absolute inset-x-[-40%] bottom-0 h-[62%] opacity-60 animate-drift motion-reduce:animate-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(140,180,255,0.22) 1px, transparent 1px), linear-gradient(to top, rgba(140,180,255,0.18) 1px, transparent 1px)",
          backgroundSize: "110px 90px",
          transform: "perspective(620px) rotateX(74deg)",
          transformOrigin: "bottom center",
          maskImage: "linear-gradient(to top, #000 0%, transparent 82%)",
          WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 82%)",
        }}
      />

      {/* Núcleo luminoso */}
      <div className="absolute left-1/2 top-[46%] h-[46vmin] w-[46vmin] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(61,139,255,0.26),transparent_64%)] blur-2xl animate-pulse-soft motion-reduce:animate-none" />
        <div className="absolute inset-[18%] rounded-full border border-electric-soft/20" />
        <div className="absolute inset-[30%] rounded-full border border-electric-soft/15" />
      </div>

      {/* Línea de escaneo */}
      <div className="absolute inset-0 overflow-hidden opacity-40">
        <div className="h-[36vh] w-full bg-[linear-gradient(to_bottom,transparent,rgba(127,178,255,0.08),transparent)] animate-scan motion-reduce:animate-none" />
      </div>

      {faltaVideo ? (
        <div className="absolute bottom-6 right-6 hidden sm:block">
          <p className="rounded-full border border-dashed border-line-strong bg-void/60 px-4 py-1.5 font-display text-[0.65rem] uppercase tracking-[0.2em] text-muted-soft backdrop-blur">
            Pendiente · coloca /public/videos/hero-scroll.mp4
          </p>
        </div>
      ) : null}
    </div>
  );
}
