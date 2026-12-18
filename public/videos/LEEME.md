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

---

## Video del método (`#metodo`)

| Archivo | Qué es | Dónde se usa |
| --- | --- | --- |
| `metodo-orvanta-16x9-1080.mp4` | Montaje original, 1920×1080, 15 s, 1,5 MB | Pantallas de 768 px o más |
| `metodo-orvanta-1x1-720.mp4` | Recorte cuadrado, 720×720, 15 s, 0,46 MB | Pantallas de menos de 768 px |
| `metodo-orvanta-16x9-poster.jpg` | Primer cuadro del 16:9 | Póster de escritorio |
| `metodo-orvanta-1x1-poster.jpg` | Primer cuadro del 1:1 | Póster de teléfono |

El video se reproduce en bucle, en silencio y sin controles. Con
`prefers-reduced-motion` no arranca solo: queda el póster y los controles.

### PENDIENTE: el corte 1:1 es derivado, no original

Solo llegó el montaje 16:9. El cuadrado se armó aquí a partir de él:
el dial se recorta en círculo y se coloca arriba, y el panel de texto
debajo, para que el texto siga siendo legible en teléfono. Un 16:9
completo en una pantalla de 350 px deja la tipografía del panel en unos
8 px, ilegible.

Cuando exista el 1:1 original, se reemplaza el archivo con el mismo
nombre y no hay que tocar código.

Receta usada:

```bash
ffmpeg -i origen-16x9.mp4 -filter_complex "\
[0:v]crop=960:960:10:60,scale=264:264,format=rgba,\
geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':\
a='255*clip((132-hypot(X-131.5,Y-131.5))/30,0,1)'[dial];\
[0:v]crop=950:610:930:240,scale=684:439,format=rgba,\
geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':\
a='255*min(1,min(min(X,W-1-X),min(Y,H-1-Y))/30)'[panel];\
color=c=0x000000:s=720x720:r=30:d=15.0[bg];\
[bg][dial]overlay=228:4[a];\
[a][panel]overlay=18:262,format=yuv420p[out]" \
  -map "[out]" -r 30 -c:v libx264 -crf 25 -preset medium \
  -profile:v high -level 4.0 -pix_fmt yuv420p -g 60 \
  -movflags +faststart -an metodo-orvanta-1x1-720.mp4
```

Ojo con `color=`: sin `d=` la fuente es infinita y el archivo crece sin fin.

---

## Video "Los seis errores" (`#errores`)

| Archivo | Qué es | Peso |
| --- | --- | --- |
| `orvanta_seis_errores_720p_con_voz.mp4` | 1280×720, 58,6 s, con voz | 6,7 MB |
| `orvanta_seis_errores_portada.jpg` | póster mientras carga | 53 KB |

El original venía en 1112×624 y 19 MB. Se escaló a 720p exacto (16:9) y se
volvió a comprimir: mismo metraje, una tercera parte del peso.

```bash
ffmpeg -i origen.mp4 \
  -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,setsar=1" \
  -c:v libx264 -crf 26 -preset medium -profile:v high -level 4.0 \
  -pix_fmt yuv420p -g 60 -c:a aac -b:a 96k -ac 2 -movflags +faststart \
  orvanta_seis_errores_720p_con_voz.mp4
```

Cómo se comporta en la página:

- De borde a borde. En escritorio ocupa el alto de la ventana; en teléfono
  mantiene el ancho completo y el alto sale de la proporción 16:9.
- Arranca desde el segundo cero cada vez que la sección entra en pantalla, y
  se detiene al salir, para que la voz no siga sonando sobre otra sección.
- Intenta sonar desde el principio. Los navegadores casi siempre lo bloquean,
  así que se queda en silencio y se le quita el silencio en la primera
  interacción de verdad (clic, toque o tecla). El scroll y la rueda también se
  escuchan, pero no cuentan como gesto para el navegador: si el intento falla,
  vuelve al silencio y sigue esperando.
- El botón de la esquina manda sobre todo lo anterior. Si lo usas para
  silenciar, no se vuelve a activar el sonido solo.
- Con `prefers-reduced-motion` no arranca: queda el póster con los controles.
