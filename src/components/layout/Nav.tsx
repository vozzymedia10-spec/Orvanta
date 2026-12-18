"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Boton } from "@/components/ui/Boton";
import { Logotipo } from "@/components/ui/Logotipo";
import { navegacion, site } from "@/lib/site";

export function Nav({ logoDisponible = false }: { logoDisponible?: boolean }) {
  const [compacta, setCompacta] = useState(false);
  const [abierta, setAbierta] = useState(false);

  useEffect(() => {
    const alScroll = () => setCompacta(window.scrollY > 40);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = abierta ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierta]);

  return (
    <nav
      aria-label="Navegación principal"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        compacta
          ? "border-b border-line bg-void/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 sm:h-[72px]">
        <Link href="#inicio" className="toque flex items-center" aria-label="ORVANTA, ir al inicio">
          <Logotipo disponible={logoDisponible} alto="h-8 sm:h-9" />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {navegacion.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative text-[0.82rem] tracking-tight text-muted transition-colors duration-300 hover:text-ink"
              >
                {item.etiqueta}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-electric-bright transition-[width] duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* El envoltorio controla la visibilidad: poner `hidden` en el propio
              Boton choca con su `inline-flex` de base y gana el inline-flex. */}
          <span className="hidden sm:block">
            <Boton
              href={site.contacto.agenda || "#contacto"}
              variante="primario"
              className="toque !px-5 !py-2.5 text-[0.82rem]"
              magnetico={false}
            >
              Agenda una llamada
            </Boton>
          </span>

          <button
            type="button"
            onClick={() => setAbierta((v) => !v)}
            aria-expanded={abierta}
            aria-controls="menu-movil"
            className="toque glass grid h-10 w-10 place-items-center rounded-full lg:hidden"
          >
            <span className="sr-only">{abierta ? "Cerrar menú" : "Abrir menú"}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
              {abierta ? (
                <path
                  d="M3.5 3.5l9 9m0-9l-9 9"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M2 4.5h12M2 11.5h12"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú en pantallas chicas */}
      <div
        id="menu-movil"
        hidden={!abierta}
        className="border-t border-line bg-void/95 backdrop-blur-xl lg:hidden"
      >
        <ul className="mx-auto max-w-7xl px-6 py-4">
          {navegacion.map((item) => (
            <li key={item.href} className="border-b border-line/60 last:border-0">
              <a
                href={item.href}
                onClick={() => setAbierta(false)}
                className="toque block py-3.5 text-[0.95rem] text-muted transition-colors hover:text-ink"
              >
                {item.etiqueta}
              </a>
            </li>
          ))}
          <li className="pt-4">
            <Boton
              href={site.contacto.agenda || "#contacto"}
              variante="primario"
              className="toque w-full"
              magnetico={false}
            >
              Agenda una llamada
            </Boton>
          </li>
        </ul>
      </div>
    </nav>
  );
}
