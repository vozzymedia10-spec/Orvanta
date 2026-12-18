/**
 * Configuración central de ORVANTA.
 * Todo lo que diga PENDIENTE es un espacio para completar con datos reales.
 * No hay cifras, clientes ni resultados inventados en este archivo.
 */

export const PENDIENTE = "PENDIENTE" as const;

export const site = {
  nombre: "ORVANTA",
  lema: "Investigamos antes de proponer",
  descripcion:
    "Agencia que investiga el mercado antes de crear estrategia y contenido con IA para negocios, ecommerce y empresas.",
  // Cambia esto por tu dominio real cuando lo tengas.
  url: "https://orvanta.com",
  idioma: "es",
  contacto: {
    // === ESPACIOS PARA COMPLETAR ===
    email: "PENDIENTE: hola@tudominio.com",
    whatsapp: "PENDIENTE: +00 000 000 0000",
    // Número en formato internacional sin signos, solo dígitos. Ej: 521234567890
    whatsappNumero: "",
    ciudad: "PENDIENTE: ciudad, país",
    horario: "PENDIENTE: días y horario de atención",
    // Pega aquí tu enlace de Calendly / Cal.com / Google Calendar
    agenda: "",
  },
  redes: [
    { nombre: "Instagram", usuario: "PENDIENTE: @orvanta", url: "" },
    { nombre: "TikTok", usuario: "PENDIENTE: @orvanta", url: "" },
    { nombre: "LinkedIn", usuario: "PENDIENTE: /company/orvanta", url: "" },
    { nombre: "YouTube", usuario: "PENDIENTE: @orvanta", url: "" },
  ],
} as const;

export const navegacion = [
  { etiqueta: "El problema", href: "#problema" },
  { etiqueta: "Método", href: "#metodo" },
  { etiqueta: "Servicios", href: "#servicios" },
  { etiqueta: "Portafolio", href: "#portafolio" },
  { etiqueta: "Paquetes", href: "#paquetes" },
  { etiqueta: "Preguntas", href: "#preguntas" },
] as const;
