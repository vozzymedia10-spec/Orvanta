# Marca

## Lo que usa la página

- `logotipo.png` — marca completa en claro, fondo transparente. Va en el
  encabezado y en el pie.
- `isotipo.png` — solo el símbolo, en claro, fondo transparente.

Están en claro porque el sitio es oscuro. Salieron del original en negro: el
fondo blanco se quitó y el trazo se pasó a blanco conservando el degradado
como variación de opacidad, así que el brillo metálico de la "V" y de la "A"
y los tres trazos de circuito siguen ahí, solo que invertidos en valor.

## Las otras piezas

- `logotipo-oscuro.png` y `isotipo-oscuro.png` — el original tal cual, en
  negro, solo sin el fondo blanco. Para documentos, membretes o cualquier
  fondo claro.
- `isotipo-cuadrado.png` — el símbolo centrado en un lienzo cuadrado de
  1024px, transparente. Para perfiles de redes.

El favicon y el icono de iOS se generan de `src/app/icon.png` y
`src/app/apple-icon.png`, que son el isotipo sobre un cuadro oscuro para que
se vea también en las pestañas de navegador en tema claro.

## Si cambias el logo

Reemplaza el archivo con el mismo nombre y vuelve a correr `npm run build`.
La página revisa qué archivos existen al construir; si borras `logotipo.png`,
cae sola en una marca dibujada en SVG y nada se ve roto.
