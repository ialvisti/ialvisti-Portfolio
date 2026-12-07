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
    cases: 'cases',
    simulation: 'simulation',
    career: 'experience',
    contact: 'contact',
  },

  completed: 'COMPLETED',

  ui: {
    skip: 'Skip to content',
    home: 'Iván Alvis, home',
    navLabel: 'Main',
    menu: 'Menu',
    projects: 'Projects',
    career: 'Experience',
    contact: 'Contact',
    switchTo: 'es',
    switchLabel: 'Español',
  },

  hero: {
    role: 'AI engineer and technical lead',
    place: 'in Medellín, Colombia',
    lede: 'I take agents and automations to production, evaluated before they ship.',
    cta: 'View projects',
    secondary: 'Email me',
  },

  reel: {
    label: 'Featured projects',
    roledescription: 'carousel',
    prev: 'Previous project',
    next: 'Next project',
    pause: 'Pause',
    play: 'Play',
    position: '{n} of {total}',
    open: 'View case',
    hint: 'Drag the reel or use the buttons.',
    cards: {
      citoo: { org: 'Citoo', name: 'Scheduling and bookings', note: '5 product areas' },
      forusguide: { org: 'ForUsAll', name: 'ForUsGuide', metric: '~1.2 min', note: 'first response on tickets' },
      'knowledge-desk': { org: 'Own project', name: 'Knowledge Desk', note: '337 tests passed' },
      purchasing: { org: 'Distrivalto', name: 'Purchase orders', metric: '200+', note: 'automated tests in CI' },
      sourcedesk: { org: 'Distrivalto', name: 'SourceDesk', metric: 'Offline', note: 'IndexedDB and Supabase' },
      sar: { org: 'ForUsAll', name: 'SAR notices', metric: '480+', note: 'plans processed' },
    },
  },

  simulation: {
    title: 'How an agent decides',
    intro:
      'Retrieve, verify, then answer or escalate: the pattern I applied in ForUsGuide, shown here as a simulation you can step through.',
  },

  trace: {
    title: 'An agent trace',
    tag: 'Simulation',
    questionsLegend: 'Sample question',
    questionPrefix: 'Question:',
    stepsLegend: 'Trace step',
    steps: { retrieve: 'Retrieve', verify: 'Verify', answer: 'Answer', handoff: 'Escalate' },
    stepOf: 'Step {n} of 3',
    pass: 'Passes:',
    fail: 'Fails:',
    decision: 'Decision:',
    score: 'Similarity',
    sources: 'Sources',
    caption:
      'A simulation of how an agent retrieves sources, verifies them and decides whether to answer or escalate. Questions, documents and values are fictional.',
    scenarios: {
      a: {
        label: 'Covered',
        question: 'How long do I have to claim a travel refund, and where do I do it?',
        retrieve: {
          lead: '3 passages from 3 documents',
          hits: [
            { src: 'travel-policy.md §4', text: 'Refunds are claimed within 15 days of your return.', score: 0.82 },
            { src: 'expenses-portal.md §2', text: 'Requests are created under Expenses, New request.', score: 0.74 },
            { src: 'per-diem-faq.md #7', text: 'Cash advances do not change the refund deadline.', score: 0.61 },
          ],
        },
        verify: {
          lead: '3 of 3 checks passed',
          checks: [
            { ok: true, text: 'Every claim has a source' },
            { ok: true, text: 'Covers both parts of the question' },
            { ok: true, text: 'Confidence 0.86 against a 0.70 threshold' },
          ],
          decision: 'answer',
        },
        outcome: {
          type: 'answer',
          lead: 'Answer with 2 citations',
          text: 'You have 15 days from your return. Create the request under Expenses, New request.',
          cites: ['travel-policy.md §4', 'expenses-portal.md §2'],
        },
      },
      b: {
        label: 'Not covered',
        question: 'Will I be refunded for a flight I changed because of a medical emergency?',
        retrieve: {
          lead: '2 passages, low similarity',
          hits: [
            { src: 'travel-policy.md §6', text: 'Flight changes require prior approval.', score: 0.58 },
            { src: 'per-diem-faq.md #3', text: 'Exceptions are approved by Compensation.', score: 0.52 },
          ],
        },
        verify: {
          lead: '1 of 3 checks passed',
          checks: [
            { ok: true, text: 'Cited sources exist and are current' },
            { ok: false, text: 'No source covers medical emergencies' },
            { ok: false, text: 'Confidence 0.41 below a 0.70 threshold' },
          ],
          decision: 'escalate',
        },
        outcome: {
          type: 'handoff',
          lead: 'Case handed to a specialist',
          rows: [
            ['Queue', 'Compensation'],
            ['Reason', 'Exception with no published policy'],
            ['Confidence', '0.41, threshold 0.70'],
            ['Attached', 'The question and the 2 sources reviewed'],
          ],
          note: 'To the user: “A specialist will review your case. They already have your question and the sources checked.”',
        },
      },
    },
  },

  citoo: {
    title: 'Citoo',
    subtitle: 'Scheduling and bookings for service businesses.',
    role: 'I contributed to web development, with interface improvements and tests.',
    featuresLabel: 'Five product areas',
    features: ['Online booking', 'Schedule', 'Service catalog', 'Team', 'Inventory'],
    cta: 'Discover Citoo',
    alt: 'Daily schedule in Citoo with sample appointments: time, client and service, assigned professional and the status of each booking.',
    caption: 'Illustrative view of the schedule, taken from citoo.net.',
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
      'knowledge-desk': {
        name: 'Knowledge Desk',
        org: 'Own project',
        context: 'Public repository',
        summary:
          'A documentation assistant in Spanish that answers with citations and shows corpus coverage for each query.',
        results: [
          { figure: '337', text: 'automated tests passed (194 API and 143 interface), per the local verification of 3 November 2026' },
        ],
        details: [
          'Switches between asking questions and reviewing the source documents.',
          'Each answer states its coverage and links the citations behind it.',
          'My own contribution: downloading documents and sources from the interface.',
        ],
        links: { repo: 'View repository', report: 'View test report', commit: 'View my commit' },
        alt: 'A demo query answered in Knowledge Desk: high coverage, key points and the source document used.',
        caption: 'Demo query, interface in Spanish: 6 passages retrieved from 1 document.',
      },
      purchasing: {
        name: 'Purchase requests and orders',
        org: 'Distrivalto',
        context: 'Purchasing',
        summary:
          'A platform that replaced email with traceable approvals, from the request to the purchase order.',
        results: [
          { figure: '200+', text: 'automated tests in CI' },
          { text: 'Each request is tracked through final purchase order approval.' },
        ],
        details: [
          'I designed the domain model and the approval flow with purchasing and the requesting departments.',
          'Piloted with one team before wider rollout.',
          'I owned the Azure infrastructure and CI, and delegated screens, forms and tests to automation specialists.',
          'Deployed with Terraform on Azure Container Apps, with automated rollback.',
        ],
      },
      sourcedesk: {
        name: 'SourceDesk',
        org: 'Distrivalto',
        context: '139th Canton Fair',
        summary:
          'An offline-first app so buyers could record suppliers at the Canton Fair without depending on the connection.',
        results: [{ text: 'I trained the buyers before the trip and supported them during the fair.' }],
        details: [
          'I set the scope around unreliable connectivity.',
          'Records are stored in IndexedDB and synced to Supabase under row-level security.',
          'Reads business cards with OCR and creates follow-ups in Asana.',
          'During the fair I helped recover field data.',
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
      label: 'Also on GitHub',
      name: 'SC Productivity Tracker',
      text: 'a Chrome extension that records operational metrics to improve traceability. It counts 4 interaction types (response, resolution, reopening and rejection), each with its own control.',
      profile: 'All my public code',
    },
  },

  career: {
    title: 'Experience',
    roles: [
      {
        org: 'Distrivalto',
        role: 'AI engineer and automation lead',
        period: 'Since Nov 2025',
        line: 'I lead automation for purchasing, sales, logistics and finance: architecture, delivery, mentoring and reviews, with Azure, Microsoft Graph and Power Automate.',
      },
      {
        org: 'ForUsAll',
        role: 'AI and cloud engineer',
        period: 'Mar 2025 to Oct 2026',
        line: 'I built production AI and automation systems on Google Cloud for advisory, relationship management and 401(k) plan operations.',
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
      { figure: '15+', text: 'people trained in AI and automation at Distrivalto' },
      { figure: '9', text: 'specialists I built the ForUsGuide knowledge base with' },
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

  footer: {
    source: 'Source code of this site',
  },
};
