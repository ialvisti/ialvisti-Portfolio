// Mejoras progresivas. Sin este script la página conserva todo el contenido:
// la cinta queda como fila desplazable, el menú es un popover nativo y
// el panel de trazas y el filtro funcionan con radios y :has().

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

initMenu();
initReel(document.querySelector('[data-reel]'));
initLang(document.querySelector('[data-lang]'));
initFilter(document.querySelector('[data-filter-status]'));
initCopy(document.querySelector('[data-copy]'));
initReveal();

function initMenu() {
  const menu = document.getElementById('site-menu');
  if (!menu || typeof menu.hidePopover !== 'function') return;
  const close = () => {
    if (menu.matches(':popover-open')) menu.hidePopover();
  };
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) close();
  });
  matchMedia('(min-width: 48rem)').addEventListener('change', close);
}

// Cinta del hero: tres carriles separados (anterior, actual, siguiente).
// Cada tarjeta solo se traslada a su carril y gira sobre su propio centro, así las caras nunca se solapan.
function initReel(root) {
  if (!root) return;
  const viewport = root.querySelector('[data-reel-viewport]');
  const cards = [...root.querySelectorAll('.reel__card')];
  const controls = document.querySelector('[data-reel-controls]');
  if (!viewport || !controls || cards.length < 3) return;

  const count = cards.length;
  const interval = 3600; // ms por tarjeta
  const maxSteps = count * 2; // la rotación automática se detiene sola tras dos vueltas
  const position = controls.querySelector('[data-reel-position]');
  const current = controls.querySelector('[data-reel-current]');
  const live = controls.querySelector('[data-reel-live]');
  const toggle = controls.querySelector('[data-reel-toggle]');
  const toggleLabel = controls.querySelector('[data-reel-toggle-label]');
  const bars = [...controls.querySelectorAll('.reel__progress span')];

  let active = 0;
  let playing = !reducedMotion.matches;
  let steps = 0;
  let hovering = false;
  let focused = false;
  let onScreen = true;
  let timer = 0;
  let drag = null;
  let suppressClick = false;

  root.classList.add('is-lanes');
  controls.hidden = false;

  const offset = (i) => {
    let o = (((i - active) % count) + count) % count;
    if (o > count / 2) o -= count;
    return o;
  };

  function render(animate = true) {
    cards.forEach((card, i) => {
      const o = offset(i);
      const before = card.dataset.offset === undefined ? o : Number(card.dataset.offset);
      card.classList.toggle('no-anim', !animate || Math.abs(o - before) > 1);
      card.dataset.offset = String(o);
      card.style.setProperty('--o', String(Math.max(-2, Math.min(2, o))));
      card.classList.toggle('is-active', o === 0);
      card.classList.toggle('is-side', Math.abs(o) === 1);
      card.classList.toggle('is-hidden', Math.abs(o) > 1);
    });
    position.textContent = fill(position.dataset.template, { n: active + 1, total: count });
    current.textContent = cards[active].dataset.name;
    bars.forEach((bar, i) => bar.classList.toggle('is-active', i === active));
  }

  function goTo(index, announce = false) {
    active = ((index % count) + count) % count;
    render();
    if (announce) live.textContent = `${position.textContent}: ${cards[active].dataset.name}`;
  }

  function schedule() {
    clearTimeout(timer);
    if (!playing || hovering || focused || drag || !onScreen || document.hidden) return;
    timer = setTimeout(() => {
      steps += 1;
      goTo(active + 1);
      if (steps >= maxSteps) setPlaying(false);
      else schedule();
    }, interval);
  }

  function setPlaying(value) {
    playing = value;
    if (value && steps >= maxSteps) steps = 0;
    controls.dataset.state = value ? 'playing' : 'paused';
    toggleLabel.textContent = value ? toggle.dataset.labelPause : toggle.dataset.labelPlay;
    schedule();
  }

  const manual = (delta) => {
    setPlaying(false);
    goTo(active + delta, true);
  };
  controls.querySelector('[data-reel-prev]').addEventListener('click', () => manual(-1));
  controls.querySelector('[data-reel-next]').addEventListener('click', () => manual(1));
  toggle.addEventListener('click', () => setPlaying(!playing));

  viewport.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') {
      hovering = true;
      schedule();
    }
  });
  viewport.addEventListener('pointerleave', () => {
    hovering = false;
    schedule();
  });

  // Al tabular, la tarjeta enfocada pasa al carril central y la rotación se pausa.
  root.addEventListener('focusin', (event) => {
    focused = true;
    const card = event.target.closest('.reel__card');
    if (card && cards.indexOf(card) !== active) goTo(cards.indexOf(card));
    schedule();
  });
  root.addEventListener('focusout', (event) => {
    if (!root.contains(event.relatedTarget)) {
      focused = false;
      schedule();
    }
  });

  // Deslizar en horizontal cambia de tarjeta; touch-action: pan-y deja el scroll vertical al navegador.
  viewport.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    drag = { x: event.clientX, id: event.pointerId };
  });
  const endDrag = (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    drag = null;
    if (Math.abs(dx) > 40) {
      suppressClick = true;
      manual(dx < 0 ? 1 : -1);
    } else {
      schedule();
    }
  };
  viewport.addEventListener('pointerup', endDrag);
  viewport.addEventListener('pointercancel', endDrag);
  viewport.addEventListener(
    'click',
    (event) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
      }
    },
    true,
  );
  viewport.addEventListener('dragstart', (event) => event.preventDefault());

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    schedule();
  }).observe(root);
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) setPlaying(false);
  });

  render(false);
  setPlaying(playing);
}

// El selector de idioma es un <details> nativo; aquí solo se cierra con Escape o al tocar fuera.
function initLang(details) {
  if (!details) return;
  document.addEventListener('click', (event) => {
    if (details.open && !details.contains(event.target)) details.open = false;
  });
  details.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && details.open) {
      details.open = false;
      details.querySelector('summary').focus();
    }
  });
}

function initFilter(status) {
  if (!status) return;
  const section = status.closest('section');
  const items = [...section.querySelectorAll('.project')];
  const hasSupport = CSS.supports('selector(:has(*))');
  const all = section.querySelector('#filter-all');

  // Un enlace a un caso oculto por el filtro (por ejemplo desde la cinta) vuelve a «Todos» antes de navegar.
  const reveal = (hash) => {
    const target = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    const item = target && target.closest('.project');
    if (!item || item.getClientRects().length || !all) return;
    all.checked = true;
    all.dispatchEvent(new Event('change', { bubbles: true }));
  };
  document.addEventListener(
    'click',
    (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (link) reveal(link.getAttribute('href'));
    },
    true,
  );
  addEventListener('hashchange', () => reveal(location.hash));
  reveal(location.hash);
  section.addEventListener('change', (event) => {
    if (event.target.name !== 'project-filter') return;
    const value = event.target.value;
    const shown = items.filter((item) => value === 'all' || item.dataset.tags.split(' ').includes(value));
    if (!hasSupport) items.forEach((item) => (item.hidden = !shown.includes(item)));
    status.textContent = fill(status.dataset.template, { n: shown.length, total: status.dataset.total });
  });
}

function initCopy(button) {
  if (!button || !navigator.clipboard) return;
  const status = document.querySelector('[data-copy-status]');
  button.hidden = false;
  let timer = 0;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = button.dataset.copied;
    } catch {
      status.textContent = button.dataset.failed;
    }
    clearTimeout(timer);
    timer = setTimeout(() => (status.textContent = ''), 5000);
  });
}

function initReveal() {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('is-pending');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  // Solo lo que todavía está bajo el pliegue se oculta para revelarse; nada visible parpadea.
  document.querySelectorAll('[data-reveal]').forEach((element) => {
    if (element.getBoundingClientRect().top > innerHeight) {
      element.classList.add('is-pending');
      observer.observe(element);
    }
  });
  // Un salto de ancla o la búsqueda en página nunca deben dejar contenido oculto.
  addEventListener('hashchange', () =>
    document.querySelectorAll('[data-reveal].is-pending').forEach((el) => el.classList.remove('is-pending')),
  );
}
