// Genera el documento completo de cada idioma a partir de src/content.
// Lo usa el plugin de Vite (vite.config.js) tanto en desarrollo como en build.

import { html, raw } from './html.js';
import { site, locales, projects, filters, reel, stack } from '../content/site.js';
import es from '../content/es.js';
import en from '../content/en.js';

const copy = { es, en };

const absolute = (path) => `${site.url}${path}`;

const icon = {
  menu: raw(
    '<svg class="icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  ),
  // Flecha dentro de un círculo, como en los botones píldora de la referencia.
  go: raw(
    '<svg class="icon icon--go" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="7.25"/><path d="M7.5 10h5M10.5 7.75 12.75 10l-2.25 2.25"/></svg>',
  ),
  check: raw(
    '<svg class="icon" viewBox="0 0 20 20" width="12" height="12" aria-hidden="true" focusable="false"><path d="m5.5 10.25 3 3 6-6.5"/></svg>',
  ),
  // Mismo monograma que public/favicon.svg.
  mark: raw(
    '<svg class="wordmark__mark" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="8"/><path d="M7 8h4v16H7zM19.2 8h3.6l5.2 16h-4l-1-3.4h-4.2l-1 3.4h-4zm.6 9.4h2.4L21 13.2z"/></svg>',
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
${career(ctx)}
${projectList(ctx)}
${stackSection(ctx)}
${contact(ctx)}
</main>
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
<link rel="alternate" hreflang="x-default" href="${absolute(locales.en.path)}">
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
<meta name="theme-color" content="#fcf9f7">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/src/assets/fonts/ibm-plex-sans-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/src/assets/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/src/styles/main.css">
<script type="module" src="/src/main.js"></script>
<script type="application/ld+json">${raw(jsonLd)}</script>`;
}

function header({ t, loc }) {
  return html`<a class="skip-link" href="#${t.ids.main}">${t.ui.skip}</a>
<header class="site-header">
  <div class="wrap site-header__inner">
    <a class="wordmark" href="${loc.path}" aria-label="${t.ui.home}">${icon.mark}<span>${site.name}</span></a>
    <div class="site-header__tools">
      ${languageSelector({ t, loc })}
      <nav class="site-nav" aria-label="${t.ui.navLabel}">
        <button class="menu-button" type="button" popovertarget="site-menu" aria-controls="site-menu">${icon.menu}<span>${t.ui.menu}</span></button>
        <ul class="site-menu" id="site-menu" popover>
          <li><a class="site-menu__link" href="#${t.ids.career}">${t.ui.career}</a></li>
          <li><a class="site-menu__link" href="#${t.ids.projects}">${t.ui.projects}</a></li>
          <li><a class="site-menu__link" href="#${t.ids.stack}">${t.ui.stack}</a></li>
          <li class="site-menu__end"><a class="site-menu__link site-menu__action" href="#${t.ids.contact}">${t.ui.contact}${icon.go}</a></li>
        </ul>
      </nav>
    </div>
  </div>
</header>`;
}

// Selector de idioma con <details> nativo: funciona sin JS y marca el idioma actual.
function languageSelector({ t, loc }) {
  return html`<details class="lang" data-lang>
        <summary class="lang__summary"><span class="visually-hidden">${t.ui.langLabel}: </span><span class="lang__word" aria-hidden="true">${t.ui.langShort}</span> ${loc.lang.toUpperCase()}</summary>
        <ul class="lang__list" role="list">${Object.values(locales).map(
          (l) => html`
          <li><a class="lang__link" href="${l.path}" hreflang="${l.lang}" lang="${l.lang}"${l.lang === loc.lang ? raw(' aria-current="page"') : ''}>${l.name}</a></li>`,
        )}
        </ul>
      </details>`;
}

// Hero: título centrado y una composición con el retrato recortado de forma asimétrica,
// tres datos reales superpuestos y habilidades en el hueco inferior derecho.
// La forma del recorte y el encuadre de la foto viven en CSS (.hero__photo-frame).
function hero({ t }) {
  const h = t.hero;
  const [lead, ...facts] = h.facts;
  const fact = (item, modifier, extra = '') => html`
      <li class="fact fact--${modifier}">
        <strong class="fact__figure">${item.figure}${extra}</strong>
        <span class="fact__text">${item.text}</span>
      </li>`;

  return html`<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero__head">
    <p class="hero__eyebrow">${h.eyebrow}</p>
    <h1 class="hero__title" id="hero-title"><span class="visually-hidden">${site.name}, </span>${h.title}</h1>
    <p class="hero__lede">${h.lede}</p>
  </div>
  <div class="wrap hero__stage">
    <div class="hero__media">
      <div class="hero__photo-frame">
        <img class="hero__photo" src="/src/assets/hero/ivan-alvis.webp" width="805" height="751" alt="${h.photoAlt}" fetchpriority="high" decoding="async">
      </div>
      <ul class="hero__facts" role="list">${fact(lead, 'dark')}${fact(facts[0], 'left')}${fact(
        facts[1],
        'right',
        html` <span class="fact__badge">${icon.check}</span>`,
      )}
      </ul>
      <ul class="hero__skills" role="list" aria-label="${h.skillsLabel}">${h.skills.map(
        (skill) => html`
        <li class="chip">${skill}</li>`,
      )}
      </ul>
    </div>
    <p class="hero__action"><a class="button button--pill" href="#${t.ids.projects}">${h.cta}${icon.go}</a></p>
  </div>
</section>`;
}

// Cinta de proyectos destacados: fotogramas tipográficos de una tira de película, cada uno enlaza a su caso.
function projectReel({ t }) {
  const r = t.reel;
  const frame = (entry) => {
    const c = r.cards[entry.id];
    return html`
        <li class="reel__card" data-name="${c.name}">
          <a class="reel__link" href="#project-${entry.id}">
            <span class="reel__org">${c.org}</span>
            <span class="reel__name">${c.name}</span>
            ${c.metric ? html`<span class="reel__metric">${c.metric}</span>` : ''}
            <span class="reel__note">${c.note}</span>
          </a>
        </li>`;
  };

  return html`<div class="reel" data-reel role="group" aria-roledescription="${r.roledescription}" aria-label="${r.label}">
    <button class="reel__toggle" type="button" data-reel-toggle aria-pressed="false" hidden>${r.pause}</button>
    <div class="reel__viewport" data-reel-viewport>
      <ul class="reel__ring" role="list">${reel.map(frame)}
      </ul>
    </div>
  </div>`;
}

function projectList(ctx) {
  const { t } = ctx;
  const p = t.projects;
  const total = projects.length;

  const item = (project) => {
    const c = p.items[project.id];
    const titleId = `project-${project.id}`;
    return html`
      <li class="project" data-tags="${project.tags.join(' ')}">
        <article class="project__body" aria-labelledby="${titleId}">
          <p class="project__meta"><span class="project__org">${c.org}</span> <span class="project__context">${c.context}</span> <span class="status">${project.status === 'development' ? t.statusDevelopment : t.status}</span></p>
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
            ${project.stack.length ? html`<dl class="project__stack"><dt>${p.stack}</dt><dd>${project.stack.join(', ')}</dd></dl>` : ''}${
              project.links
                ? html`
            <p class="project__links">${Object.entries(project.links).map(
              ([key, href]) => html`<a class="text-link" href="${href}">${c.links[key]}<span class="visually-hidden">, ${c.name}</span></a>`,
            )}</p>`
                : ''
            }
          </div>
        </article>
      </li>`;
  };

  return html`<section class="projects" id="${t.ids.projects}">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <h2 class="section-title">${p.title}</h2>
      <p class="section-intro">${p.intro}</p>
    </div>
  </div>
  ${projectReel(ctx)}
  <div class="wrap">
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
    <p class="more-code"><a class="text-link" href="${site.github}">${p.more.profile}</a></p>
  </div>
</section>`;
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

function stackSection({ t }) {
  const s = t.stack;
  return html`<section class="stack" id="${t.ids.stack}">
  <div class="wrap">
    <div class="section-head" data-reveal>
      <h2 class="section-title">${s.title}</h2>
      <p class="section-intro">${s.intro}</p>
    </div>
    <div class="stack__groups">${stack.map(
      (group) => html`
      <div class="stack__group">
        <h3 class="stack__label">${s.groups[group.id]}</h3>
        <ul class="stack__list" role="list">${group.items.map(
          (item) => html`
          <li class="stack__item"><img src="/src/assets/stack/${item.file}" width="32" height="32" alt="" loading="lazy" decoding="async"><span>${item.name}</span></li>`,
        )}
        </ul>
      </div>`,
    )}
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
        <li><a class="text-link" href="${site.whatsapp}">WhatsApp <span class="contact__number">${site.whatsappLabel}</span></a></li>
        <li><a class="text-link" href="${site.github}">${c.github}</a></li>
        <li>${c.place}</li>
      </ul>
    </div>
  </div>
</section>`;
}
