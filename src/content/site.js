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

// Inglés en la raíz, español en /es/. /en/ queda como redirección de transición (en/index.html).
export const locales = {
  en: { path: '/', lang: 'en', ogLocale: 'en_US', name: 'English' },
  es: { path: '/es/', lang: 'es', ogLocale: 'es_CO', name: 'Español' },
};

// Las claves de `tags` alimentan el filtro de proyectos; sus nombres visibles están en cada idioma.
export const filters = ['agents', 'automation', 'product'];

// `status` es una clave de `status` en cada idioma (etiqueta visible del estado).
export const projects = [
  {
    id: 'compass',
    tags: ['agents', 'product'],
    status: 'integration',
    stack: ['TypeScript', 'LangGraph', 'LangChain', 'React', 'PostgreSQL', 'Next.js'],
  },
  {
    id: 'forusguide',
    tags: ['agents'],
    status: 'completed',
    stack: ['LangGraph', 'Pinecone', 'Cloud Run', 'BigQuery'],
  },
  {
    id: 'forusbots',
    tags: ['automation', 'agents'],
    status: 'completed',
    stack: ['Node.js', 'Playwright', 'MCP', 'Cloud Run'],
    links: { repo: 'https://github.com/ialvisti/ForUsBots', pr: 'https://github.com/ialvisti/ForUsBots/pull/1' },
  },
  {
    id: 'b2b',
    tags: ['product'],
    status: 'mvp',
    stack: ['ASP.NET Core', 'C#', 'PostgreSQL'],
  },
  {
    id: 'holstein',
    tags: ['product', 'automation'],
    status: 'completed',
    stack: ['Express', 'Microsoft Entra ID', 'Plytix', 'GitHub Actions'],
  },
  {
    id: 'containers',
    tags: ['product'],
    status: 'engine',
    stack: ['React', 'TypeScript', 'Three.js'],
  },
  {
    id: 'claims',
    tags: ['automation', 'product'],
    status: 'production',
    stack: ['Next.js', 'TypeScript', 'n8n'],
  },
  {
    id: 'purchasing',
    tags: ['automation', 'product'],
    status: 'completed',
    stack: ['Next.js', 'Fastify', 'Azure Container Apps', 'Terraform'],
  },
  {
    id: 'sourcedesk',
    tags: ['product'],
    status: 'completed',
    stack: ['React', 'IndexedDB', 'Supabase', 'OCR', 'Asana'],
  },
  {
    id: 'sar',
    tags: ['automation'],
    status: 'completed',
    stack: ['Python', 'Cloud Run Jobs', 'Document AI', 'Jira'],
  },
];

// Orden de la cinta del hero. `band` elige el tono de la cápsula cuando no hay captura.
export const reel = [
  { id: 'citoo', image: 'citoo' },
  { id: 'compass', band: 3 },
  { id: 'forusguide', band: 1 },
  { id: 'forusbots', band: 4 },
  { id: 'holstein', band: 2 },
  { id: 'purchasing', band: 1 },
  { id: 'sar', band: 3 },
];

// Stack con logos locales (procedencia y licencias en src/assets/stack).
export const stack = [
  {
    id: 'languages',
    items: [
      { name: 'Python', file: 'python.svg' },
      { name: 'TypeScript', file: 'typescript.svg' },
      { name: 'JavaScript', file: 'javascript.svg' },
    ],
  },
  {
    id: 'ai',
    items: [
      { name: 'LangGraph', file: 'langgraph.svg' },
      { name: 'LangChain', file: 'langchain.svg' },
    ],
  },
  {
    id: 'web',
    items: [
      { name: 'React', file: 'react.svg' },
      { name: 'Next.js', file: 'nextjs.svg' },
      { name: 'Node.js', file: 'nodejs.svg' },
      { name: 'Fastify', file: 'fastify.svg' },
      { name: 'Playwright', file: 'playwright.svg' },
    ],
  },
  {
    id: 'cloud',
    items: [
      { name: 'Google Cloud', file: 'googlecloud.svg' },
      { name: 'Microsoft Azure', file: 'azure.svg' },
      { name: 'Docker', file: 'docker.svg' },
      { name: 'Terraform', file: 'terraform.svg' },
      { name: 'PostgreSQL', file: 'postgresql.svg' },
      { name: 'n8n', file: 'n8n.svg' },
    ],
  },
];

export const citooImage = { src: '/src/assets/img/citoo-agenda.webp', width: 1100, height: 751 };
