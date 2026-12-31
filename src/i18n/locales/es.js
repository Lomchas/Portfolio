/**
 * Diccionario español (idioma por defecto).
 */
export default {
  nav: {
    home: "Inicio",
    about: "Sobre mí",
    cv: "CV",
    portfolio: "Portafolio",
    ai: "Servicios",
    contact: "Contacto",
  },
  home: {
    hi: "👋 ¡Hola, soy",
    viewWork: "Ver mi trabajo 🚀",
    getInTouch: "Contáctame",
    skillsArea: "Skills de {area}",
    abilities: {
      eyebrow: "— Habilidades fullstack",
      title: "No solo conozco herramientas: las domino en contexto real",
      lead: "Las tecnologías de arriba son mi caja de herramientas, pero esto es lo que realmente hago con ellas: habilidades probadas resolviendo problemas en un entorno industrial exigente.",
      items: {
        problems: { t: "Resolución de problemas", x: "Diagnostico procesos reales, identifico el cuello de botella y construyo la solución técnica que lo elimina, con mentalidad analítica y práctica." },
        industrial: { t: "Experiencia industrial", x: "Desarrollo en manufactura automotriz (Renault Sofasa): procesos con estándares estrictos de calidad, trazabilidad y tiempo real de producción." },
        apis: { t: "Integración de sistemas", x: "Conecto apps, APIs, bases de datos y herramientas existentes (Excel, Gmail, ERP) para que fluya la información sin trabajo manual entre sistemas." },
        ai: { t: "IA aplicada", x: "LLMs en producción: ingeniería de prompts, automatizaciones inteligentes y asistentes que ahorran horas de trabajo cada semana, no demos vacíos." },
        architecture: { t: "Diseño de soluciones", x: "Pienso de frontend a backend: arquitecturas simples y mantenibles que crecen con el negocio en lugar de complicarlo." },
        delivery: { t: "Entrega end-to-end", x: "Del análisis al deploy y la capacitación: no solo escribo código, entrego soluciones funcionando en manos de quienes las van a usar." },
      },
    },
  },
  levels: {
    expert: "Experto",
    advanced: "Avanzado",
    proficient: "Competente",
    intermediate: "Intermedio",
    familiar: "Básico",
  },
  about: {
    eyebrow: "— Sobre mí",
    whoAmI: "¿Quién soy? 🙋‍♂️",
    description:
      "Desarrollador fullstack con experiencia real en manufactura automotriz (Renault Sofasa): automatizo procesos industriales y administrativos con IA e integraciones que hoy ahorran horas de trabajo cada semana. Frontend, backend e IA en producción. Si tu empresa necesita optimizar procesos, yo sé cómo construirlo.",
    hireMe: "¡Contrátame! 🚀",
    checkCv: "Mira mi CV 📄",
    skillsCount: "{n} skills",
    areas: {
      frontend: "Frontend",
      backend: "Backend",
      plus: "Plus",
    },
  },
  projects: {
    connectedGuideTitle: "Casos conectados",
    connectedGuideVersion: "Guía V6 · disponible con la publicación de la suite",
    connectedGuideDescription: "Tres recorridos con datos ficticios: recepción y reposición, revisión de cobros, y planificación de despacho.",
    connectedGuideAction: "Abrir guía V6",
    all: "Todos",
    filterLabel: "Filtrar por área",
    search: "Buscar por tecnología o nombre",
    searchHint: "Ej. Vue, REST, Campo",
    clear: "Restablecer filtros",
    results: "{count} proyectos encontrados",
    empty: "No hay proyectos con estos filtros.",
    screenshot: "captura de la aplicación",
    workflow: "Flujo de prueba",
    evidence: "Resultado verificable",
    limits: "Límites del piloto",
    caseGuide: "Guía del caso",
    detailsLink: "Ficha individual",
    catalogNote: "Ocho herramientas demostrables con datos de ejemplo ficticios y archivos propios. No son despliegues empresariales ni requieren cuentas de pago.",
    norteEvidence: "El plan muestra unidades cubiertas, faltantes y margen recuperable estimado; permite confirmar y exportar movimientos.",
    norteLimit: "Modelo de demanda de un día y costos por unidad; inventario local, no ERP.",
    orbitaEvidence: "El cronograma recalcula fechas, ruta crítica, margen y conflictos; se puede exportar a CSV y JSON.",
    orbitaLimit: "Calendario sin festivos; la resolución de conflictos queda a cargo del responsable.",
    reconixEvidence: "El informe identifica cruces automáticos, ambigüedades y pendientes; las decisiones manuales quedan justificadas.",
    reconixLimit: "No contabiliza operaciones ni escribe en Siigo; requiere revisión humana de coincidencias ambiguas.",
    rutaEvidence: "La hoja de despacho registra orden, distancia y horarios estimados. La matriz puede ser direccional.",
    rutaLimit: "Sin matriz se usa distancia en línea recta; no es navegación GPS ni calcula tráfico.",
    campoEvidence: "Guarda evidencia local y exporta pendientes identificados para Guardia; permite verificar una acción correctiva.",
    campoLimit: "PWA con datos por navegador/dispositivo; no envía fotos ni datos personales en el CSV de Guardia.",
    conteoEvidence: "Cierra una sesión de inventario y exporta diferencias y recuentos; admite códigos por teclado.",
    conteoLimit: "PWA local; la cámara depende de permisos y disponibilidad de BarcodeDetector.",
    guardiaEvidence: "El reporte separa vencidos por equipo, consolida identificadores y exporta una cola con responsables.",
    guardiaLimit: "Sin sincronización automática ni envío de mensajes; requiere revisión de datos y responsable humano.",
    abastoEvidence: "Genera propuestas por proveedor, muestra cobertura y bloquea una descarga que exceda el presupuesto.",
    abastoLimit: "Pronóstico ponderado simple; supone llegada del tránsito y excluye fletes e impuestos adicionales.",
    gallery: "Proyectos seleccionados",
    automation: "Automatización",
    launch: "Abrir aplicación",
    quickTest: "Prueba con el ejemplo",
    guide: "Guía de los ocho casos",
    norte: "Una cafetería tiene excedentes en una sede y faltantes en otras dos. Norte calcula qué trasladar según el margen, el costo y el espacio disponible.",
    norteTry: "Baja la capacidad de 65 a 40 unidades. Compara el margen y los faltantes que quedan antes de confirmar el traslado.",
    orbita: "La apertura de una tienda depende de dos instalaciones asignadas a la misma persona. Órbita muestra el cruce y qué tareas pueden retrasar la entrega.",
    orbitaTry: "Reasigna la instalación de red a otra persona disponible. Las dos tareas en conflicto dejan de coincidir en su agenda.",
    reconix: "Un pago de $450.000 aparece dos veces en el libro. Reconix compara los dos CSV y pide una justificación antes de aceptar un cruce ambiguo.",
    reconixTry: "Revisa B02, selecciona L02 y registra el comprobante. L03 queda pendiente en el libro.",
    ruta: "Un conductor debe visitar varios clientes antes de volver a la bodega. Ruta organiza las paradas y estima horarios con distancias viales propias o en línea recta.",
    rutaTry: "Desmarca el regreso a la base, vuelve a planificar y compara la distancia y hora de fin.",
    campo: "Tres bolsas llegan con el sello roto. Desde el muelle, el inspector puede guardar fotos sin red, asignar la corrección y verificar la reposición.",
    campoTry: "Marca un hallazgo en Sellado, asigna la acción y descarga los pendientes para Guardia.",
    conteo: "Un auditor cuenta mercancía sin ver el saldo del sistema. Conteo revela las diferencias al final y guarda el corte por sede incluso sin conexión.",
    conteoTry: "Registra 15, 12 y 24 unidades en el orden del ejemplo. Al revisar, la primera referencia presenta un faltante de una unidad.",
    guardia: "Al cambiar de turno, la mesa de servicio necesita saber qué casos están vencidos y quién los atenderá. Guardia elimina duplicados y separa los pendientes por equipo.",
    guardiaTry: "Filtra los vencidos, asigna un responsable y descarga esa cola. También puedes cargar el archivo de Campo.",
    abasto: "Una compra de reposición supera el presupuesto. Abasto usa siete días de ventas y el stock en camino para sugerir paquetes por proveedor.",
    abastoTry: "El ejemplo supera el tope en $147.000 COP. Prioriza por cobertura y revisa qué productos quedan bajo el objetivo.",
    title: "Portafolio",
    frontend: "Frontend",
    backend: "Backend",
    mobile: "Móvil",
    openRepo: "¡Abrir repositorio! 💻",
    tryApp: "¡Prueba la app! 📲",
    openDeploy: "¡Abrir demo! 🚀",
title: "Esto es automatizar: mira al robot trabajar",
    lead: "A la izquierda, el caos del trabajo manual. A la derecha, tu operación ordenada. El brazo toma cada proceso y lo deja en su lugar, sin cansarse y sin errores. Así trabaja la automatización por ti.",
    manual: "Manual (hoy)",
    auto: "Automatizado",
    counter: "{done} de {total} procesos en su lugar",
    restart: "Reiniciar demo",
    caption: "Un solo pago, y el flujo trabaja por ti 24/7.",
    items: {
      c1: "Reportes",
      c2: "Facturas",
      c3: "Correos",
      c4: "Solicitudes",
      c5: "Órdenes",
      c6: "Contratos"
    },
  },
  ai: {
    eyebrow: "— Automatización & IA para empresas",
    title: "Tu empresa, en piloto automático",
    subtitle: "Ayudo a micro y medianas empresas a automatizar flujos de trabajo e integrar herramientas de IA: menos tareas repetitivas, menos errores y más tiempo para lo que realmente hace crecer tu negocio.",
    badges: {
      workflows: "⚙️ Automatización de flujos",
      ai: "🤖 Integración de IA",
      apis: "🔌 Conexión de herramientas",
      data: "📊 Reportes automáticos"
    },
    pillarsTitle: "Todo proceso de tu empresa puede ser mejor",
    pillars: {
      automate: {
        t: "Automatizar",
        x: "Convierte tareas manuales y repetitivas en flujos automáticos que trabajan por ti 24/7, sin errores."
      },
      speed: {
        t: "Agilizar",
        x: "Reduce horas de trabajo a minutos: cotizaciones, reportes, correos y documentos generados al instante."
      },
      optimize: {
        t: "Optimizar",
        x: "Detecta cuellos de botella y elimina pasos innecesarios con datos reales de tus propios procesos."
      },
      maximize: {
        t: "Maximizar",
        x: "Aumenta la producción y la capacidad de tu equipo sin contratar más personal: haz más con lo que ya tienes."
      }
    },
    servicesTitle: "Qué puedo automatizar por ti",
    services: {
      s1: {
        t: "Flujos de trabajo",
        x: "Aprobaciones, solicitudes internas, órdenes y tareas recurrentes convertidas en procesos automáticos de punta a punta."
      },
      s2: {
        t: "Atención con IA",
        x: "Chatbots y asistentes que responden a tus clientes, agendan citas y derivan casos complejos a tu equipo."
      },
      s3: {
        t: "Reportes automáticos",
        x: "Reportes y dashboards que se generan solos desde tus hojas de cálculo o sistemas, listos cada mañana."
      },
      s4: {
        t: "Integración de herramientas",
        x: "Conecto WhatsApp, Gmail, Excel, tu ERP o CRM con APIs y webhooks para que tus sistemas hablen entre sí."
      },
      s5: {
        t: "Documentos y contenido",
        x: "Generación asistida por IA de cotizaciones, propuestas, correos y material comercial con tu identidad de marca."
      },
      s6: {
        t: "Extracción de datos",
        x: "Lectura automática de facturas, órdenes de compra y formularios: los datos llegan a tu sistema sin digitación manual."
      }
    },
    casesTitle: "Casos de éxito",
    casesNote: "Casos de muestra — próximamente con métricas reales de clientes.",
    cases: {
      c1: {
        tag: "🏭 Manufactura",
        title: "Automatización documental",
        text: "Digitalización y manejo documental de solicitudes internas combinando IA con scripts e integraciones.",
        result: "⏱️ -12 h/semana de trabajo manual"
      },
      c2: {
        tag: "🛠️ Operaciones",
        title: "Reportes de producción",
        text: "Planeación y monitoreo asistido por IA para identificar cuellos de botella en planta.",
        result: "📈 +18% de rendimiento en línea"
      },
      c3: {
        tag: "💼 Administrativo",
        title: "Solicitudes con IA",
        text: "Flujo automático de solicitudes y correos internos con clasificación y respuesta asistida por IA.",
        result: "✉️ Respuesta 5× más rápida"
      }
    },
    processTitle: "¿Cómo trabajamos?",
    process: {
      step1: {
        t: "1. Diagnóstico",
        x: "Conversamos sobre tus procesos y detectamos juntos dónde está el mayor desperdicio de tiempo."
      },
      step2: {
        t: "2. Propuesta",
        x: "Recibes una propuesta clara: qué se automatiza, con qué herramientas, cuánto cuesta y cuánto ahorras."
      },
      step3: {
        t: "3. Implementación",
        x: "Desarrollo e integro la solución en tus herramientas actuales, con capacitación para tu equipo."
      },
      step4: {
        t: "4. Soporte",
        x: "Acompañamiento y ajustes después de la entrega: la solución evoluciona con tu negocio."
      }
    },
    plansTitle: "Planes para cada tamaño de empresa",
    plansNote: "Precios de referencia — la cotización final depende del alcance.",
    plans: {
      p1: {
        name: "Starter",
        price: "Desde $300 USD",
        desc: "Para dar el primer paso.",
        f1: "✓ 1 flujo automatizado",
        f2: "✓ Integración de 2 herramientas",
        f3: "✓ Capacitación básica",
        f4: "✓ 2 semanas de soporte",
        cta: "Cotizar"
      },
      p2: {
        name: "Growth",
        price: "Desde $800 USD",
        desc: "El favorito de las pymes.",
        f1: "✓ Hasta 3 flujos automatizados",
        f2: "✓ Asistente o chatbot con IA",
        f3: "✓ Reportes automáticos",
        f4: "✓ 1 mes de soporte",
        cta: "Cotizar",
        featured: "⭐ Más popular"
      },
      p3: {
        name: "A medida",
        price: "Cotización",
        desc: "Para necesidades específicas.",
        f1: "✓ Alcance ilimitado",
        f2: "✓ Integraciones complejas (ERP/CRM)",
        f3: "✓ Agentes IA personalizados",
        f4: "✓ Soporte y evolución continua",
        cta: "Hablar"
      }
    },
    ctaTitle: "Pide tu cotización gratis",
    ctaText: "Cuéntame qué proceso te está quitando más tiempo y te envío una propuesta con ahorros estimados en menos de 24 horas.",
    ctaButton: "✉️ Enviar mi cotización",
    ctaMailSubject: "Cotización de automatización / IA",
    ctaMailBody: "Hola Daniel, quiero cotizar un proyecto de automatización. Mi empresa es: [nombre]. El proceso que quiero automatizar es: [describir].",
    expBadge: "✅ Experiencia comprobable · Renault Sofasa Colombia",
  examples: {
    title: "¿Sabías que esto puede ser automático?",
    lead: "Estos son procesos que casi toda empresa sigue haciendo a mano hoy. Haz clic en el tuyo y mira cómo sería una vez automatizado.",
    beforeLabel: "Hoy (manual)",
    afterLabel: "Automatizado",
    saveLabel: "Ahorro estimado",
    quoteBtn: "🚀 Automatizar este proceso",
    mailSubject: "Cotización: {name}",
    mailBody: "Hola Daniel, vi en tu portafolio el ejemplo de \"{name}\" y ese proceso es exactamente el que hace mi empresa. Quiero recibir una propuesta para automatizarlo.",
    items: {
      reports: {
        t: "Reportes y consolidados",
        manual: "Cada semana alguien copia, pega y cruza datos de varias hojas para armar el reporte gerencial. Horas de trabajo, errores típicos y entregas que llegan tarde.",
        auto: "El reporte se arma solo desde tus fuentes y llega cada mañana al correo del equipo: listo, sin errores y sin depender de que alguien lo construya.",
        save: "6-10 h/semana"
      },
      invoices: {
        t: "Facturas y órdenes de compra",
        manual: "Los datos de facturas y órdenes se digitan a mano al sistema. Es lento y los errores de digitación se pagan caro después.",
        auto: "Lectura automática de facturas y órdenes con IA: los datos llegan validados y directamente al sistema, sin digitar.",
        save: "-90% errores de digitación"
      },
      emails: {
        t: "Correos y solicitudes internas",
        manual: "Las solicitudes llegan por correo, se pierden, se olvidan o esperan días en la bandeja equivocada. Nadie sabe quién responde.",
        auto: "Flujo automático: la solicitud se clasifica con IA, llega a la persona correcta y recibe respuesta inmediata, con trazabilidad completa.",
        save: "Respuesta en minutos, no días"
      },
      support: {
        t: "Atención al cliente",
        manual: "WhatsApp y redes desbordados: los clientes esperan horas, se pierden ventas y tu equipo no puede con todo.",
        auto: "Asistente con IA que responde 24/7, agenda citas y escala solo los casos complejos a tu equipo.",
        save: "Atención 24/7 sin contratar más"
      }
    }
  },
  simulator: {
    title: "Calculadora: ¿cuánto te cuesta el trabajo manual?",
    lead: "Mueve los controles con los datos de TU empresa y mira en tiempo real cuánto dinero y horas está consumiendo ese proceso manual.",
    currencyLabel: "Divisa",
    currencies: {
      cop: "COP · pesos",
      usd: "USD · dólares"
    },
    step1: "1. ¿Qué proceso quieres automatizar?",
    step2: "2. ¿Cuántas horas a la semana dedica tu equipo a ese proceso?",
    step3: "3. ¿Cuánto cuesta una hora de ese equipo?",
    peopleLabel: "4. ¿Cuántas personas intervienen en el proceso?",
    costHint: "Pista: salario mensual ÷ 160 ≈ costo por hora.",
    processes: {
      reports: "Reportes",
      invoices: "Facturación",
      emails: "Correos y solicitudes",
      support: "Atención al cliente",
      other: "Otro proceso"
    },
    resultsTitle: "Lo que hoy cuesta ese proceso",
    hoursMonth: "Horas/mes",
    costMonth: "Costo mensual",
    costYear: "Costo anual",
    autoTitle: "Automatizado, sería:",
    autoOnce: "Pago único estimado",
    savingsYear: "Ahorro en el primer año",
    paybackLabel: "Retorno",
    payback: "Se paga solo en ~{n} meses",
    paybackFast: "Se paga solo en menos de 1 mes",
    disclaimer: "Estimaciones orientativas con factores promedio; la propuesta final se ajusta al detalle de tu proceso.",
    cta: "✉️ Recibir mi propuesta con estos números",
    mailSubject: "Propuesta: automatizar mi proceso",
    mailBody: "Hola Daniel, usé la calculadora de tu portafolio. Mi equipo dedica {hours} horas/semana al proceso \"{process}\" con {people} personas, a un costo de {cost}/hora. Según tu calculadora estamos gastando {month}/mes ({year}/año). Quiero recibir la propuesta para automatizarlo."
  },
  demo: {
    title: "Esto es automatizar: mira al robot trabajar",
    lead: "A la izquierda, el caos del trabajo manual. A la derecha, tu operación ordenada. El brazo toma cada proceso con precisión y lo deja en su lugar, sin cansarse y sin errores. Así trabaja la automatización por ti.",
    manual: "Manual (hoy)",
    auto: "Automatizado",
    counter: "{done} de {total} procesos en su lugar",
    restart: "Reiniciar demo",
    caption: "Un solo pago, y el flujo trabaja por ti 24/7.",
    items: {
      c1: "Reportes",
      c2: "Facturas",
      c3: "Correos",
      c4: "Solicitudes",
      c5: "Órdenes",
      c6: "Contratos"
    }
  },
  },
  contact: {
    sendSuccess: "Mensaje enviado.",
    sendFailure: "No se pudo confirmar el envío. Inténtalo más tarde.",
    eyebrow: "— Contacto",
    title: "Construyamos algo juntos",
    lead: "¿Tienes un proyecto, una idea o una automatización en mente? Cuéntame y te respondo rápido.",
    availability: "Disponible para nuevos proyectos",
    email: "Correo",
    whatsapp: "WhatsApp",
    linkedin: "LinkedIn",
    location: "Ubicación",
    copyEmail: "Copiar correo",
    copied: "¡Copiado!",
    nameLabel: "Tu nombre",
    emailLabel: "Tu correo",
    messageLabel: "Cuéntame sobre tu proyecto…",
    nameError: "Dime tu nombre, por favor",
    emailError: "Ingresa un correo válido",
    send: "Enviar mensaje 🚀",
    sendMessage: "Enviar mensaje 🚀",
    sending: "Enviando…",
    sendingButton: "Enviando…",
    sendingText: "Enviando tu mensaje…",
    validation: "Por favor revisa los campos marcados",
    validationError: "Por favor revisa los campos marcados",
    messagePlaceholder: "Cuéntame sobre tu proyecto…",
  },
  cv: {
    title: "Mi Currículum Vitae",
    fullscreen: "⛶ Pantalla completa",
    exitFullscreen: "⤡ Salir de pantalla completa",
    downloadPdf: "Descargar PDF ⬇",
    download: "Descargar",
    downloadBottom: "Descargar PDF ⬇",
    openPdf: "Abrir PDF ↗",
    downloadHere: "¡Descárgalo aquí! ⬇",
  },
  footer: {
    position: "Cargo",
    location: "Ubicación",
    email: "Correo",
  },
  loading: {
    title: "Cargando...",
    text: "Por favor espera unos segundos, estoy usando un hosting gratis así que debo esperar 50 seg para la primera petición. ¡Gracias de antemano!",
  },
};