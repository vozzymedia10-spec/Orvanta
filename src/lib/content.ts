/**
 * Todo el texto de la página en un solo lugar.
 * Edita aquí y la web cambia. Los "PENDIENTE" son huecos a completar.
 */

export const hero = {
  etiqueta: "Investigación · Estrategia · Contenido con IA",
  lema: ["Investigamos", "antes de proponer"],
  apoyo:
    "Estudiamos tu mercado, a tu competencia y a tu cliente ideal. Después construimos la estrategia, el embudo y el contenido con IA que sí tiene razón de ser.",
  cta: "Agenda una llamada",
  ctaSecundario: "Ver el método",
  pie: "Para negocios, ecommerce y empresas",
};

export const metodo = {
  etiqueta: "El método ORVANTA",
  titulo: "Cinco pasos, en este orden",
  entrada:
    "Cada paso alimenta al siguiente. Nadie escribe un anuncio antes de saber qué frena al cliente, y nadie produce contenido antes de tener una estrategia que lo justifique.",
  pasos: [
    {
      numero: "01",
      titulo: "Investigación de mercado y competencia",
      resumen:
        "Entendemos el terreno antes de pisarlo: categoría, demanda, precios, posicionamientos y qué está haciendo (y omitiendo) tu competencia.",
      detalles: [
        "Mapa de competidores directos e indirectos",
        "Lectura de su mensaje, oferta y formatos",
        "Huecos y oportunidades de posicionamiento",
        "Referencias y señales del mercado",
      ],
    },
    {
      numero: "02",
      titulo: "Análisis del cliente ideal",
      resumen:
        "Qué siente, qué busca y qué lo frena. Las tres preguntas que definen el mensaje y que casi nadie se detiene a responder.",
      detalles: [
        "Qué siente: miedos, frustraciones y deseos reales",
        "Qué busca: cómo investiga y con qué palabras",
        "Qué lo frena: objeciones, dudas y riesgo percibido",
        "Momentos de compra y disparadores de decisión",
      ],
    },
    {
      numero: "03",
      titulo: "Estrategia y embudo",
      resumen:
        "Convertimos los hallazgos en un plan: qué decir, a quién, en qué canal y en qué orden para llevar a alguien de desconocido a cliente.",
      detalles: [
        "Propuesta de valor y mensajes clave",
        "Embudo por etapas: descubrir, considerar, decidir",
        "Ejes de contenido y calendario",
        "Qué se mide en cada etapa",
      ],
    },
    {
      numero: "04",
      titulo: "Creación de contenido con IA",
      resumen:
        "Producimos las piezas con flujos de IA y edición humana: imágenes y videos para anuncios, alineados a la estrategia.",
      detalles: [
        "Imágenes y dirección visual de marca",
        "Videos para anuncios con guion basado en la investigación",
        "Adaptaciones por formato y por canal",
        "Variantes de anuncios para probar",
      ],
    },
    {
      numero: "05",
      titulo: "Lanzamiento y optimización de anuncios",
      resumen:
        "Salimos al aire, leemos los datos y ajustamos: creativo, público y oferta. La optimización es parte del método, no un añadido.",
      detalles: [
        "Estructura de campañas y públicos",
        "Pruebas de creativo y de mensaje",
        "Lectura de métricas y decisiones",
        "Iteración sobre lo que funciona",
      ],
    },
  ],
};

export const portafolio = {
  etiqueta: "Portafolio",
  titulo: "Trabajo reciente",
  entrada:
    "Piezas producidas con la investigación por delante: anuncios estáticos, video de producto y contenido vertical para redes.",
  piezas: [
    {
      id: "restaurante",
      tipo: "video",
      archivo: "/portafolio/restaurante-vertical.mp4",
      poster: "/portafolio/restaurante-vertical-poster.jpg",
      formato: "Video vertical · 9:16",
      nota: "Restaurante · contenido para redes",
      alt: "Video vertical de una comensal probando un plato de pasta en un restaurante",
    },
    {
      id: "nexora",
      tipo: "video",
      archivo: "/portafolio/nexora-crm.mp4",
      poster: "/portafolio/nexora-crm-poster.jpg",
      formato: "Video de producto · 16:9",
      nota: "Software CRM · pieza de lanzamiento",
      alt: "Video de un panel de CRM en un monitor, con gráficos que cobran vida",
    },
    {
      id: "clinica",
      tipo: "imagen",
      archivo: "/portafolio/clinica-serena.jpg",
      formato: "Anuncio estático · 1:1",
      nota: "Clínica estética · oferta con precio",
      alt: "Anuncio de una clínica estética con el titular «Tu piel no necesita filtros, necesita atención»",
    },
    {
      id: "audio",
      tipo: "imagen",
      archivo: "/portafolio/sony-xm6.jpg",
      /* PENDIENTE: pieza de concepto, no una campaña encargada por la marca.
         Si algún día lo fue, quita la palabra «concepto» de la nota. */
      formato: "Anuncio estático · 1:1",
      nota: "Audio de consumo · pieza de concepto",
      alt: "Anuncio de unos audífonos de diadema sobre un fondo azul con efectos de luz",
    },
  ],
} as const;

export const paquetes = {
  etiqueta: "Paquetes",
  titulo: "Cómo trabajar con ORVANTA",
  entrada:
    "Tres formas de entrar, según en qué punto esté tu negocio. Los precios quedan como espacios para que los definas tú.",
  lista: [
    {
      clave: "diagnostico",
      nombre: "Diagnóstico",
      promesa: "Entender antes de invertir",
      descripcion:
        "La investigación completa: mercado, competencia y cliente ideal, con conclusiones claras y una ruta recomendada. Sirve aunque después no produzcas con nosotros.",
      incluye: [
        "Investigación de mercado y competencia",
        "Análisis del cliente ideal",
        "Informe con hallazgos y oportunidades",
        "Sesión de presentación y recomendaciones",
      ],
      precio: "PENDIENTE",
      notaPrecio: "PENDIENTE: pago único / entrega estimada",
      destacado: false,
    },
    {
      clave: "motor",
      nombre: "Motor de contenido",
      promesa: "Estrategia y producción continua",
      descripcion:
        "Diagnóstico más estrategia y embudo, y producción mensual de contenido con IA: imágenes y videos para anuncios alineados al plan.",
      incluye: [
        "Todo lo del Diagnóstico",
        "Estrategia, embudo y calendario",
        "Producción mensual de contenido con IA",
        "Imágenes y videos para anuncios",
        "Revisión y ajustes periódicos",
      ],
      precio: "PENDIENTE",
      notaPrecio: "PENDIENTE: mensual / volumen de piezas",
      destacado: true,
    },
    {
      clave: "sistema",
      nombre: "Sistema completo",
      promesa: "De la investigación a la pauta",
      descripcion:
        "El método entero funcionando: investigación, estrategia, producción y gestión de anuncios con optimización continua sobre datos reales.",
      incluye: [
        "Todo lo del Motor de contenido",
        "Lanzamiento y gestión de anuncios",
        "Pruebas de creativo y de público",
        "Optimización y reportes",
        "Acompañamiento estratégico",
      ],
      precio: "PENDIENTE",
      notaPrecio: "PENDIENTE: mensual + inversión en pauta aparte",
      destacado: false,
    },
  ],
  pieDePagina:
    "¿Ninguno encaja? También armamos alcances a medida. Cuéntanos tu caso en la llamada.",
};

export const preguntas = {
  etiqueta: "Preguntas frecuentes",
  titulo: "Lo que suelen preguntarnos",
  lista: [
    {
      pregunta: "¿Por qué empezar por investigación y no por contenido?",
      respuesta:
        "Porque el contenido es una consecuencia, no un punto de partida. Sin saber qué siente, qué busca y qué frena a tu cliente, cualquier pieza es una apuesta. La investigación reduce el margen de error antes de que cueste dinero en producción y pauta.",
    },
    {
      pregunta: "¿Se puede contratar solo la investigación?",
      respuesta:
        "Sí. El paquete Diagnóstico está pensado para eso y el informe es tuyo, lo ejecutes con nosotros o con tu propio equipo.",
    },
    {
      pregunta: "¿Qué significa «contenido con IA»?",
      respuesta:
        "Usamos herramientas de IA para generar imágenes y videos para anuncios, siempre con guion, dirección de arte y edición humana detrás. La IA nos da volumen y velocidad; el criterio lo pone la estrategia.",
    },
    {
      pregunta: "¿El contenido hecho con IA se nota?",
      respuesta:
        "Se nota cuando se usa sin criterio. Trabajamos con referencias de marca, ajustes manuales y edición final para que cada pieza se vea intencional y consistente, no genérica.",
    },
    {
      pregunta: "¿Trabajan con cualquier tipo de negocio?",
      respuesta:
        "Trabajamos con negocios locales, ecommerce y empresas. Lo que necesitamos es que haya una oferta real y disposición a ajustar el mensaje según lo que diga la investigación.",
    },
    {
      pregunta: "¿Cuánto tardan en entregar?",
      respuesta:
        "PENDIENTE: define aquí tus plazos reales por etapa (investigación, estrategia, primera tanda de contenido).",
    },
    {
      pregunta: "¿Qué necesitan de mi parte para empezar?",
      respuesta:
        "Acceso a lo que ya tienes: producto u oferta, histórico de contenido o campañas si existe, y una conversación honesta sobre a quién crees que le vendes. El resto lo levantamos nosotros.",
    },
    {
      pregunta: "¿Gestionan también la inversión en anuncios?",
      respuesta:
        "Gestionamos las campañas. La inversión en plataformas se paga aparte, directamente desde tu cuenta publicitaria, para que siempre tengas control y visibilidad del gasto.",
    },
  ],
};

export const contacto = {
  etiqueta: "Contacto",
  titulo: "Agenda una llamada",
  entrada:
    "Cuéntanos qué vendes y a quién crees que le vendes. En la llamada te decimos qué investigaríamos primero y por qué.",
  formulario: {
    nombre: "Nombre",
    email: "Correo",
    negocio: "Negocio o marca",
    tipo: "Tipo de negocio",
    tipos: ["Negocio local", "Ecommerce", "Empresa", "Otro"],
    mensaje: "¿Qué vendes y qué te gustaría resolver?",
    enviar: "Enviar y agendar",
    enviando: "Enviando…",
    exito:
      "Mensaje recibido. Te respondemos al correo que dejaste para cerrar la fecha de la llamada.",
    error: "No se pudo enviar. Escríbenos por WhatsApp o correo mientras lo revisamos.",
    aviso:
      "PENDIENTE: conectar el formulario a tu correo o CRM. Por ahora queda registrado en el servidor.",
  },
};

export const footer = {
  lema: "Investigamos antes de proponer",
  descripcion:
    "Investigación de mercado, estrategia y contenido con IA para negocios, ecommerce y empresas.",
  columnas: [
    {
      titulo: "Navegación",
      enlaces: [
        { etiqueta: "El método", href: "#metodo" },
        { etiqueta: "Portafolio", href: "#portafolio" },
      ],
    },
    {
      titulo: "Trabajar juntos",
      enlaces: [
        { etiqueta: "Paquetes", href: "#paquetes" },
        { etiqueta: "Preguntas frecuentes", href: "#preguntas" },
        { etiqueta: "Agenda una llamada", href: "#contacto" },
      ],
    },
  ],
  legales: [
    { etiqueta: "PENDIENTE: Aviso de privacidad", href: "#" },
    { etiqueta: "PENDIENTE: Términos", href: "#" },
  ],
};
