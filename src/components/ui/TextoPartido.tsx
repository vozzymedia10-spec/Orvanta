import type { CSSProperties } from "react";
import { rng, type Entrada } from "@/lib/hero";

type Props = {
  texto: string;
  entrada: Entrada;
  /** Semilla fija: el mismo reparto en cada carga, en el servidor y en el cliente. */
  semilla: number;
  reparto?: number;
  /** Palabras que llevan el acento, en minúsculas y sin signos. */
  enfasis?: string[];
  className?: string;
};

const normalizar = (p: string) =>
  p
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

/**
 * Parte un titular en palabras y caracteres con variables CSS propias.
 * El lector de pantalla recibe la frase entera; la copia visual va oculta para él.
 */
export function TextoPartido({
  texto,
  entrada,
  semilla,
  reparto = 0.5,
  enfasis = [],
  className = "",
}: Props) {
  const azar = rng(semilla);
  const palabras = texto.split(" ");
  const totalCaracteres = texto.replace(/\s/g, "").length;
  const marcadas = enfasis.map(normalizar);

  let indiceCaracter = 0;

  return (
    <>
      <span className="sr-only">{texto}</span>
      <span aria-hidden className={`texto-partido ${className}`}>
        {palabras.map((palabra, ip) => {
          const limpia = normalizar(palabra.replace(/[.,;:]/g, ""));
          const esEnfasis = marcadas.includes(limpia) || marcadas.includes(normalizar(palabra));

          // Umbral por palabra, en orden de lectura.
          const umbralPalabra = (ip / Math.max(1, palabras.length - 1)) * reparto;

          return (
            <span
              key={`${palabra}-${ip}`}
              className={`w${esEnfasis ? " em" : ""}`}
              style={{ "--th": umbralPalabra.toFixed(3) } as CSSProperties}
            >
              {Array.from(palabra).map((caracter, ic) => {
                const i = indiceCaracter++;
                const vars: CSSProperties = {};

                if (entrada === "dispersion") {
                  // Umbral y desvío al azar: los caracteres se juntan desde fuera.
                  (vars as Record<string, string>)["--th"] = (azar() * 0.55).toFixed(3);
                  (vars as Record<string, string>)["--jx"] = `${(azar() * 2 - 1) * 46}px`;
                  (vars as Record<string, string>)["--jy"] = `${(azar() * 2 - 1) * 34}px`;
                  (vars as Record<string, string>)["--jr"] = `${(azar() * 2 - 1) * 22}deg`;
                } else {
                  // Orden de lectura, con un toque de azar para que no suene mecánico.
                  (vars as Record<string, string>)["--th"] = (
                    (i / Math.max(1, totalCaracteres - 1)) * reparto +
                    azar() * 0.06
                  ).toFixed(3);
                }

                return (
                  <span key={`${caracter}-${ic}`} className="c" style={vars}>
                    {caracter}
                  </span>
                );
              })}
              {ip < palabras.length - 1 ? <span className="esp">&nbsp;</span> : null}
            </span>
          );
        })}
      </span>
    </>
  );
}
