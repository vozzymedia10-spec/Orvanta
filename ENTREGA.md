# ORVANTA · qué quedó hecho y qué falta por tu lado

## Correr el proyecto

```bash
npm run dev     # desarrollo, http://localhost:3000
npm run build   # build de producción
npm run start   # servir el build
```

## Lo que falta poner (todo está marcado como PENDIENTE en la página)

### 1. Logo · `public/brand/`

Dos archivos, con estos nombres exactos:

- `logotipo.png`, la marca completa, para el encabezado y el pie
- `isotipo.png`, solo el símbolo, cuadrado

Mientras no estén, se dibuja un isotipo provisional en SVG y el nombre en
tipografía. La página no se rompe ni muestra imágenes caídas: el servidor
revisa qué archivos existen antes de pedirlos.

### 2. Video del hero · `public/videos/`

- `hero-scroll.mp4` (1080p) y `hero-scroll-720.mp4` (720p)
- `hero-poster.jpg` (primer frame) y `hero-ending.jpg` (último frame)

**El intervalo de keyframes es lo que hace que el scroll no tartamudee.** Los
comandos de ffmpeg exactos, y uno para generar un clip de prueba, están en
`public/videos/LEEME.md`. Léelo antes de codificar.

Sin el video la página se ve completa: el hero cae en un fondo dibujado con CSS
y se muestra un aviso discreto abajo a la derecha.

### 3. Piezas del portafolio · `public/portafolio/`

Ocho espacios, cada uno con el formato que espera marcado en pantalla
(9:16, 16:9, 1:1). Instrucciones en `public/portafolio/LEEME.md`.

### 4. Datos de contacto · `src/lib/site.ts`

| Campo | Línea | Qué poner |
| --- | --- | --- |
| `email` | 19 | tu correo real |
| `whatsapp` | 20 | número en formato internacional |
| `agenda` | 26 | la URL de tu calendario (Calendly, Cal.com, lo que uses) |
| `ciudad` | 23 | ciudad y país |
| `horario` | 24 | días y horas de atención |
| `redes` | 29 a 32 | usuario y URL de cada red |

Si `agenda` queda vacío, los botones «Agenda una llamada» bajan al formulario.

### 5. Precios · `src/lib/content.ts`

Los tres paquetes tienen el precio como espacio en blanco. Busca `PENDIENTE`
en ese archivo.

### 6. El formulario · `src/app/api/contacto/route.ts`

Hoy valida los datos y los deja en el log del servidor. Falta conectarlo a tu
correo o a tu CRM. Está comentado dónde.

### 7. Avisos legales · `src/lib/content.ts`, al final

Aviso de privacidad y términos. Mientras no existan las páginas, en el pie
aparecen como texto subrayado y no como enlaces, para que nadie haga clic a
ninguna parte.

## Importante al agregar archivos

La página detecta qué logos y videos existen leyendo la carpeta en el servidor.
En `npm run dev` eso se vuelve a mirar en cada recarga, pero producción se arma
una sola vez: **después de copiar los archivos hay que volver a correr
`npm run build`.**

## Nada inventado

No hay testimonios, clientes, cifras ni resultados en ninguna parte. Donde
faltaba un dato quedó un espacio marcado, no un relleno creíble.

## Cómo funciona el hero

El hero mide 460svh. Mientras bajas, el video no se reproduce: se recorre
cuadro por cuadro siguiendo el scroll, y encima pasan tres frases.

El video se descarga completo como Blob antes de empezar (con un anillo de
progreso), porque pedirlo por partes hace que el navegador se trabe al saltar
hacia atrás. El avance se suaviza con una interpolación normalizada por tiempo
de cuadro, así va igual a 60 Hz que a 120 Hz, y el bucle se detiene solo cuando
alcanza la posición.

El recorrido con scroll se apaga y se cambia por un hero estático, sin pedir el
video, en cinco casos:

1. ancho de hasta 720px
2. vertical y hasta 1024px de ancho
3. vertical con pantalla táctil
4. horizontal, táctil y de hasta 560px de alto
5. `prefers-reduced-motion: reduce`

Las cinco se escuchan en vivo: si giras el teléfono o activas movimiento
reducido con la página abierta, cambia de modo sin recargar.

## Accesibilidad

- Contraste verificado contra el peor cuadro del video, no contra el fondo negro
- Todo el texto del hero existe como una sola frase para los lectores de
  pantalla, aunque visualmente esté partido en palabras y letras
- Objetivos táctiles de 44px en pantallas táctiles
- Enlace para saltar al contenido, foco visible y el video marcado como
  decorativo
