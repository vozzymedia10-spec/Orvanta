/**
 * La costura entre dos secciones: una línea fina que las atraviesa y el
 * isotipo latiendo justo en medio. Los márgenes negativos se comen parte del
 * relleno de las secciones vecinas, así que el isotipo queda centrado en el
 * hueco y no se lee como un corte, sino como el paso de una a otra.
 *
 * Es decoración: va bajo `aria-hidden`.
 */
export function Juntura() {
  return (
    <div
      aria-hidden
      className="relative z-10 -my-14 flex h-36 items-center justify-center sm:-my-16 sm:h-44"
    >
      {/* La línea sube desde el método y baja hacia el portafolio */}
      <span className="absolute left-1/2 top-0 h-[calc(50%-2.4rem)] w-px -translate-x-1/2 bg-gradient-to-b from-transparent to-electric-bright/35" />
      <span className="absolute bottom-0 left-1/2 h-[calc(50%-2.4rem)] w-px -translate-x-1/2 bg-gradient-to-t from-transparent to-electric-bright/35" />

      {/* El halo, para que el isotipo no se pegue al negro */}
      <span className="juntura-halo pointer-events-none absolute left-1/2 top-1/2 block h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--color-electric)_0%,transparent_68%)] blur-2xl" />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/isotipo.png"
        alt=""
        loading="lazy"
        decoding="async"
        className="juntura-iso relative h-16 w-16 object-contain sm:h-20 sm:w-20"
      />
    </div>
  );
}
