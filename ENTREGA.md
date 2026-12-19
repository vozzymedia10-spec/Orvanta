# ORVANTA · qué quedó hecho y qué falta por tu lado

## Correr el proyecto

```bash
npm run dev     # desarrollo, http://localhost:3000
npm run build   # build de producción
npm run start   # servir el build
```

## Lo que falta poner (todo está marcado como PENDIENTE en la página)

Lo que ya está resuelto queda marcado como listo.

### 1. Logo · listo

Ya está puesto, en el encabezado, en el pie y como favicon. Los detalles de
cada pieza están en `public/brand/LEEME.md`.

### 2. Video del hero · listo

Ya está puesto. El clip que mandaste quedó codificado en `public/videos/`:

| Archivo | Para qué | Peso |
| --- | --- | --- |
| `hero-scroll.mp4` | 1080p, el que recorre el scroll | 7,6 MB |
| `hero-scroll-720.mp4` | 720p, laptops angostas | 4,7 MB |
| `hero-poster.jpg` | primer cuadro, se pinta antes del video y es el fondo del hero en teléfono | 44 KB |
| `hero-ending.jpg` | último cuadro | 242 KB |

Si algún día lo cambias, los comandos exactos están en
`public/videos/LEEME.md`. Lo que no se puede saltar es el keyframe cada 8
cuadros: sin eso el scroll se traba.

### 3. Video "Los seis errores" · listo

Va justo antes del método, de borde a borde. Ocupa el alto de la ventana en
pantallas apaisadas; en teléfono y tablet de pie mantiene el ancho completo
con alto 16:9, para no recortar el texto de los costados.

Se guardan tres copias y el navegador baja **una sola**, la que corresponde a
su pantalla: 720p (7,6 MB) en teléfonos, 1080p (19,2 MB) en escritorio normal
y 1440p (25,8 MB) en retina y monitores grandes.

No hay versión 4K porque el máster que llegó es de 1112×624: un archivo de 4K
pesaría unos 50 MB y no mostraría un detalle más. Si exportas el proyecto a
1080p nativo o más, se vuelve a codificar y se gana nitidez de verdad.

Lleva voz, así que intenta sonar solo. Los navegadores bloquean el autoplay
con sonido, de modo que empieza en silencio y se activa en la primera
interacción real (clic, toque o tecla). El botón de la esquina manda: si
silencias a mano, no se vuelve a activar solo. Detalles en
`public/videos/LEEME.md`.

Un aviso: un video a pantalla completa que empieza a hablar sin que se lo
pidan molesta a parte de la gente y puede subir el rebote. Si quieres, se
cambia a que arranque en silencio y suene solo al pulsar el botón.

### 4. Video del método · casi listo

La lista escrita de los cinco pasos ya no está: en su lugar va el montaje que
mandaste, en bucle, sin sonido y sin controles. Los cinco pasos siguen en el
HTML como texto oculto, para los lectores de pantalla y los buscadores.

| Archivo | Para qué | Peso |
| --- | --- | --- |
| `metodo-orvanta-16x9-1080.mp4` | escritorio y tablet, desde 768 px | 1,5 MB |
| `metodo-orvanta-1x1-720.mp4` | teléfono, por debajo de 768 px | 0,46 MB |
| `metodo-orvanta-16x9-poster.jpg` | póster de escritorio | 65 KB |
| `metodo-orvanta-1x1-poster.jpg` | póster de teléfono | 26 KB |

**PENDIENTE: el corte 1:1 lo armé yo.** De los tres archivos que pediste solo
llegó el 16:9. El cuadrado está hecho a partir de él: el dial arriba, recortado
en círculo, y el panel de texto debajo. Se armó así porque el 16:9 completo en
una pantalla de teléfono deja la tipografía del panel en unos 8 px y no se lee.

Cuando tengas el 1:1 original, pisa el archivo con el mismo nombre
(`public/videos/metodo-orvanta-1x1-720.mp4`) y vuelve a construir. No hay que
tocar código. Lo mismo con el póster, si prefieres otro cuadro.

### 5. Piezas del portafolio · listo

Ya no hay cuadros vacíos. La rejilla lleva cuatro piezas reales: el video
vertical del restaurante y el horizontal del CRM comparten fila y altura, y
debajo van los dos anuncios cuadrados.

Los dos videos van en bucle y en silencio, cada uno con un botón "Oír" en su
esquina. Solo uno puede sonar a la vez, y al salir de pantalla se detienen.

Detrás de la sección hay luces de neón difusas que laten con ritmos distintos.
Con `prefers-reduced-motion` se quedan quietas.

Para cambiar o agregar piezas, edita el arreglo `piezas` en
`src/lib/content.ts`. Las recetas de codificación están en
`public/portafolio/LEEME.md`.

**PENDIENTE: la pieza de audio de consumo.** Ese anuncio usa el logo de una
marca real y un modelo que no existe. Va rotulado como "pieza de concepto"
para que nadie lo lea como una campaña encargada por esa marca. Si lo fue,
quita esa palabra; si no, conviene dejarla.

### 5 bis. La laptop del fondo de paquetes · `src/lib/investigacion.ts`

Detrás de los tres paquetes hay la pantalla de una laptop con una
investigación de restaurante abierta. **Todo lo que dice ahí es inventado**:
el nombre del local, los competidores, las búsquedas, las reseñas y el
ticket. Por eso la propia pantalla lleva el sello «Datos de ejemplo» a la
vista. Lo único real es la foto del plato, que sale de tu pieza de portafolio
del restaurante (`public/paquetes/restaurante-plato.jpg`).

Si algún día quieres poner ahí una investigación de verdad, cambia
`src/lib/investigacion.ts` y quita el sello. Mientras tanto, déjalo marcado
como ejemplo: así nadie lo lee como un caso real.

### 5 ter. El rostro de las preguntas · `src/components/ui/RostroAnalista.tsx`

El fondo de las preguntas frecuentes es un rostro de perfil mirando un
holograma de datos. **Ese rostro está dibujado, no es una foto**: no tengo
ninguna foto de perfil tuya ni de un banco de imágenes, así que lo resolví
con una silueta muy desenfocada, que a ese tamaño y opacidad funciona.

Si quieres una foto real, mándamela (de perfil, mirando hacia la izquierda,
fondo oscuro o recortada) y la cambio: en el componente se sustituye el
`<path>` del contorno por un `<image>` con la misma caja y el holograma
sigue igual.

### 6. Datos de contacto · `src/lib/site.ts` · ya enlazados

Todos los datos de contacto viven en **un solo archivo**, `src/lib/site.ts`.
Nada está repetido en otro lado: el contacto y el pie de página leen de ahí.

Ya puestos, con lo que me mandaste:

| Campo | Valor | Dónde se ve |
| --- | --- | --- |
| `email` | `holaorvanta@gmail.com` | icono de Correo y pie |
| `whatsapp` | `+502 4069 1090` | texto que se lee en pantalla |
| `whatsappNumero` | `50240691090` | el enlace `wa.me` (solo dígitos, con el 502 de Guatemala) |
| `redes[0].url` | `https://www.instagram.com/orvantaagency/` | icono de Instagram y pie |

Comprobado en el navegador: los tres iconos enlazan a
`https://wa.me/50240691090`, `mailto:holaorvanta@gmail.com` y
`https://www.instagram.com/orvantaagency/`. Los datos **no se ven escritos**
en ninguna parte del sitio: están solo dentro del enlace de cada icono y en la
etiqueta que lee un lector de pantalla.

El número está escrito con el código de Guatemala porque el `+502` que me
diste es el de Guatemala. Si tu línea es de otro país, dime cuál y cambio las
dos líneas (`whatsapp` y `whatsappNumero`).

Lo que **todavía** está vacío en ese archivo, por si algún día lo quieres:
`ciudad`, `horario`, `agenda` y las redes de TikTok, LinkedIn y YouTube.
Ninguno se ve en la página, así que no hay nada roto ni ningún hueco a la
vista mientras sigan en blanco.

Nota sobre `agenda`: todos los botones «Agenda una llamada» y «Pregunta por
la web» bajan ahora **siempre** a la sección de contacto, tal como pediste. Si
algún día pones una URL de calendario ahí, dímelo y decidimos cuáles de esos
botones la usan.

### 7. Precios · listo, con una duda · `src/lib/content.ts`

Ya están los dos paquetes (Diagnóstico US$490 y Motor de contenido US$990 al
mes) y el paquete adicional de página web con sus dos formas de pago.

La nota de PENDIENTE que había debajo de los paquetes ya no se muestra, tal
como pediste. La duda sigue abierta y queda apuntada **aquí**: falta decir
**qué cubre la cuota mensual** de la página web (hosting, dominio, cambios,
soporte) y si la landing en cuotas tiene algún mínimo de permanencia. El
mínimo de 12 meses solo está puesto en el sitio de hasta 5 secciones, que es
donde lo decía tu lista. Cuando me lo digas, lo agrego a la tercera tarjeta.

Una nota de redacción: tu lista decía «2 videos UGC con avatar». Como pediste
que la web no hable de UGC, quedó escrito como **«2 videos con avatar al
mes»**. Si prefieres otra palabra, dímela y la cambio.

### 8. El contacto · listo

El formulario y las dos cajas («Por si prefieres escribir» y «Redes») ya no
están, tal como pediste. En su lugar hay tres iconos —WhatsApp, Correo e
Instagram— que brillan despacio y se agrandan al pasar por encima, sobre un
fondo de corazones, likes y demás siluetas flotando en azul.

Bajo los iconos no se lee ningún dato: ni el número, ni el correo, ni el
usuario. Solo los tres iconos y, debajo, una línea pequeña que parpadea
despacio: «Haz clic en el icono por donde prefieras escribirnos». El parpadeo
no baja de la mitad de brillo, para que siga leyéndose, y con movimiento
reducido se queda fijo y encendido.

Como el formulario desapareció, borré también el endpoint que lo recibía
(`src/app/api/contacto/route.ts`) y los textos del formulario, que ya no los
usaba nadie. Si algún día quieres el formulario de vuelta, está en el
historial de git.

Los tres iconos ya enlazan a tu WhatsApp, tu correo y tu Instagram (ver el
punto 6), así que el aviso de PENDIENTE que había debajo de ellos desapareció
solo: solo se muestra mientras falte algún dato.

### 8 bis. El pie de página · más corto

Quité del pie la columna de «Contacto» que estaba a la par de «Trabajar
juntos», y también los dos enlaces de abajo que decían PENDIENTE (aviso de
privacidad y términos). El pie queda con el logotipo, las dos columnas de
navegación y la línea del copyright. Ya no se ve ni un solo PENDIENTE en toda
la página.

### 9. Avisos legales · quitados del pie

Los dos enlaces de aviso de privacidad y términos ya no están en el pie, tal
como pediste. Siguen siendo algo que conviene tener si algún día corres
anuncios o pides datos a la gente; cuando quieras esas páginas, dímelo y las
agrego con su enlace de verdad.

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
