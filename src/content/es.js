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
    stack: 'stack',
    career: 'trayectoria',
    contact: 'contacto',
  },

  status: 'EN PRODUCCIÓN',
  statusDevelopment: 'EN DESARROLLO',

  stack: {
    title: 'Stack tecnológico',
    intro: 'Lo que uso para llevar agentes y automatizaciones a producción.',
    groups: {
      languages: 'Lenguajes',
      ai: 'Frameworks de IA',
      web: 'Aplicaciones y automatización',
      cloud: 'Nube, datos e infraestructura',
      tools: 'Herramientas de IA',
    },
  },

  ui: {
    skip: 'Saltar al contenido',
    home: 'Iván Alvis, inicio',
    navLabel: 'Principal',
    menu: 'Menú',
    stack: 'Stack',
    langLabel: 'Idioma',
    langShort: 'Idioma:',
    projects: 'Proyectos',
    career: 'Trayectoria',
    contact: 'Contacto',
    switchTo: 'en',
    switchLabel: 'English',
  },

  hero: {
    eyebrow: 'Medellín, Colombia',
    title: 'Ingeniero de IA y líder técnico',
    lede: 'Diseño la arquitectura y dirijo la entrega de sistemas de IA en producción. Defino cómo se evalúan, se operan y mejoran.',
    photoAlt: 'Retrato de Iván Alvis',
    facts: [
      { figure: '~1,2 min', text: 'de primera respuesta en tickets de asesoría con ForUsGuide' },
      { figure: '15+', text: 'personas que capacité en IA y automatización' },
      { figure: '480+', text: 'planes procesados para avisos SAR' },
    ],
    skillsLabel: 'Habilidades',
    skills: ['Agentes de IA', 'RAG', 'Automatización', 'LangGraph', 'Google Cloud'],
    cta: 'Ver proyectos',
  },

  reel: {
    label: 'Proyectos destacados',
    roledescription: 'carrusel',
    pause: 'Pausar el movimiento de la cinta',
    cards: {
      citoo: { org: 'Citoo', name: 'Agenda', metric: '5 áreas', note: 'Reservas y gestión' },
      compass: { org: 'Distrivalto', name: 'Compass', metric: 'RAG', note: 'respuestas con citas y permisos' },
      forusguide: { org: 'ForUsAll', name: 'ForUsGuide', metric: '~1,2 min', note: 'primera respuesta en tickets' },
      forusbots: { org: 'ForUsAll', name: 'ForUsBots', metric: '9 bots', note: 'que automatizan operaciones del portal' },
      holstein: { org: 'Distrivalto', name: 'Calculadora B2B', metric: '187+', note: 'pruebas de referencia en CI' },
      purchasing: { org: 'Distrivalto', name: 'Órdenes de compra', metric: '200+', note: 'pruebas automatizadas en CI' },
      sourcedesk: { org: 'Distrivalto', name: 'SourceDesk', metric: 'Offline', note: 'IndexedDB y Supabase' },
      sar: { org: 'ForUsAll', name: 'Avisos SAR', metric: '480+', note: 'planes procesados' },
    },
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
      citoo: {
        name: 'Citoo',
        org: 'Citoo',
        context: 'Agenda y reservas para negocios de servicios',
        summary: 'Producto de agenda y reservas para negocios de servicios. Contribuí al desarrollo web, con mejoras de interfaz y pruebas.',
        results: [{ figure: '5', text: 'áreas de producto: reservas en línea, agenda, catálogo de servicios, equipo e inventario' }],
        details: [
          'Mejoras de interfaz en el desarrollo web del producto.',
          'Pruebas sobre las funciones en las que contribuí.',
        ],
      },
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
      compass: {
        name: 'Distrivalto Compass',
        org: 'Distrivalto',
        context: 'Asistente interno de conocimiento',
        summary:
          'Dirigí el diseño técnico de un asistente interno de conocimiento para los proyectos de Distrivalto: responde con citas a las fuentes y aplica permisos por proyecto.',
        results: [
          { text: 'Integración interna entregada: el widget de Compass funciona dentro de Valto AI Suite, junto con las guías de uso de cada proyecto.' },
        ],
        details: [
          'Implementé la recuperación con citas y el control de acceso por organización y proyecto.',
          'API con respuestas en streaming, historial de conversación y feedback de los usuarios.',
          'Widget de chat reutilizable, con pruebas sobre su integración en Valto AI Suite.',
          'En Valto AI Suite también integré las guías de proyectos y la búsqueda de ayuda.',
        ],
      },
      forusbots: {
        name: 'ForUsBots',
        org: 'ForUsAll',
        context: 'Automatización de operaciones',
        summary:
          'Diseñé y mantuve una plataforma de nueve bots para automatizar operaciones del portal de ForUsAll. La migré a Google Cloud y publiqué su catálogo como herramientas MCP.',
        results: [
          { figure: '9', text: 'bots que automatizan operaciones del portal' },
          { figure: '~1.000', text: 'participantes actualizados por lotes en un solo día' },
        ],
        details: [
          'Bots con Node.js y Playwright detrás de una cola y una API documentada con OpenAPI.',
          'Cada ejecución deja evidencias y métricas para revisar qué hizo el bot.',
          'Migración a Google Cloud con Cloud Run y catálogo de automatizaciones expuesto por MCP.',
        ],
      },
      b2b: {
        name: 'Portal B2B de inventario',
        org: 'Distrivalto',
        context: 'Ventas',
        summary:
          'Lideré el diagnóstico con ventas y el diseño de su herramienta principal para atender a quienes compran a Distrivalto: catálogo, inventario, selección de productos y cotizaciones para clientes finales.',
        results: [
          { text: 'Coordiné la entrega con el equipo que lo implementó. Hoy es la herramienta principal de ventas.' },
        ],
        details: [
          'Consulta de catálogo y disponibilidad de inventario en un solo lugar.',
          'Cotizaciones emitidas directamente a los clientes a partir de la selección de productos.',
          'Cálculo de CBM y exportación a Excel y PDF.',
        ],
      },
      holstein: {
        name: 'Calculadora B2B de Holstein',
        org: 'Distrivalto',
        context: 'Ventas y precios',
        summary:
          'Lideré la entrega y construí el motor de precios que ayuda a ventas a preparar cotizaciones para un catálogo de unos 5.000 SKU.',
        results: [
          { figure: '187+', text: 'pruebas de referencia en CI que verifican las reglas de precios' },
          { figure: '~5.000', text: 'SKU en el catálogo que cotiza' },
        ],
        details: [
          'Definí las reglas de precio con ventas y las convertí en casos de referencia.',
          'Coordiné la validación de esas reglas con el equipo antes de cada entrega.',
          'Acceso autenticado con Microsoft Entra ID y catálogo desde Plytix.',
        ],
      },
      containers: {
        name: 'Optimizador de contenedores',
        org: 'Distrivalto',
        context: 'Logística',
        summary:
          'Lideré el diseño con logística: convertí sus restricciones de carga en criterios de aceptación e implementé un reempaque que respeta los límites de peso.',
        results: [{ text: 'La herramienta propone planes de carga con una vista 3D.' }],
        details: [
          'Documenté las restricciones de carga como pruebas de aceptación.',
          'Reempaque que verifica los límites de peso del contenedor.',
          'Vista 3D del plan de carga con Three.js.',
        ],
      },
      claims: {
        name: 'Portal de reclamos',
        org: 'Distrivalto',
        context: 'Calidad de producto',
        summary:
          'Diseñé y desarrollé de principio a fin el portal que centraliza el seguimiento de reclamos de calidad entre clientes, Distrivalto y fábricas.',
        results: [
          { text: 'Entregado en producción interna, con la integración de consulta para automatizaciones y las fichas de fábrica en inglés.' },
        ],
        details: [
          'Integración de solo lectura para que las automatizaciones consulten los reclamos.',
          'Fichas de fábrica en inglés para los proveedores.',
        ],
      },
      purchasing: {
        name: 'Solicitudes y órdenes de compra',
        org: 'Distrivalto',
        context: 'Compras',
        summary:
          'Lideré el paso del correo a un flujo de aprobaciones rastreable con compras y las áreas solicitantes, desde la solicitud hasta la orden de compra.',
        results: [
          { figure: '200+', text: 'pruebas automatizadas en CI' },
          { text: 'Cada solicitud se sigue hasta la aprobación final de la orden de compra.' },
        ],
        details: [
          'Diseñé el modelo de dominio y las reglas de aprobación.',
          'Definí la arquitectura en Azure: Terraform, Azure Container Apps y reversión automática.',
          'Delegué pantallas, formularios y pruebas a especialistas de automatización.',
          'Piloto con un equipo antes de ampliar el uso.',
        ],
      },
      sourcedesk: {
        name: 'SourceDesk',
        org: 'Distrivalto',
        context: '139.ª Feria de Cantón',
        summary:
          'Lideré con los compradores el diseño y la entrega de una app offline-first para registrar proveedores en la Feria de Cantón sin depender de la conexión.',
        results: [{ text: 'Capacité a los compradores antes del viaje y los acompañé durante la feria, incluida la recuperación de datos de campo.' }],
        details: [
          'Definí el alcance alrededor de una conectividad poco confiable.',
          'Los registros se guardan en IndexedDB y se sincronizan con Supabase con seguridad por fila.',
          'Lee tarjetas de presentación con OCR y crea los seguimientos en Asana.',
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
      profile: 'Mi código público en GitHub',
    },
  },

  career: {
    title: 'Trayectoria',
    roles: [
      {
        org: 'Distrivalto',
        role: 'Ingeniero de IA y líder de automatización',
        period: 'Desde nov. 2025',
        line: 'Lidero la automatización de compras, ventas, logística y finanzas. Me reúno con los responsables de cada área para mapear sus problemas y procesos, diseño la solución y su infraestructura, y coordino al equipo que la implementa.',
      },
      {
        org: 'ForUsAll',
        role: 'Ingeniero de IA y cloud',
        period: 'Mar. 2025 a oct. 2026',
        line: 'Diseñé y construí sobre Google Cloud un asistente RAG con citas y casos de referencia, una plataforma de nueve bots y envíos regulatorios con verificación previa. Definí cuándo un caso pasa a revisión humana.',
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
      { figure: '15+', text: 'personas que capacité en IA y automatización en Distrivalto' },
      { figure: '9', text: 'especialistas con quienes construí la base de conocimiento de ForUsGuide' },
      { text: 'Definí casos de referencia y umbrales de calidad: una versión que empeora no llega a producción.' },
      { text: 'Convierto restricciones del negocio en pruebas de aceptación, como las de carga en logística y las reglas de precios.' },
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

};
