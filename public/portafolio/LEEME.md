# Piezas del portafolio

| Archivo | Qué es | Peso |
| --- | --- | --- |
| `restaurante-vertical.mp4` | video vertical 9:16, 1080×1920, 9 s, con audio | 4,6 MB |
| `restaurante-vertical-poster.jpg` | primer cuadro | 150 KB |
| `nexora-crm.mp4` | video horizontal 16:9, 1920×1080, 10 s, con audio | 4,7 MB |
| `nexora-crm-poster.jpg` | primer cuadro | 166 KB |
| `clinica-serena.jpg` | anuncio estático 1:1, 1254×1254 | 491 KB |
| `sony-xm6.jpg` | anuncio estático 1:1, 1254×1254 | 450 KB |

Los dos videos se reproducen en bucle y en silencio. Cada uno lleva un botón
"Oír" en su esquina: solo uno puede sonar a la vez, y al salir de pantalla se
detienen para que no quede audio suelto.

## Cambiar o agregar piezas

Edita el arreglo `piezas` en `src/lib/content.ts`. Cada entrada lleva `tipo`
(`"video"` o `"imagen"`), la ruta del archivo, el `formato` y la `nota` que se
ven sobre la pieza, y un `alt` que describe la imagen para quien no la ve.

La rejilla espera, en este orden: un video vertical, un video horizontal y dos
imágenes cuadradas. Los dos videos comparten fila y altura porque el ancho de
cada uno crece en proporción a su formato. Si cambias esos formatos, ajusta
también las clases en `src/components/sections/Portafolio.tsx`.

## Receta para los videos

Los originales venían a 720×1280 y 1280×720. Se escalan al doble para que no
se vean blandos en una pantalla retina, donde un teléfono de 340 px pide unos
1020 píxeles reales. Se quita antes el ruido de compresión y se escala con
lanczos, que es mejor que el escalado del navegador, con un realce suave.

```bash
# ANCHO:ALTO = 1080:1920 en vertical, 1920:1080 en horizontal
ffmpeg -i origen.mp4 -vf "hqdn3d=1.5:1:4:4,\
scale=ANCHO:ALTO:flags=lanczos+accurate_rnd+full_chroma_int,\
unsharp=3:3:0.6:3:3:0,setsar=1" \
  -c:v libx264 -crf 23 -preset medium -profile:v high -level 4.2 \
  -pix_fmt yuv420p -g 48 -c:a aac -b:a 128k -ac 2 \
  -movflags +faststart -y salida.mp4
ffmpeg -ss 0.4 -i salida.mp4 -frames:v 1 -q:v 3 salida-poster.jpg
```

Las imágenes se guardan desde el PNG original a calidad 93 sin submuestreo de
color, para que el dorado y los bordes del texto no se ensucien. No se
escalan: 1254 px ya es más de lo que cualquier pantalla pide, porque la
tarjeta más grande son 440 px y al doble de densidad son 880.

## PENDIENTE: la pieza de audio de consumo

Ese anuncio usa el logo de una marca real y un modelo de producto que no
existe. Va rotulado como "pieza de concepto" para que nadie lo lea como una
campaña encargada por la marca. Si algún día lo fue, quita esa palabra en
`src/lib/content.ts`; si no, conviene dejarla.
