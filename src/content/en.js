export default {
  meta: {
    title: 'Iván Alvis, AI engineer and technical lead',
    description:
      'Iván Alvis, AI engineer and technical lead in Medellín, Colombia. Agents, RAG and automations in production, with evaluation and traces.',
    jobTitle: 'AI engineer and technical lead',
  },

  ids: {
    main: 'content',
    projects: 'projects',
    stack: 'stack',
    career: 'experience',
    contact: 'contact',
  },

  status: 'IN PRODUCTION',
  statusDevelopment: 'IN DEVELOPMENT',

  stack: {
    title: 'Technology stack',
    intro: 'What I use to take agents and automations to production.',
    groups: {
      languages: 'Languages',
      ai: 'AI frameworks',
      web: 'Applications and automation',
      cloud: 'Cloud, data and infrastructure',
      tools: 'AI tools',
    },
  },

  ui: {
    skip: 'Skip to content',
    home: 'Iván Alvis, home',
    navLabel: 'Main',
    menu: 'Menu',
    stack: 'Stack',
    langLabel: 'Language',
    langShort: 'Language:',
    projects: 'Projects',
    career: 'Experience',
    contact: 'Contact',
    switchTo: 'es',
    switchLabel: 'Español',
  },

  hero: {
    eyebrow: 'Medellín, Colombia',
    title: 'AI engineer and technical lead',
    lede: 'I design the architecture and lead delivery of AI systems in production. I define how they are evaluated, operated and improved.',
    photoAlt: 'Portrait of Iván Alvis',
    facts: [
      { figure: '~1.2 min', text: 'first response on advisory tickets with ForUsGuide' },
      { figure: '15+', text: 'people I trained in AI and automation' },
      { figure: '480+', text: 'plans processed for SAR notices' },
    ],
    skillsLabel: 'Skills',
    skills: ['AI agents', 'RAG', 'Automation', 'LangGraph', 'Google Cloud'],
    cta: 'View projects',
  },

  reel: {
    label: 'Featured projects',
    roledescription: 'carousel',
    pause: 'Pause the filmstrip motion',
    cards: {
      citoo: { org: 'Citoo', name: 'Scheduling', metric: '5 areas', note: 'Bookings and ops' },
      compass: { org: 'Distrivalto', name: 'Compass', metric: 'RAG', note: 'cited answers with permissions' },
      forusguide: { org: 'ForUsAll', name: 'ForUsGuide', metric: '~1.2 min', note: 'first response on tickets' },
      forusbots: { org: 'ForUsAll', name: 'ForUsBots', metric: '9 bots', note: 'that automate portal operations' },
      holstein: { org: 'Distrivalto', name: 'B2B pricing calculator', metric: '187+', note: 'golden tests in CI' },
      purchasing: { org: 'Distrivalto', name: 'Purchase orders', metric: '200+', note: 'automated tests in CI' },
      sourcedesk: { org: 'Distrivalto', name: 'SourceDesk', metric: 'Offline', note: 'IndexedDB and Supabase' },
      sar: { org: 'ForUsAll', name: 'SAR notices', metric: '480+', note: 'plans processed' },
    },
  },


  projects: {
    title: 'Projects',
    intro: 'Agents, automations and applications I designed, built or led.',
    filterLegend: 'Filter by type',
    filterAll: 'All',
    filters: { agents: 'AI agents', automation: 'Automation', product: 'Product' },
    status: 'Showing {n} of {total} projects',
    details: 'How I built it',
    stack: 'Stack',
    items: {
      citoo: {
        name: 'Citoo',
        org: 'Citoo',
        context: 'Scheduling and bookings for service businesses',
        summary: 'A scheduling and booking product for service businesses. I contributed to web development, with interface improvements and tests.',
        results: [{ figure: '5', text: 'product areas: online booking, schedule, service catalog, team and inventory' }],
        details: [
          'Interface improvements in the product’s web development.',
          'Tests on the features I contributed to.',
        ],
      },
      forusguide: {
        name: 'ForUsGuide',
        org: 'ForUsAll',
        context: '401(k) plan advisory',
        summary:
          'A RAG assistant in LangGraph that answers with sources and hands off to a specialist when it has no support.',
        results: [{ figure: '~1.2 min', text: 'first response time on advisory tickets' }],
        details: [
          'A graph with retrieval, validation and escalation nodes, plus pauses for human review when confidence is low.',
          'Reference cases with expected answers and citations: a version that scores worse does not pass continuous integration.',
          'Every handoff carries its reason, threshold and confidence, so the specialist knows why the case arrived.',
          'Traces of every decision (prompt version, tools, latency and cost) in Cloud Logging and BigQuery.',
        ],
      },
      compass: {
        name: 'Distrivalto Compass',
        org: 'Distrivalto',
        context: 'Internal knowledge assistant',
        summary:
          'I led the technical design of an internal knowledge assistant for Distrivalto projects: it answers with source citations and enforces project-level access.',
        results: [
          { text: 'Internal integration delivered: the Compass widget runs inside Valto AI Suite, together with each project’s usage guides.' },
        ],
        details: [
          'I implemented retrieval with citations and access control per organization and project.',
          'An API with streaming responses, conversation history and user feedback.',
          'A reusable chat widget, with tests on its Valto AI Suite integration.',
          'In Valto AI Suite I also integrated project guides and help search.',
        ],
      },
      forusbots: {
        name: 'ForUsBots',
        org: 'ForUsAll',
        context: 'Operations automation',
        summary:
          'I designed and maintained a nine-bot platform for automating ForUsAll portal operations. I migrated it to Google Cloud and exposed its automation catalog through MCP.',
        results: [
          { figure: '9', text: 'bots that automate portal operations' },
          { figure: '~1,000', text: 'participants updated in batches in a single day' },
        ],
        details: [
          'Node.js and Playwright bots behind a queue and an API documented with OpenAPI.',
          'Every run leaves evidence and metrics to review what the bot did.',
          'Migration to Google Cloud with Cloud Run, and the automation catalog exposed through MCP.',
        ],
      },
      b2b: {
        name: 'B2B inventory portal',
        org: 'Distrivalto',
        context: 'Sales',
        summary:
          'I led discovery with sales and the design of their main tool for serving the people and companies that buy from Distrivalto: catalog, inventory, product selections and quotes to customers.',
        results: [
          { text: 'I coordinated delivery with the team that built it. The portal is now the main tool for sales.' },
        ],
        details: [
          'Catalog lookup and inventory availability in one place.',
          'Quotes issued directly to customers from the product selection.',
          'CBM calculation and exports to Excel and PDF.',
        ],
      },
      holstein: {
        name: 'Holstein B2B pricing calculator',
        org: 'Distrivalto',
        context: 'Sales and pricing',
        summary:
          'I led delivery and built the pricing engine that helps sales quote from a catalog of around 5,000 SKUs.',
        results: [
          { figure: '187+', text: 'golden tests in CI verifying the pricing rules' },
          { figure: '~5,000', text: 'SKUs in the catalog it quotes' },
        ],
        details: [
          'I defined the pricing rules with sales and turned them into golden cases.',
          'I coordinated rule validation with the team before each delivery.',
          'Authenticated access with Microsoft Entra ID and the catalog from Plytix.',
        ],
      },
      containers: {
        name: 'Container consolidation',
        org: 'Distrivalto',
        context: 'Logistics',
        summary:
          'I led the design with logistics: I turned their loading constraints into acceptance criteria and implemented repacking that respects weight limits.',
        results: [{ text: 'The tool proposes loading plans with a 3D preview.' }],
        details: [
          'I documented loading constraints as acceptance tests.',
          'Repacking that checks the container’s payload limits.',
          'A 3D preview of the loading plan with Three.js.',
        ],
      },
      claims: {
        name: 'Claims portal',
        org: 'Distrivalto',
        context: 'Product quality',
        summary:
          'I designed and built the portal end to end to give customers, Distrivalto and factories one place to track product quality claims.',
        results: [
          { text: 'Delivered to internal production, including the read-only automation integration and English factory sheets.' },
        ],
        details: [
          'A read-only integration so automations can look up claims.',
          'English factory sheets for suppliers.',
        ],
      },
      purchasing: {
        name: 'Purchase requests and orders',
        org: 'Distrivalto',
        context: 'Purchasing',
        summary:
          'I led the move from email to a traceable approval flow with purchasing and the requesting departments, from the request to the purchase order.',
        results: [
          { figure: '200+', text: 'automated tests in CI' },
          { text: 'Each request is tracked through final purchase order approval.' },
        ],
        details: [
          'I designed the domain model and the approval rules.',
          'I set the Azure architecture: Terraform, Azure Container Apps and automated rollback.',
          'I delegated screens, forms and tests to automation specialists.',
          'Piloted with one team before wider rollout.',
        ],
      },
      sourcedesk: {
        name: 'SourceDesk',
        org: 'Distrivalto',
        context: '139th Canton Fair',
        summary:
          'I led the design and delivery, with the buyers, of an offline-first app to record suppliers at the Canton Fair without depending on the connection.',
        results: [{ text: 'I trained the buyers before the trip and supported them during the fair, including recovering field data.' }],
        details: [
          'I set the scope around unreliable connectivity.',
          'Records are stored in IndexedDB and synced to Supabase under row-level security.',
          'Reads business cards with OCR and creates follow-ups in Asana.',
        ],
      },
      sar: {
        name: 'SAR notice delivery',
        org: 'ForUsAll',
        context: 'Regulatory compliance',
        summary:
          'A pipeline that delivers Summary Annual Report (SAR) notices to 401(k) plan participants, with Jira as the single source of truth.',
        results: [{ figure: '480+', text: 'plans processed' }],
        details: [
          'Verifies every document before sending and stops when something does not match.',
          'Idempotency keys so each notice goes out once, even when the run is retried.',
          'Runs as a scheduled Cloud Run Job, in Python with asyncio.',
        ],
      },
    },
    more: {
      profile: 'My public code on GitHub',
    },
  },

  career: {
    title: 'Experience',
    roles: [
      {
        org: 'Distrivalto',
        role: 'AI engineer and automation lead',
        period: 'Since Nov 2025',
        line: 'I lead automation for purchasing, sales, logistics and finance. I meet with each area’s leads to map their problems and processes, design the solution and its infrastructure, and coordinate the team that implements it.',
      },
      {
        org: 'ForUsAll',
        role: 'AI and cloud engineer',
        period: 'Mar 2025 to Oct 2026',
        line: 'On Google Cloud I designed and built a RAG assistant with citations and reference cases, a nine-bot platform and regulated notice delivery with upfront verification. I defined when a case goes to human review.',
      },
      {
        org: 'Concentrix, Supercell account',
        role: 'Data analyst',
        period: 'May 2024 to Mar 2025',
        line: 'I investigated player issues with SQL and Python to find patterns and summarize root causes for Product and Engineering.',
      },
      {
        org: 'Evolution Society Project',
        role: 'Web developer',
        period: 'Feb to Sep 2024',
        line: 'With a small team, I built a complete website for an international client.',
      },
    ],
    facts: [
      { label: 'Education', text: 'Software Engineering, Tecnológico de Antioquia' },
      { label: 'Languages', text: 'Spanish (native), English (C1)' },
    ],
    leadTitle: 'Technical leadership',
    lead: [
      { figure: '15+', text: 'people I trained in AI and automation at Distrivalto' },
      { figure: '9', text: 'specialists I built the ForUsGuide knowledge base with' },
      { text: 'I defined reference cases and quality thresholds: a version that scores worse does not reach production.' },
      { text: 'I turn business constraints into acceptance tests, such as logistics loading limits and pricing rules.' },
      { text: 'I review pull requests by explaining design decisions, so the team can make them on their own next time.' },
    ],
  },

  contact: {
    title: 'Get in touch',
    text: 'To talk about agents, automation or technical leadership.',
    copy: 'Copy email',
    copied: 'Email copied.',
    copyFailed: 'Could not copy. Select the address and copy it.',
    github: 'GitHub',
    place: 'Medellín, Colombia',
  },

};
