"use client";

import { useEffect } from "react";

/**
 * Una sola capa de fondo detrás de todo: deriva lenta y grano.
 * Hace que bajar por la página se sienta como moverse por un sitio
 * y no como pasar por secciones apiladas.
 */
export function Ambiente() {
  /* Nada se anima con la pestaña oculta. */
  useEffect(() => {
    const alCambiar = () => {
      document.body.classList.toggle("pausado", document.hidden);
    };
    document.addEventListener("visibilitychange", alCambiar);
    return () => document.removeEventListener("visibilitychange", alCambiar);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-void" />

      <div
        className="absolute left-[-10%] top-[-20%] h-[70vmax] w-[70vmax] rounded-full opacity-70 animate-[drift_72s_ease-in-out_-18s_infinite]"
        style={{
          background:
            "radial-gradient(circle, rgba(11,95,255,0.085), rgba(11,95,255,0) 62%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-[-25%] right-[-15%] h-[60vmax] w-[60vmax] rounded-full opacity-60 animate-[drift_96s_ease-in-out_-42s_infinite_reverse]"
        style={{
          background:
            "radial-gradient(circle, rgba(61,139,255,0.07), rgba(61,139,255,0) 60%)",
          filter: "blur(50px)",
        }}
      />

      {/* Grano fino, estático: le quita el plástico a los degradados */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-screen"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "160px 160px",
        }}
      />
    </div>
  );
}
