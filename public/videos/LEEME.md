# Video del hero

Pon aquí dos archivos con estos nombres exactos:

- `hero-scroll.mp4` — la versión grande (1080p)
- `hero-scroll-720.mp4` — la versión ligera (720p), que usan las laptops
  angostas y las pantallas de hasta 1180px de ancho

Y dos imágenes, que se sacan del propio video:

- `hero-poster.jpg` — el primer frame, se pinta antes de que llegue el video
- `hero-ending.jpg` — el último frame, sirve como imagen de marca

## Cómo codificarlo para que el scrubbing no tartamudee

Lo que hace la diferencia es el intervalo de keyframes. El navegador solo puede
saltar con precisión a un keyframe, así que si están muy separados, el video se
traba al arrastrar. Un keyframe cada 8 frames lo arregla.

```bash
ffmpeg -i crudo.mp4 \
  -c:v libx264 -crf 18 -preset slow \
  -g 8 -keyint_min 8 \
  -pix_fmt yuv420p -movflags +faststart -an \
  hero-scroll.mp4
```

La versión de 720p, con el mismo criterio:

```bash
ffmpeg -i crudo.mp4 \
  -c:v libx264 -crf 20 -preset slow \
  -g 8 -keyint_min 8 -vf scale=1280:-2 \
  -pix_fmt yuv420p -movflags +faststart -an \
  hero-scroll-720.mp4
```

El póster y el frame final:

```bash
ffmpeg -i hero-scroll.mp4 -frames:v 1 -q:v 2 hero-poster.jpg
ffmpeg -sseof -0.1 -i hero-scroll.mp4 -update 1 -frames:v 1 -q:v 2 hero-ending.jpg
```

## Tamaño

Apunta a entre 4 y 8 MB para un clip de 6 segundos en 1080p. Si sale mucho más
pesado, sube `-crf` hacia 20 o 22 y vuelve a mirar los frames más tranquilos,
que son los primeros en romperse.

## Mientras no haya video

La página funciona igual. El hero cae en un fondo dibujado con CSS que se ve
completo, y aparece un aviso discreto de que falta el archivo. Nada se rompe.

## Para probar el scrubbing sin tener todavía tu video

ffmpeg puede generar un clip de prueba con el mismo perfil de codificación:

```bash
ffmpeg -f lavfi -i testsrc2=size=1920x1080:rate=30:duration=6 \
  -c:v libx264 -crf 18 -preset medium \
  -g 8 -keyint_min 8 \
  -pix_fmt yuv420p -movflags +faststart -an \
  public/videos/hero-scroll.mp4

ffmpeg -i public/videos/hero-scroll.mp4 -vf scale=1280:-2 \
  -c:v libx264 -crf 20 -preset medium \
  -g 8 -keyint_min 8 \
  -pix_fmt yuv420p -movflags +faststart -an \
  public/videos/hero-scroll-720.mp4

ffmpeg -i public/videos/hero-scroll.mp4 -frames:v 1 -q:v 2 public/videos/hero-poster.jpg
```

Bórralos cuando llegue el material real.

## Importante al agregar los archivos

La página detecta qué archivos existen leyendo la carpeta en el servidor. En
`npm run dev` eso se vuelve a mirar en cada recarga, pero la versión de
producción se arma una sola vez: después de copiar los videos hay que volver a
correr `npm run build`.
