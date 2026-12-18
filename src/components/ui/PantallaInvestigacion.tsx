import { investigacion as inv } from "@/lib/investigacion";

/**
 * El fondo de la sección de paquetes: la pantalla de una laptop negra con
 * una investigación de restaurante abierta.
 *
 * Es decorativo, así que va entero bajo `aria-hidden`: quien use lector de
 * pantalla no tiene por qué oír una maqueta. Los datos son inventados y la
 * propia pantalla lo dice; la foto del plato sí es real.
 */
export function PantallaInvestigacion() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-0 -z-10 w-[170vw] max-w-[74rem] -translate-x-1/2 -translate-y-[6%] lg:top-1/2 lg:w-[136vw] lg:-translate-y-1/2"
    >
      <div className="escritorio-luz absolute -inset-[20%] rounded-[50%]" />

      <div className="laptop relative">
        <div className="laptop-tapa rounded-[1.1rem] border border-white/14 p-[0.85%] shadow-[0_70px_180px_-60px_rgba(0,0,0,0.95)]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.75rem] border border-black/60 bg-[#06070b] [container-type:inline-size]">
            <Pantalla />
            <div className="laptop-reflejo absolute inset-0" />
          </div>
        </div>

        {/* La bisagra y la base, para que se lea como una laptop */}
        <div className="laptop-base mx-auto h-2 w-[103%] rounded-b-md" />
        <div className="laptop-canto mx-auto h-1.5 w-[107%] rounded-b-xl" />
      </div>

      <div className="escritorio-velo absolute -inset-[18%]" />
    </div>
  );
}

function Pantalla() {
  return (
    <div className="flex h-full w-full flex-col">
      <BarraVentana />
      <div className="flex min-h-0 flex-1">
        <Menu />
        <Tablero />
      </div>
    </div>
  );
}

function BarraVentana() {
  return (
    <div className="flex items-center gap-[0.74cqw] border-b border-white/8 bg-white/[0.03] px-[0.99cqw] py-[0.62cqw]">
      <span className="flex gap-[0.31cqw]">
        <i className="block h-[0.5cqw] w-[0.5cqw] rounded-full bg-white/25" />
        <i className="block h-[0.5cqw] w-[0.5cqw] rounded-full bg-white/18" />
        <i className="block h-[0.5cqw] w-[0.5cqw] rounded-full bg-white/18" />
      </span>
      <span className="truncate text-[0.68cqw] tracking-[0.16em] text-white/35 uppercase">
        {inv.archivo}
      </span>
    </div>
  );
}

function Menu() {
  return (
    <nav className="hidden w-[16%] shrink-0 flex-col gap-[0.68cqw] border-r border-white/8 bg-white/[0.015] px-[0.87cqw] py-[1.12cqw] sm:flex">
      {inv.menu.map((m) => (
        <span
          key={m.clave}
          className={`flex items-center gap-[0.5cqw] text-[0.71cqw] ${
            m.activo ? "text-electric-soft" : "text-white/28"
          }`}
        >
          <i
            className={`block h-[0.43cqw] w-[0.43cqw] shrink-0 rounded-[0.09cqw] ${
              m.activo ? "bg-electric-bright" : "bg-white/18"
            }`}
          />
          <span className="truncate">{m.texto}</span>
        </span>
      ))}
    </nav>
  );
}

function Tablero() {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[0.99cqw] px-[1.36cqw] py-[1.24cqw]">
      <header className="flex items-start justify-between gap-[1.24cqw]">
        <div className="min-w-0">
          <p className="truncate text-[1.3cqw] font-semibold tracking-[-0.02em] text-white/80">
            {inv.negocio}
          </p>
          <p className="mt-[0.25cqw] truncate text-[0.71cqw] text-white/32">
            {inv.subtitulo}
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-amber-200/30 bg-amber-200/10 px-[0.68cqw] py-[0.28cqw] text-[0.62cqw] tracking-[0.14em] text-amber-100/70 uppercase">
          {inv.sello}
        </span>
      </header>

      <div className="flex min-h-0 flex-1 gap-[0.99cqw]">
        <div className="flex w-[34%] shrink-0 flex-col gap-[0.74cqw]">
          <figure className="relative overflow-hidden rounded-[0.37cqw] border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={inv.foto.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="block aspect-[2/1] w-full object-cover opacity-40 saturate-50"
            />
            {/* La foto es lo más brillante del tablero: se apaga un poco más
                para que no se transparente a través de las tarjetas */}
            <span className="absolute inset-0 bg-void/35" />
            <figcaption className="bg-white/[0.03] px-[0.56cqw] py-[0.37cqw] text-[0.62cqw] text-white/32">
              {inv.foto.pie}
            </figcaption>
          </figure>

          <div className="grid flex-1 grid-cols-2 gap-[0.5cqw]">
            {inv.indicadores.map((k) => (
              <div
                key={k.clave}
                className="flex flex-col justify-center rounded-[0.31cqw] border border-white/8 bg-white/[0.025] px-[0.62cqw] py-[0.56cqw]"
              >
                <span className="text-[1.18cqw] font-semibold tracking-[-0.02em] text-white/75">
                  {k.valor}
                </span>
                <span className="mt-[0.15cqw] text-[0.59cqw] leading-tight text-white/30">
                  {k.texto}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-[0.74cqw]">
          <Grafico />
          <Tabla />
          <Hallazgo />
        </div>
      </div>
    </div>
  );
}

function Grafico() {
  return (
    <div className="rounded-[0.37cqw] border border-white/8 bg-white/[0.02] px-[0.87cqw] py-[0.68cqw]">
      <p className="text-[0.71cqw] text-white/45">{inv.grafico.titulo}</p>
      <div className="mt-[0.62cqw] flex h-[4.34cqw] items-end gap-[0.5cqw]">
        {inv.grafico.barras.map((b) => (
          <span
            key={b.mes}
            className="flex flex-1 flex-col items-center gap-[0.25cqw]"
          >
            <i
              className="block w-full rounded-t-[0.12cqw] bg-gradient-to-t from-electric/30 to-electric-bright/70"
              style={{ height: `${b.alto}%` }}
            />
            <span className="text-[0.53cqw] text-white/25">{b.mes}</span>
          </span>
        ))}
      </div>
      <p className="mt-[0.37cqw] text-[0.56cqw] text-white/22">
        {inv.grafico.pie}
      </p>
    </div>
  );
}

function Tabla() {
  return (
    <div className="min-w-0 flex-1 rounded-[0.37cqw] border border-white/8 bg-white/[0.02] px-[0.87cqw] py-[0.68cqw]">
      <p className="text-[0.71cqw] text-white/45">{inv.tabla.titulo}</p>
      <table className="mt-[0.56cqw] w-full table-fixed border-collapse text-left">
        <thead>
          <tr>
            {inv.tabla.columnas.map((c) => (
              <th
                key={c}
                className="truncate pb-[0.37cqw] text-[0.56cqw] font-normal tracking-[0.1em] text-white/25 uppercase"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {inv.tabla.filas.map((f) => (
            <tr key={f[0]} className="border-t border-white/6">
              {f.map((celda, i) => (
                <td
                  key={celda}
                  className={`truncate py-[0.34cqw] text-[0.65cqw] ${
                    i === 0 ? "text-white/55" : "text-white/32"
                  }`}
                >
                  {celda}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Hallazgo() {
  return (
    <div className="rounded-[0.37cqw] border border-electric-bright/22 bg-electric/8 px-[0.87cqw] py-[0.62cqw]">
      <span className="text-[0.56cqw] tracking-[0.16em] text-electric-soft/70 uppercase">
        {inv.hallazgo.etiqueta}
      </span>
      <p className="mt-[0.25cqw] text-[0.71cqw] leading-snug text-white/50">
        {inv.hallazgo.texto}
      </p>
    </div>
  );
}
