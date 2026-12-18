"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  // Normaliza el comportamiento en móvil: evita recálculos al ocultarse la barra del navegador.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, useGSAP };

/** Curvas de easing de la marca. */
export const ease = {
  salida: "power3.out",
  entrada: "power2.inOut",
  suave: "expo.out",
} as const;
