// Datos que no dependen del idioma. Los textos de cada página viven en es.js y en.js.

const DEFAULT_URL = 'https://ivan-alvis-portfolio.onrender.com';

export const site = {
  url: (process.env.SITE_URL || DEFAULT_URL).replace(/\/+$/, ''),
  name: 'Iván Alvis',
  fullName: 'Iván Alvis Tijaro',
  email: 'ivan.alvist@gmail.com',
  github: 'https://github.com/ialvisti',
  githubLabel: 'github.com/ialvisti',
  sourceRepo: 'https://github.com/ialvisti/ialvisti-Portfolio',
  citoo: 'https://citoo.net/',
};

export const locales = {
  es: { path: '/', lang: 'es', ogLocale: 'es_CO' },
  en: { path: '/en/', lang: 'en', ogLocale: 'en_US' },
};

// Las claves de `tags` alimentan el filtro de proyectos; sus nombres visibles están en cada idioma.
export const filters = ['agents', 'automation', 'product'];

export const projects = [
  {
    id: 'forusguide',
    tags: ['agents'],
    stack: ['LangGraph', 'Pinecone', 'Cloud Run', 'BigQuery'],
  },
  {
    id: 'knowledge-desk',
    tags: ['agents'],
    stack: ['React', 'TypeScript', 'Fastify'],
    links: {
      repo: 'https://github.com/ialvisti/Knowledge-Desk',
      report: 'https://github.com/ialvisti/Knowledge-Desk/blob/main/docs/verificacion/SIETE_CASOS_2026-11-03.md',
      commit: 'https://github.com/ialvisti/Knowledge-Desk/commit/86b448f2cb758b9b5282f7c78f8025976af706b0',
    },
    image: { src: '/src/assets/img/knowledge-desk.webp', width: 960, height: 1087 },
  },
  {
    id: 'purchasing',
    tags: ['automation', 'product'],
    stack: ['Next.js', 'Fastify', 'Azure Container Apps', 'Terraform'],
  },
  {
    id: 'sourcedesk',
    tags: ['product'],
    stack: ['React', 'IndexedDB', 'Supabase', 'OCR', 'Asana'],
  },
  {
    id: 'sar',
    tags: ['automation'],
    stack: ['Python', 'Cloud Run Jobs', 'Document AI', 'Jira'],
  },
];

export const extraCode = {
  productivityTracker: 'https://github.com/ialvisti/productivity-tracker-google-extension',
};

// Orden de la cinta del hero. `band` elige el tono de la cápsula cuando no hay captura.
export const reel = [
  { id: 'citoo', image: 'citoo' },
  { id: 'forusguide', band: 1 },
  { id: 'knowledge-desk', image: 'knowledge-desk' },
  { id: 'purchasing', band: 2 },
  { id: 'sourcedesk', band: 3 },
  { id: 'sar', band: 4 },
];

export const citooImage ={ src: '/src/assets/img/citoo-agenda.webp', width: 1100, height: 751 };
