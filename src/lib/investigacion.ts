/**
 * Datos de la pantalla que se ve al fondo de la sección de paquetes.
 *
 * Es una maqueta: el restaurante, los competidores y todas las cifras son
 * INVENTADOS, y así queda dicho en la propia pantalla con el sello
 * "Datos de ejemplo". Lo único real es la foto del plato, que sale de la
 * pieza de portafolio del restaurante.
 *
 * No uses nada de este archivo como dato de un cliente real.
 */
export const investigacion = {
  archivo: "orvanta · investigación de mercado",
  negocio: "Trattoria del Puerto",
  subtitulo: "Restaurante italiano · zona centro",
  sello: "Datos de ejemplo",
  foto: {
    src: "/paquetes/restaurante-plato.jpg",
    pie: "Plato estrella · foto del local",
  },
  menu: [
    { clave: "resumen", texto: "Resumen", activo: true },
    { clave: "competencia", texto: "Competencia", activo: false },
    { clave: "cliente", texto: "Cliente ideal", activo: false },
    { clave: "embudo", texto: "Embudo", activo: false },
    { clave: "mensaje", texto: "Ángulos", activo: false },
    { clave: "plan", texto: "Plan 90 días", activo: false },
  ],
  indicadores: [
    { clave: "busquedas", valor: "9 400", texto: "búsquedas al mes" },
    { clave: "competidores", valor: "14", texto: "competidores cerca" },
    { clave: "resenas", valor: "1 240", texto: "reseñas leídas" },
    { clave: "ticket", valor: "US$17", texto: "ticket medio de la zona" },
  ],
  grafico: {
    titulo: "Búsquedas de «pasta cerca de mí»",
    pie: "Últimos ocho meses",
    barras: [
      { mes: "may", alto: 38 },
      { mes: "jun", alto: 46 },
      { mes: "jul", alto: 41 },
      { mes: "ago", alto: 58 },
      { mes: "sep", alto: 64 },
      { mes: "oct", alto: 57 },
      { mes: "nov", alto: 79 },
      { mes: "dic", alto: 92 },
    ],
  },
  tabla: {
    titulo: "Competencia cercana",
    columnas: ["Local", "Reseñas", "Ticket", "Cómo se vende"],
    filas: [
      ["Nonna Mía", "4,6", "US$19", "Receta de la abuela"],
      ["La Parrilla del Sur", "4,2", "US$15", "Porción grande"],
      ["Pasta & Vino", "4,7", "US$22", "Maridaje por copa"],
      ["Mercato 12", "3,9", "US$13", "Precio bajo"],
    ],
  },
  hallazgo: {
    etiqueta: "Hueco encontrado",
    texto:
      "Nadie en la zona comunica el almuerzo en 25 minutos. Es el ángulo libre para oficina.",
  },
} as const;
