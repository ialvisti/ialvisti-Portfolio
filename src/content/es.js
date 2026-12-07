export default {
  meta: {
    title: 'Iván Alvis, ingeniero de IA y líder técnico',
    description:
      'Iván Alvis, ingeniero de IA y líder técnico en Medellín, Colombia. Agentes, RAG y automatizaciones en producción, con evaluación y trazas.',
    jobTitle: 'Ingeniero de IA y líder técnico',
  },

  ids: {
    main: 'contenido',
    projects: 'proyectos',
    cases: 'casos',
    simulation: 'simulacion',
    career: 'trayectoria',
    contact: 'contacto',
  },

  completed: 'COMPLETADO',

  ui: {
    skip: 'Saltar al contenido',
    home: 'Iván Alvis, inicio',
    navLabel: 'Principal',
    menu: 'Menú',
    projects: 'Proyectos',
    career: 'Trayectoria',
    contact: 'Contacto',
    switchTo: 'en',
    switchLabel: 'English',
  },

  hero: {
    role: 'Ingeniero de IA y líder técnico',
    place: 'en Medellín, Colombia',
    lede: 'Llevo agentes y automatizaciones a producción, con evaluación antes de publicar.',
    cta: 'Ver proyectos',
    secondary: 'Escribirme',
  },

  reel: {
    label: 'Proyectos destacados',
    roledescription: 'carrusel',
    prev: 'Proyecto anterior',
    next: 'Proyecto siguiente',
    pause: 'Pausar',
    play: 'Reproducir',
    position: '{n} de {total}',
    open: 'Ver caso',
    hint: 'Arrastra la cinta o usa los botones.',
    cards: {
      citoo: { org: 'Citoo', name: 'Agenda y reservas', note: '5 áreas de producto' },
      forusguide: { org: 'ForUsAll', name: 'ForUsGuide', metric: '~1,2 min', note: 'primera respuesta en tickets' },
      'knowledge-desk': { org: 'Proyecto propio', name: 'Knowledge Desk', note: '337 pruebas aprobadas' },
      purchasing: { org: 'Distrivalto', name: 'Órdenes de compra', metric: '200+', note: 'pruebas automatizadas en CI' },
      sourcedesk: { org: 'Distrivalto', name: 'SourceDesk', metric: 'Offline', note: 'IndexedDB y Supabase' },
      sar: { org: 'ForUsAll', name: 'Avisos SAR', metric: '480+', note: 'planes procesados' },
    },
  },

  simulation: {
    title: 'Cómo decide un agente',
    intro:
      'Recuperar, verificar y luego responder o escalar: el patrón que apliqué en ForUsGuide, aquí como simulación que puedes recorrer paso a paso.',
  },

  trace: {
    title: 'Traza de un agente',
    tag: 'Simulación',
    questionsLegend: 'Pregunta de ejemplo',
    questionPrefix: 'Pregunta:',
    stepsLegend: 'Paso de la traza',
    steps: { retrieve: 'Recuperar', verify: 'Verificar', answer: 'Responder', handoff: 'Escalar' },
    stepOf: 'Paso {n} de 3',
    pass: 'Cumple:',
    fail: 'No cumple:',
    decision: 'Decisión:',
    score: 'Afinidad',
    sources: 'Fuentes',
    caption:
      'Simulación de cómo un agente recupera fuentes, las verifica y decide si responder o escalar. Preguntas, documentos y valores son ficticios.',
    scenarios: {
      a: {
        label: 'Con fuente',
        question: '¿Hasta cuándo puedo pedir el reembolso de un viaje y dónde lo hago?',
        retrieve: {
          lead: '3 fragmentos de 3 documentos',
          hits: [
            { src: 'politica-viajes.md §4', text: 'El reembolso se pide dentro de los 15 días siguientes al regreso.', score: 0.82 },
            { src: 'portal-gastos.md §2', text: 'Las solicitudes se crean en Gastos, Nueva solicitud.', score: 0.74 },
            { src: 'faq-viaticos.md #7', text: 'Los anticipos no cambian el plazo de reembolso.', score: 0.61 },
          ],
        },
        verify: {
          lead: '3 de 3 comprobaciones superadas',
          checks: [
            { ok: true, text: 'Cada afirmación tiene una fuente' },
            { ok: true, text: 'Cubre las 2 partes de la pregunta' },
            { ok: true, text: 'Confianza 0,86 sobre un umbral de 0,70' },
          ],
          decision: 'responder',
        },
        outcome: {
          type: 'answer',
          lead: 'Respuesta con 2 citas',
          text: 'Tienes 15 días desde tu regreso. Crea la solicitud en Gastos, Nueva solicitud.',
          cites: ['politica-viajes.md §4', 'portal-gastos.md §2'],
        },
      },
      b: {
        label: 'Sin cobertura',
        question: '¿Me reembolsan un vuelo que cambié por una emergencia médica?',
        retrieve: {
          lead: '2 fragmentos con afinidad baja',
          hits: [
            { src: 'politica-viajes.md §6', text: 'Los cambios de vuelo requieren aprobación previa.', score: 0.58 },
            { src: 'faq-viaticos.md #3', text: 'Las excepciones las aprueba Compensación.', score: 0.52 },
          ],
        },
        verify: {
          lead: '1 de 3 comprobaciones superadas',
          checks: [
            { ok: true, text: 'Las fuentes citadas existen y están vigentes' },
            { ok: false, text: 'Ninguna fuente cubre emergencias médicas' },
            { ok: false, text: 'Confianza 0,41 bajo un umbral de 0,70' },
          ],
          decision: 'escalar',
        },
        outcome: {
          type: 'handoff',
          lead: 'Caso derivado a un especialista',
          rows: [
            ['Cola', 'Compensación'],
            ['Motivo', 'Excepción sin política publicada'],
            ['Confianza', '0,41, umbral 0,70'],
            ['Adjunta', 'La pregunta y las 2 fuentes revisadas'],
          ],
          note: 'Al usuario: “Un especialista revisará tu caso. Ya tiene tu pregunta y las fuentes consultadas.”',
        },
      },
    },
  },

  citoo: {
    title: 'Citoo',
    subtitle: 'Agenda y reservas para negocios de servicios.',
    role: 'Contribuí al desarrollo web, con mejoras de interfaz y pruebas.',
    featuresLabel: 'Cinco áreas del producto',
    features: ['Reservas en línea', 'Agenda', 'Catálogo de servicios', 'Equipo', 'Inventario'],
    cta: 'Conocer Citoo',
    alt: 'Agenda del día en Citoo con citas de ejemplo: hora, cliente y servicio, profesional asignado y estado de cada reserva.',
    caption: 'Vista ilustrativa de la agenda, tomada de citoo.net.',
  },

  projects: {
    title: 'Proyectos',
    intro: 'Agentes, automatizaciones y aplicaciones que diseñé, construí o lideré.',
    filterLegend: 'Filtrar por tipo',
    filterAll: 'Todos',
    filters: { agents: 'Agentes de IA', automation: 'Automatización', product: 'Producto' },
    status: 'Mostrando {n} de {total} proyectos',
    details: 'Cómo lo hice',
    stack: 'Tecnologías',
    items: {
      forusguide: {
        name: 'ForUsGuide',
        org: 'ForUsAll',
        context: 'Asesoría de planes 401(k)',
        summary:
          'Asistente RAG en LangGraph que responde con fuentes y deriva a un especialista cuando no tiene respaldo.',
        results: [{ figure: '~1,2 min', text: 'de primera respuesta en tickets de asesoría' }],
        details: [
          'Grafo con nodos de recuperación, validación y derivación, y pausas para revisión humana cuando la confianza es baja.',
          'Casos de referencia con respuestas y citas esperadas: una versión que empeora no pasa la integración continua.',
          'Cada derivación lleva motivo, umbral y confianza, para que el especialista sepa por qué recibe el caso.',
          'Trazas de cada decisión (versión de prompt, herramientas, latencia y costo) en Cloud Logging y BigQuery.',
        ],
      },
      'knowledge-desk': {
        name: 'Knowledge Desk',
        org: 'Proyecto propio',
        context: 'Repositorio público',
        summary:
          'Asistente de documentación en español que responde con citas y muestra la cobertura del corpus en cada consulta.',
        results: [
          { figure: '337', text: 'pruebas automáticas aprobadas (194 de API y 143 de interfaz), según la verificación local del 3 de noviembre de 2026' },
        ],
        details: [
          'Alterna entre consultar y revisar los documentos fuente.',
          'Cada respuesta indica su cobertura y enlaza las citas que la respaldan.',
          'Mi contribución propia: la descarga de documentos y fuentes desde la interfaz.',
        ],
        links: { repo: 'Ver repositorio', report: 'Ver informe de pruebas', commit: 'Ver mi commit' },
        alt: 'Consulta de demostración respondida en Knowledge Desk: cobertura alta, puntos clave y la fuente documental usada.',
        caption: 'Consulta de demostración: 6 fragmentos recuperados de 1 documento.',
      },
      purchasing: {
        name: 'Solicitudes y órdenes de compra',
        org: 'Distrivalto',
        context: 'Compras',
        summary:
          'Plataforma que reemplazó el correo por aprobaciones rastreables, desde la solicitud hasta la orden de compra.',
        results: [
          { figure: '200+', text: 'pruebas automatizadas en CI' },
          { text: 'Cada solicitud se sigue hasta la aprobación final de la orden de compra.' },
        ],
        details: [
          'Diseñé el modelo de dominio y el flujo de aprobaciones con compras y las áreas solicitantes.',
          'Piloto con un equipo antes de ampliar el uso.',
          'Asumí la infraestructura en Azure y la integración continua; delegué pantallas, formularios y pruebas a especialistas de automatización.',
          'Despliegue con Terraform en Azure Container Apps y reversión automática.',
        ],
      },
      sourcedesk: {
        name: 'SourceDesk',
        org: 'Distrivalto',
        context: '139.ª Feria de Cantón',
        summary:
          'App offline-first para que los compradores registren proveedores en la Feria de Cantón sin depender de la conexión.',
        results: [{ text: 'Capacité a los compradores antes del viaje y los acompañé durante la feria.' }],
        details: [
          'Definí el alcance alrededor de una conectividad poco confiable.',
          'Guarda los registros en IndexedDB y los sincroniza con Supabase con seguridad por fila.',
          'Lee tarjetas de presentación con OCR y crea los seguimientos en Asana.',
          'Durante la feria apoyé la recuperación de datos de campo.',
        ],
      },
      sar: {
        name: 'Envío de avisos SAR',
        org: 'ForUsAll',
        context: 'Cumplimiento regulatorio',
        summary:
          'Pipeline que entrega los avisos anuales SAR (Summary Annual Report) a participantes de planes 401(k), con Jira como fuente única de verdad.',
        results: [{ figure: '480+', text: 'planes procesados' }],
        details: [
          'Verifica cada documento antes del envío y se detiene si algo no coincide.',
          'Claves de idempotencia para que cada aviso salga una sola vez, aunque el proceso se reintente.',
          'Corre como Cloud Run Job programado, en Python con asyncio.',
        ],
      },
    },
    more: {
      label: 'También en GitHub',
      name: 'SC Productivity Tracker',
      text: 'extensión de Chrome que registra métricas operativas para mejorar la trazabilidad. Cuenta 4 tipos de interacción (respuesta, resolución, reapertura y rechazo), cada uno con su control.',
      profile: 'Todo mi código público',
    },
  },

  career: {
    title: 'Trayectoria',
    roles: [
      {
        org: 'Distrivalto',
        role: 'Ingeniero de IA y líder de automatización',
        period: 'Desde nov. 2025',
        line: 'Lidero la automatización de compras, ventas, logística y finanzas: arquitectura, entrega, mentoría y revisiones, con Azure, Microsoft Graph y Power Automate.',
      },
      {
        org: 'ForUsAll',
        role: 'Ingeniero de IA y cloud',
        period: 'Mar. 2025 a oct. 2026',
        line: 'Construí sistemas de IA y automatización en producción sobre Google Cloud para asesoría, relación con clientes y operaciones de planes 401(k).',
      },
      {
        org: 'Concentrix, cuenta Supercell',
        role: 'Analista de datos',
        period: 'May. 2024 a mar. 2025',
        line: 'Investigué incidencias de jugadores con SQL y Python para encontrar patrones y resumir causas raíz para Producto e Ingeniería.',
      },
      {
        org: 'Evolution Society Project',
        role: 'Desarrollador web',
        period: 'Feb. a sep. 2024',
        line: 'Desarrollé con un equipo pequeño un sitio web completo para un cliente internacional.',
      },
    ],
    facts: [
      { label: 'Formación', text: 'Ingeniería de Software, Tecnológico de Antioquia' },
      { label: 'Idiomas', text: 'Español nativo, inglés C1' },
    ],
    leadTitle: 'Liderazgo técnico',
    lead: [
      { figure: '15+', text: 'personas capacitadas en IA y automatización en Distrivalto' },
      { figure: '9', text: 'especialistas con quienes construí la base de conocimiento de ForUsGuide' },
      { text: 'Reviso pull requests explicando las decisiones de diseño, para que el equipo las tome por su cuenta la próxima vez.' },
    ],
  },

  contact: {
    title: 'Escríbeme',
    text: 'Para conversar sobre agentes, automatización o liderazgo técnico.',
    copy: 'Copiar correo',
    copied: 'Correo copiado.',
    copyFailed: 'No se pudo copiar. Selecciona el correo y cópialo.',
    github: 'GitHub',
    place: 'Medellín, Colombia',
  },

  footer: {
    source: 'Código de este sitio',
  },
};
