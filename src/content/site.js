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
};

// Inglés en la raíz, español en /es/. /en/ queda como redirección de transición (en/index.html).
export const locales = {
  en: { path: '/', lang: 'en', ogLocale: 'en_US', name: 'English' },
  es: { path: '/es/', lang: 'es', ogLocale: 'es_CO', name: 'Español' },
};

// Las claves de `tags` alimentan el filtro de proyectos; sus nombres visibles están en cada idioma.
export const filters = ['agents', 'automation', 'product'];

// Estado por defecto: en producción (`status` en cada idioma). `status: 'development'` usa `statusDevelopment` (hoy solo Citoo).
export const projects = [
  {
    id: 'compass',
    tags: ['agents', 'product'],
    stack: ['TypeScript', 'LangGraph', 'LangChain', 'React', 'PostgreSQL', 'Next.js'],
  },
  {
    id: 'forusguide',
    tags: ['agents'],
    stack: ['LangGraph', 'Pinecone', 'Cloud Run', 'BigQuery'],
  },
  {
    id: 'forusbots',
    tags: ['automation', 'agents'],
    stack: ['Node.js', 'Playwright', 'MCP', 'Cloud Run'],
    links: { repo: 'https://github.com/ialvisti/ForUsBots', pr: 'https://github.com/ialvisti/ForUsBots/pull/1' },
  },
  {
    id: 'b2b',
    tags: ['product'],
    stack: ['ASP.NET Core', 'C#', 'PostgreSQL'],
  },
  {
    id: 'holstein',
    tags: ['product', 'automation'],
    stack: ['Express', 'Microsoft Entra ID', 'Plytix', 'GitHub Actions'],
  },
  {
    id: 'containers',
    tags: ['product'],
    stack: ['React', 'TypeScript', 'Three.js'],
  },
  {
    id: 'claims',
    tags: ['automation', 'product'],
    stack: ['Next.js', 'TypeScript', 'n8n'],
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
    id: 'citoo',
    tags: ['product'],
    status: 'development',
    stack: [],
  },
  {
    id: 'sar',
    tags: ['automation'],
    stack: ['Python', 'Cloud Run Jobs', 'Document AI', 'Jira'],
  },
];

// Orden de la cinta del hero (tarjetas tipográficas). `band` elige el tono de la cápsula.
export const reel = [
  { id: 'citoo', band: 2 },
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
      { name: 'PHP', file: 'php.svg' },
      { name: 'C#', file: 'csharp.svg' },
      { name: 'HTML', file: 'html5.svg' },
      { name: 'CSS', file: 'css3.svg' },
      { name: 'SQL', file: 'sql.svg' },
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
      { name: 'n8n', file: 'n8n.svg' },
      { name: 'Microsoft Power Automate', file: 'powerautomate.svg' },
    ],
  },
  {
    id: 'tools',
    items: [
      { name: 'Codex', file: 'codex.svg' },
      { name: 'Claude', file: 'claude.svg' },
      { name: 'Cursor', file: 'cursor.svg' },
      { name: 'DeepSeek', file: 'deepseek.svg' },
    ],
  },
];
