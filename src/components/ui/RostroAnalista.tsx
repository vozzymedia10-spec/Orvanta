/**
 * Fondo de las preguntas frecuentes: un rostro de perfil, grande y
 * desenfocado al costado derecho, mirando un holograma de datos.
 *
 * El rostro es una silueta dibujada, no una fotografía. Va muy desenfocado y
 * a baja opacidad, así que funciona como atmósfera, no como retrato. Si algún
 * día hay una foto real de perfil, se cambia el `<path>` por un `<image>` con
 * la misma caja y el resto sigue igual.
 *
 * Todo es decorativo: va bajo `aria-hidden`.
 */
export function RostroAnalista() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 900 800"
        preserveAspectRatio="xMidYMid meet"
        className="absolute right-[-10%] top-1/2 w-[150vw] max-w-[68rem] -translate-y-1/2"
      >
        <defs>
          <linearGradient id="rostro-piel" x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0" stopColor="#1d4478" />
            <stop offset="0.4" stopColor="#0e2444" />
            <stop offset="1" stopColor="#070c16" />
          </linearGradient>
          <linearGradient id="rostro-canto" x1="0" y1="0.1" x2="0.8" y2="0.9">
            <stop offset="0" stopColor="#dbe9ff" />
            <stop offset="0.45" stopColor="#5f9bff" />
            <stop offset="1" stopColor="#0b5fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="rostro-recorte">
            <path d={PERFIL} />
          </clipPath>
        </defs>

        {/* El rostro, fuera de foco */}
        <g className="rostro-difuso" transform="translate(372 58)">
          <path d={PERFIL} fill="url(#rostro-piel)" />
          <path
            d={PERFIL}
            fill="none"
            stroke="url(#rostro-canto)"
            strokeWidth="4.5"
          />

          <g clipPath="url(#rostro-recorte)" opacity="0.45">
            {/* Las líneas de escaneo que recorren la cara */}
            {LINEAS.map((y) => (
              <line
                key={y}
                x1="100"
                x2="520"
                y1={y}
                y2={y}
                stroke="#9ec6ff"
                strokeWidth="1.2"
              />
            ))}
          </g>

          {/* Oreja y ojo: lo justo para que se lea como una persona */}
          <path
            d="M292 276 C316 270 330 292 325 316 C320 340 306 352 293 350"
            fill="none"
            stroke="#9ec6ff"
            strokeWidth="2.4"
            opacity="0.42"
          />
          <ellipse
            cx="193"
            cy="292"
            rx="18"
            ry="9.5"
            fill="none"
            stroke="#dbe9ff"
            strokeWidth="2.4"
            opacity="0.5"
          />
        </g>

        {/* El holograma que está mirando: eso sí queda nítido */}
        <g className="holo-datos">
          <g className="holo-anillo" style={{ transformOrigin: "340px 420px" }}>
            <circle
              cx="340"
              cy="420"
              r="172"
              fill="none"
              stroke="#3d8bff"
              strokeWidth="1.3"
              strokeDasharray="3 10"
              opacity="0.4"
            />
            <circle
              cx="340"
              cy="420"
              r="134"
              fill="none"
              stroke="#7fb2ff"
              strokeWidth="1.1"
              strokeDasharray="24 16"
              opacity="0.28"
            />
          </g>

          <Panel x={192} y={248} w={182} h={92} barras={[0.82, 0.54, 0.68]} />
          <Panel x={238} y={360} w={198} h={78} barras={[0.46, 0.9]} />
          <Panel x={180} y={470} w={166} h={88} barras={[0.7, 0.38, 0.88]} />

          {/* Los hilos que unen la mirada con los paneles */}
          <g stroke="#7fb2ff" strokeWidth="1.1" opacity="0.32" fill="none">
            <path d="M556 352 L376 296" />
            <path d="M556 352 L438 400" />
            <path d="M556 352 L348 516" />
          </g>

          {PUNTOS.map(([cx, cy]) => (
            <circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="3.6"
              fill="#9ec6ff"
              opacity="0.65"
            />
          ))}
        </g>
      </svg>

      <div className="velo-preguntas absolute inset-0" />
    </div>
  );
}

/** Un panel del holograma, con sus barras. */
function Panel({
  x,
  y,
  w,
  h,
  barras,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  barras: number[];
}) {
  const alto = 7;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill="#0b5fff"
        fillOpacity="0.08"
        stroke="#3d8bff"
        strokeOpacity="0.42"
        strokeWidth="1.3"
      />
      <rect
        x={x + 16}
        y={y + 16}
        width={w * 0.42}
        height="5"
        rx="2.5"
        fill="#9ec6ff"
        opacity="0.5"
      />
      {barras.map((b, i) => (
        <rect
          key={i}
          x={x + 16}
          y={y + 34 + i * (alto + 7)}
          width={(w - 32) * b}
          height={alto}
          rx={alto / 2}
          fill="#3d8bff"
          opacity={0.45}
        />
      ))}
    </g>
  );
}

const LINEAS = Array.from({ length: 22 }, (_, i) => 90 + i * 24);

const PUNTOS: [number, number][] = [
  [376, 296],
  [438, 400],
  [348, 516],
];

/** El contorno del perfil, mirando a la izquierda. Caja de 600 × 800. */
const PERFIL = `M278 82
C198 82 148 148 141 226
C137 250 138 260 142 268
C145 276 151 278 149 286
C144 306 129 334 118 354
C112 363 114 370 122 374
C133 380 147 380 153 386
C157 392 154 398 151 404
C145 412 142 418 144 424
C148 432 155 435 157 443
C159 449 155 455 159 463
C166 483 181 499 204 506
C250 522 306 504 342 466
C342 488 340 504 338 524
L338 800 L444 800 L444 560
C448 530 444 506 438 486
C458 440 470 374 464 296
C456 168 372 82 278 82 Z`;
