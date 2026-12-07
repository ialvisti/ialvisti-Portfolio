// Genera el documento completo de cada idioma a partir de src/content.
// Lo usa el plugin de Vite (vite.config.js) tanto en desarrollo como en build.

import { html, raw } from './html.js';
import { site, locales, projects, filters, extraCode, citooImage, reel } from '../content/site.js';
import es from '../content/es.js';
import en from '../content/en.js';

const copy = { es, en };
const STEPS = ['retrieve', 'verify', 'outcome'];

const absolute = (path) => `${site.url}${path}`;
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

const icon = {
  menu: raw(
    '<svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  ),
  pass: raw(
    '<svg class="icon check__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  ),
  fail: raw(
    '<svg class="icon check__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M7 7l10 10M17 7L7 17"/></svg>',
  ),
  prev: raw(
    '<svg class="icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7"/></svg>',
  ),
  next: raw(
    '<svg class="icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M9 5l7 7-7 7"/></svg>',
  ),
  pause: raw(
    '<svg class="icon icon--pause" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M9 6v12M15 6v12"/></svg>',
  ),
  play: raw(
    '<svg class="icon icon--play" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M8 5.5v13l10-6.5z"/></svg>',
  ),
};

export function renderPage(lang) {
  const t = copy[lang];
  if (!t) throw new Error(`Idioma sin contenido: ${lang}`);
  const ctx = { t, lang, loc: locales[lang], other: lang === 'es' ? 'en' : 'es' };

  return `<!doctype html>\n${html`<html lang="${ctx.loc.lang}" dir="ltr">
<head>
${head(ctx)}
</head>
<body>
${header(ctx)}
<main id="${t.ids.main}" tabindex="-1">
${hero(ctx)}
${citoo(ctx)}
${projectList(ctx)}
${simulation(ctx)}
${career(ctx)}
${contact(ctx)}
</main>
${footer(ctx)}
</body>
</html>
`}`;
}

function head({ t, loc, other }) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.fullName,
    alternateName: site.name,
    jobTitle: t.meta.jobTitle,
    email: `mailto:${site.email}`,
    url: absolute(loc.path),
    sameAs: [site.github],
    address: { '@type': 'PostalAddress', addressLocality: 'Medellín', addressCountry: 'CO' },
    knowsLanguage: ['es', 'en'],
  };
  const jsonLd = JSON.stringify(person).replace(/</g, '\\u003c');

  return html`<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.meta.title}</title>
<meta name="description" content="${t.meta.description}">
<meta name="author" content="${site.fullName}">
<link rel="canonical" href="${absolute(loc.path)}">
<link rel="alternate" hreflang="es" href="${absolute(locales.es.path)}">
<link rel="alternate" hreflang="en" href="${absolute(locales.en.path)}">
<link rel="alternate" hreflang="x-default" href="${absolute(locales.es.path)}">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${t.meta.title}">
<meta property="og:description" content="${t.meta.description}">
<meta property="og:url" content="${absolute(loc.path)}">
<meta property="og:locale" content="${loc.ogLocale}">
<meta property="og:locale:alternate" content="${locales[other].ogLocale}">
<meta property="profile:first_name" content="Iván">
<meta property="profile:last_name" content="Alvis Tijaro">
<meta name="twitter:card" content="summary">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#faf6ee">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/src/assets/fonts/darker-grotesque-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/src/assets/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/src/styles/main.css">
<script type="module" src="/src/main.js"></script>
<script type="application/ld+json">${raw(jsonLd)}</script>`;
}

function header({ t, loc, other }) {
  return html`<a class="skip-link" href="#${t.ids.main}">${t.ui.skip}</a>
<header class="site-header">
  <div class="wrap site-header__inner">
    <a class="wordmark" href="${loc.path}"><span class="wordmark__mark" aria-hidden="true">IA</span><span class="wordmark__name">${site.name}</span></a>
    <nav class="site-nav" aria-label="${t.ui.navLabel}">
      <button class="menu-button" type="button" popovertarget="site-menu" aria-controls="site-menu">${icon.menu}<span>${t.ui.menu}</span></button>
      <ul class="site-menu" id="site-menu" popover>
        <li><a class="site-menu__link" href="#${t.ids.projects}">${t.ui.projects}</a></li>
        <li><a class="site-menu__link" href="#${t.ids.career}">${t.ui.career}</a></li>
        <li><a class="site-menu__link" href="${locales[other].path}" hreflang="${other}" lang="${other}">${t.ui.switchLabel}</a></li>
        <li><a class="site-menu__link site-menu__action" href="#${t.ids.contact}">${t.ui.contact}</a></li>
      </ul>
    </nav>
  </div>
</header>`;
}

const images = {
  citoo: citooImage,
  'knowledge-desk': projects.find((p) => p.id === 'knowledge-desk').image,
};

function hero(ctx) {
  const { t } = ctx;
  const r = t.reel;
  const total = reel.length;

  const card = (entry, i) => {
    const c = r.cards[entry.id];
    const href = entry.id === 'citoo' ? `#${t.ids.projects}` : `#project-${entry.id}`;
    const img = entry.image ? images[entry.image] : null;
    return html`
        <li class="reel__card" style="--i: ${i}" data-name="${c.name}">
          <a class="reel__link" href="${href}">
            ${
              img
                ? html`<span class="reel__visual reel__visual--shot"><img src="${img.src}" width="${img.width}" height="${img.height}" alt="" decoding="async"${i === 0 ? raw(' fetchpriority="high"') : ''} draggable="false"></span>`
                : html`<span class="reel__visual reel__visual--band reel__visual--${entry.band}" aria-hidden="true">${c.metric}</span>`
            }
            <span class="reel__text">
              <span class="reel__org">${c.org}</span>
              <span class="reel__name">${c.name}</span>
              <span class="reel__note">${c.metric ? html`<span class="visually-hidden">${c.metric} </span>` : ''}${c.note}</span>
              <span class="reel__open">${r.open}</span>
            </span>
          </a>
        </li>`;
  };

  return html`<section class="hero">
  <div class="hero__stage">
    <h1 class="hero__wordmark">${site.name}</h1>
    <div class="reel" data-reel role="group" aria-roledescription="${r.roledescription}" aria-label="${r.label}">
      <div class="reel__viewport" data-reel-viewport>
        <ul class="reel__ring" role="list">${reel.map(card)}
        </ul>
      </div>
    </div>
  </div>
  <div class="wrap hero__strip">
    <div class="hero__intro">
      <p class="hero__role">${t.hero.role} <span class="hero__place">${t.hero.place}</span></p>
      <p class="hero__lede">${t.hero.lede}</p>
    </div>
    <p class="hero__actions">
      <a class="button button--ivory" href="#${t.ids.projects}">${t.hero.cta}</a>
      <a class="text-link text-link--ivory" href="#${t.ids.contact}">${t.hero.secondary}</a>
    </p>
    <div class="reel__controls" data-reel-controls hidden>
      <button class="reel__button" type="button" data-reel-prev aria-label="${r.prev}">${icon.prev}</button>
      <button class="reel__button reel__button--play" type="button" data-reel-toggle data-label-pause="${r.pause}" data-label-play="${r.play}">${icon.pause}${icon.play}<span data-reel-toggle-label>${r.pause}</span></button>
      <button class="reel__button" type="button" data-reel-next aria-label="${r.next}">${icon.next}</button>
      <p class="reel__status"><span data-reel-position data-template="${r.position}">${fill(r.position, { n: 1, total })}</span> <span class="reel__current" data-reel-current>${r.cards[reel[0].id].name}</span></p>
      <p class="reel__progress" aria-hidden="true">${reel.map((_, i) => html`<span${i === 0 ? raw(' class="is-active"') : ''}></span>`)}</p>
      <p class="visually-hidden" role="status" data-reel-live></p>
    </div>
  </div>
</section>`;
}

function simulation(ctx) {
  const s = ctx.t.simulation;
  return html`<section class="simulation" id="${ctx.t.ids.simulation}">
  <div class="wrap simulation__grid">
    <div class="simulation__head" data-reveal>
      <h2 class="section-title">${s.title}</h2>
      <p class="section-intro">${s.intro}</p>
    </div>
${trace(ctx)}
  </div>
</section>`;
}

function trace({ t, lang }) {
  const tr = t.trace;
  const score = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const scenarioKeys = Object.keys(tr.scenarios);

  const stepName = (step, scenario) =>
    step === 'outcome' ? tr.steps[scenario.outcome.type] : tr.steps[step];

  const panelBody = (step, s) => {
    if (step === 'retrieve') {
      return html`<p class="panel__lead">${s.retrieve.lead}</p>
        <ol class="hits">${s.retrieve.hits.map(
          (hit) => html`
          <li class="hit">
            <code class="hit__src">${hit.src}</code>
            <span class="hit__text">“${hit.text}”</span>
            <span class="hit__score" style="--score: ${hit.score}"><span class="visually-hidden">${tr.score} </span>${score.format(hit.score)}</span>
          </li>`,
        )}
        </ol>`;
    }
    if (step === 'verify') {
      return html`<p class="panel__lead">${s.verify.lead}</p>
        <ul class="checks">${s.verify.checks.map(
          (check) => html`
          <li class="check ${check.ok ? 'check--pass' : 'check--fail'}">${check.ok ? icon.pass : icon.fail}<span><span class="visually-hidden">${check.ok ? tr.pass : tr.fail} </span>${check.text}</span></li>`,
        )}
        </ul>
        <p class="panel__decision">${tr.decision} <strong>${s.verify.decision}</strong></p>`;
    }
    const o = s.outcome;
    if (o.type === 'answer') {
      return html`<p class="panel__lead">${o.lead}</p>
        <div class="answer">
          <p>${o.text} ${o.cites.map((_, i) => html`<sup class="answer__cite">[${i + 1}]</sup>`)}</p>
        </div>
        <p class="sources__label">${tr.sources}</p>
        <ol class="sources">${o.cites.map((cite) => html`<li><code>${cite}</code></li>`)}</ol>`;
    }
    return html`<p class="panel__lead">${o.lead}</p>
        <dl class="handoff">${o.rows.map(([key, value]) => html`<div class="handoff__row"><dt>${key}</dt><dd>${value}</dd></div>`)}</dl>
        <p class="panel__note">${o.note}</p>`;
  };

  const announce = (step, s, n) => {
    const detail = step === 'retrieve' ? s.retrieve.lead : step === 'verify' ? `${s.verify.lead}. ${tr.decision} ${s.verify.decision}` : s.outcome.lead;
    return `${fill(tr.stepOf, { n })}, ${stepName(step, s)}. ${detail}.`;
  };

  return html`    <figure class="trace" data-trace>
      <div class="trace__top">
        <p class="trace__title">${tr.title}</p>
        <p class="trace__tag">${tr.tag}</p>
      </div>
      <fieldset class="trace__questions">
        <legend class="trace__legend">${tr.questionsLegend}</legend>
        <div class="segmented">${scenarioKeys.map(
          (key, i) => html`
          <input class="segmented__input" type="radio" name="trace-q" id="trace-q-${key}" value="${key}"${i === 0 ? raw(' checked') : ''}>
          <label class="segmented__label" for="trace-q-${key}">${tr.scenarios[key].label}</label>`,
        )}
        </div>
      </fieldset>
      <div class="trace__stack">${scenarioKeys.map(
        (key) => html`
        <p class="trace__question" data-q="${key}"><span class="visually-hidden">${tr.questionPrefix} </span>${tr.scenarios[key].question}</p>`,
      )}
      </div>
      <fieldset class="trace__steps">
        <legend class="visually-hidden">${tr.stepsLegend}</legend>
        <div class="steps">${STEPS.map(
          (step, i) => html`
          <div class="step" data-step="${i + 1}">
            <input class="step__input" type="radio" name="trace-step" id="trace-s-${i + 1}" value="${i + 1}"${i === 0 ? raw(' checked') : ''}>
            <label class="step__label" for="trace-s-${i + 1}"><span class="step__node">${i + 1}</span>${
              step === 'outcome'
                ? scenarioKeys.map((key) => html`<span class="step__name" data-q="${key}">${stepName(step, tr.scenarios[key])}</span>`)
                : html`<span class="step__name">${stepName(step)}</span>`
            }</label>
          </div>`,
        )}
        </div>
      </fieldset>
      <div class="trace__stack trace__panels">${scenarioKeys.map((key) =>
        STEPS.map(
          (step, i) => html`
        <div class="trace__panel" data-q="${key}" data-step="${i + 1}" data-announce="${announce(step, tr.scenarios[key], i + 1)}">
        ${panelBody(step, tr.scenarios[key])}
        </div>`,
        ),
      )}
      </div>
      <p class="visually-hidden" role="status" data-trace-status></p>
      <figcaption class="trace__caption">${tr.caption}</figcaption>
    </figure>`;
}

function citoo({ t }) {
  const c = t.citoo;
  return html`<section class="lead-case" id="${t.ids.projects}">
  <div class="wrap lead-case__grid">
    <div class="lead-case__copy" data-reveal>
      ${completed(t, 'status--light')}
      <h2 class="lead-case__title">${c.title}</h2>
      <p class="lead-case__subtitle">${c.subtitle}</p>
      <p class="lead-case__role">${c.role}</p>
      <h3 class="lead-case__label">${c.featuresLabel}</h3>
      <ul class="lead-case__features" role="list">${c.features.map((feature) => html`<li>${feature}</li>`)}</ul>
      <p class="lead-case__action"><a class="button button--light" href="${site.citoo}">${c.cta}</a></p>
    </div>
    <figure class="lead-case__shot" data-reveal="wipe">
      <img src="${citooImage.src}" width="${citooImage.width}" height="${citooImage.height}" alt="${c.alt}" loading="lazy" decoding="async">
      <figcaption>${c.caption}</figcaption>
    </figure>
  </div>
</section>`;
}

function projectList({ t }) {
  const p = t.projects;
  const total = projects.length;

  const item = (project) => {
    const c = p.items[project.id];
    const titleId = `project-${project.id}`;
    const media = Boolean(project.image);
    return html`
      <li class="project${media ? ' project--media' : ''}" data-tags="${project.tags.join(' ')}">
        <article class="project__body" aria-labelledby="${titleId}">
          <p class="project__meta"><span class="project__org">${c.org}</span> <span class="project__context">${c.context}</span> ${completed(t)}</p>
          <div class="project__main">
            <h3 class="project__name" id="${titleId}">${c.name}</h3>
            <p class="project__summary">${c.summary}</p>
            <details class="project__details">
              <summary>${p.details}<span class="visually-hidden">, ${c.name}</span></summary>
              <ul class="project__how">${c.details.map((line) => html`<li>${line}</li>`)}</ul>
            </details>
          </div>
          <div class="project__side">${
            c.results.length
              ? html`
            <ul class="project__results" role="list">${c.results.map(
              (r) => html`<li>${r.figure ? html`<strong class="project__figure">${r.figure}</strong> ` : ''}${r.text}</li>`,
            )}</ul>`
              : ''
          }
            <dl class="project__stack"><dt>${p.stack}</dt><dd>${project.stack.join(', ')}</dd></dl>${
              project.links
                ? html`
            <p class="project__links">${Object.entries(project.links).map(
              ([key, href]) => html`<a class="text-link" href="${href}">${c.links[key]}<span class="visually-hidden">, ${c.name}</span></a>`,
            )}</p>`
                : ''
            }
          </div>${
            media
              ? html`
          <figure class="project__media">
            <img src="${project.image.src}" width="${project.image.width}" height="${project.image.height}" alt="${c.alt}" loading="lazy" decoding="async">
            <figcaption>${c.caption}</figcaption>
          </figure>`
              : ''
          }
        </article>
      </li>`;
  };

  return html`<section class="projects" id="${t.ids.cases}">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <h2 class="section-title">${p.title}</h2>
      <p class="section-intro">${p.intro}</p>
    </div>
    <fieldset class="filter">
      <legend class="filter__legend">${p.filterLegend}</legend>
      <div class="segmented segmented--filter">
        <input class="segmented__input" type="radio" name="project-filter" id="filter-all" value="all" checked>
        <label class="segmented__label" for="filter-all">${p.filterAll}</label>${filters.map(
          (key) => html`
        <input class="segmented__input" type="radio" name="project-filter" id="filter-${key}" value="${key}">
        <label class="segmented__label" for="filter-${key}">${p.filters[key]}</label>`,
        )}
      </div>
    </fieldset>
    <p class="visually-hidden" role="status" data-filter-status data-template="${p.status}" data-total="${total}"></p>
    <ul class="project-list" role="list">${projects.map(item)}
    </ul>
    <p class="more-code"><span class="more-code__label">${p.more.label}</span> ${completed(t)} <span><a href="${extraCode.productivityTracker}">${p.more.name}</a>, ${p.more.text}</span> <a class="text-link" href="${site.github}">${p.more.profile}</a></p>
  </div>
</section>`;
}

function completed(t, extra = '') {
  return html`<span class="status${extra ? ` ${extra}` : ''}">${t.completed}</span>`;
}

function career({ t }) {
  const c = t.career;
  return html`<section class="career" id="${t.ids.career}">
  <div class="wrap career__grid">
    <h2 class="section-title career__title" data-reveal>${c.title}</h2>
    <ol class="roles" role="list">${c.roles.map(
      (role) => html`
      <li class="role">
        <p class="role__period">${role.period}</p>
        <div class="role__body">
          <h3 class="role__org">${role.org}</h3>
          <p class="role__title">${role.role}</p>
          <p class="role__line">${role.line}</p>
        </div>
      </li>`,
    )}
    </ol>
    <div class="career__side">
      <h3 class="leadership__title">${c.leadTitle}</h3>
      <ul class="leadership" role="list">${c.lead.map(
        (item) => html`
        <li>${item.figure ? html`<strong class="leadership__figure">${item.figure}</strong> ` : ''}${item.text}</li>`,
      )}
      </ul>
      <dl class="career__facts">${c.facts.map((fact) => html`
        <div><dt>${fact.label}</dt><dd>${fact.text}</dd></div>`)}
      </dl>
    </div>
  </div>
</section>`;
}

function contact({ t }) {
  const c = t.contact;
  return html`<section class="contact" id="${t.ids.contact}">
  <div class="wrap contact__grid">
    <div class="contact__head" data-reveal>
      <h2 class="section-title">${c.title}</h2>
      <p class="contact__text">${c.text}</p>
    </div>
    <div class="contact__body">
      <p class="contact__email"><a href="mailto:${site.email}">${site.email}</a></p>
      <div class="contact__tools">
        <button class="button button--secondary" type="button" data-copy="${site.email}" data-copied="${c.copied}" data-failed="${c.copyFailed}" hidden>${c.copy}</button>
        <p class="contact__status" role="status" data-copy-status></p>
      </div>
      <ul class="contact__links" role="list">
        <li><a class="text-link" href="${site.github}">${c.github}</a></li>
        <li>${c.place}</li>
      </ul>
    </div>
  </div>
</section>`;
}

function footer({ t, other }) {
  return html`<footer class="site-footer">
  <div class="wrap site-footer__inner">
    <p>${site.fullName}</p>
    <p><a href="${site.sourceRepo}">${t.footer.source}</a></p>
    <p><a href="${locales[other].path}" hreflang="${other}" lang="${other}">${t.ui.switchLabel}</a></p>
  </div>
</footer>`;
}
