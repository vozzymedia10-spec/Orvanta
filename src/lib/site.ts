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
    email: "holaorvanta@gmail.com",
    // Como se lee en pantalla.
    whatsapp: "+502 4069 1090",
    // El mismo número para el enlace wa.me: solo dígitos, con código de país.
    whatsappNumero: "50240691090",
    // === ESPACIOS POR COMPLETAR ===
    ciudad: "PENDIENTE: ciudad, país",
    horario: "PENDIENTE: días y horario de atención",
    // Pega aquí tu enlace de Calendly / Cal.com / Google Calendar
    agenda: "",
  },
  redes: [
    {
      nombre: "Instagram",
      usuario: "@orvantaagency",
      url: "https://www.instagram.com/orvantaagency/",
    },
    { nombre: "TikTok", usuario: "PENDIENTE: @orvanta", url: "" },
    { nombre: "LinkedIn", usuario: "PENDIENTE: /company/orvanta", url: "" },
    { nombre: "YouTube", usuario: "PENDIENTE: @orvanta", url: "" },
  ],
} as const;

/**
 * Un dato está puesto cuando existe y no es uno de los espacios por completar.
 * Lo usan el contacto y el pie para decidir si enlazan o solo lo muestran.
 */
export const puesto = (valor: string) =>
  valor.length > 0 && !valor.startsWith(PENDIENTE);

/** El enlace de WhatsApp, o cadena vacía si todavía no hay número. */
export const enlaceWhatsapp = puesto(site.contacto.whatsappNumero)
  ? `https://wa.me/${site.contacto.whatsappNumero}`
  : "";

/** El enlace de correo, o cadena vacía si todavía no hay correo. */
export const enlaceCorreo = puesto(site.contacto.email)
  ? `mailto:${site.contacto.email}`
  : "";

/** Instagram, con su usuario y su URL. */
export const instagram = site.redes.find((r) => r.nombre === "Instagram")!;

export const navegacion = [
  { etiqueta: "Método", href: "#metodo" },
  { etiqueta: "Portafolio", href: "#portafolio" },
  { etiqueta: "Paquetes", href: "#paquetes" },
  { etiqueta: "Preguntas", href: "#preguntas" },
] as const;
