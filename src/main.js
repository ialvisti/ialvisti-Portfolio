// Mejoras progresivas. Sin este script la página conserva todo el contenido:
// la cinta queda como fila desplazable, el menú es un popover nativo y
// el panel de trazas y el filtro funcionan con radios y :has().

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key]);

initMenu();
initReel(document.querySelector('[data-reel]'));
initTrace(document.querySelector('[data-trace]'));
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

function initReel(root) {
  if (!root) return;
  const viewport = root.querySelector('[data-reel-viewport]');
  const ring = root.querySelector('.reel__ring');
  const cards = [...root.querySelectorAll('.reel__card')];
  const controls = document.querySelector('[data-reel-controls]');
  if (!viewport || !ring || !controls || cards.length < 3) return;

  // El anillo tiene el doble de posiciones que proyectos para que la cinta se vea llena.
  // Las copias son decorativas: inertes y fuera del árbol de accesibilidad.
  const count = cards.length;
  const clones = cards.map((card, i) => {
    const clone = card.cloneNode(true);
    clone.style.setProperty('--i', count + i);
    clone.setAttribute('aria-hidden', 'true');
    clone.inert = true;
    clone.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    ring.append(clone);
    return clone;
  });
  const slots = [...cards, ...clones];
  const step = 360 / slots.length;
  root.style.setProperty('--step', `${step}deg`);
  const speed = 9; // grados por segundo: una vuelta cada 40 s
  const maxTravel = 720; // la rotación automática se detiene sola tras dos vueltas
  const position = controls.querySelector('[data-reel-position]');
  const current = controls.querySelector('[data-reel-current]');
  const live = controls.querySelector('[data-reel-live]');
  const toggle = controls.querySelector('[data-reel-toggle]');
  const toggleLabel = controls.querySelector('[data-reel-toggle-label]');
  const bars = [...controls.querySelectorAll('.reel__progress span')];

  let angle = 0;
  let target = null;
  let playing = !reducedMotion.matches;
  let travelled = 0;
  let hovering = false;
  let focused = false;
  let onScreen = true;
  let active = -1;
  let frame = 0;
  let last = 0;
  let drag = null;
  let suppressClick = false;

  root.classList.add('is-3d');
  controls.hidden = false;

  const wrap = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;
  const autoRunning = () => playing && !hovering && !focused && !drag && onScreen && !document.hidden;

  function render() {
    root.style.setProperty('--angle', `${angle}deg`);
    slots.forEach((card, i) => {
      const facing = Math.cos((wrap(i * step - angle) * Math.PI) / 180);
      card.classList.toggle('is-back', facing < 0.25);
    });
    const index = (((Math.round(angle / step) % count) + count) % count);
    if (index !== active) {
      active = index;
      position.textContent = fill(position.dataset.template, { n: index + 1, total: count });
      current.textContent = cards[index].dataset.name;
      bars.forEach((bar, i) => bar.classList.toggle('is-active', i === index));
    }
  }

  function setPlaying(value) {
    playing = value;
    if (value && travelled >= maxTravel) travelled = 0;
    controls.dataset.state = value ? 'playing' : 'paused';
    toggleLabel.textContent = value ? toggle.dataset.labelPause : toggle.dataset.labelPlay;
    wake();
  }

  function tick(now) {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    if (target !== null) {
      const diff = target - angle;
      if (Math.abs(diff) < 0.05 || reducedMotion.matches) {
        angle = target;
        target = null;
      } else {
        angle += diff * Math.min(1, dt * 7);
      }
    } else if (autoRunning()) {
      angle += speed * dt;
      travelled += speed * dt;
      if (travelled >= maxTravel) setPlaying(false);
    }
    render();
    if (target !== null || autoRunning()) frame = requestAnimationFrame(tick);
    else last = 0;
  }

  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function goTo(index, announce = false) {
    const base = index * step;
    target = base + Math.round((angle - base) / 360) * 360;
    if (reducedMotion.matches) {
      angle = target;
      target = null;
      render();
    } else {
      wake();
    }
    if (announce) {
      const n = ((index % count) + count) % count;
      live.textContent = `${fill(position.dataset.template, { n: n + 1, total: count })}: ${cards[n].dataset.name}`;
    }
  }

  const nearest = () => Math.round(angle / step);

  controls.querySelector('[data-reel-prev]').addEventListener('click', () => {
    setPlaying(false);
    goTo(nearest() - 1, true);
  });
  controls.querySelector('[data-reel-next]').addEventListener('click', () => {
    setPlaying(false);
    goTo(nearest() + 1, true);
  });
  toggle.addEventListener('click', () => setPlaying(!playing));

  // Pausa al pasar el puntero o al enfocar; la tarjeta enfocada gira al frente.
  viewport.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') hovering = true;
  });
  viewport.addEventListener('pointerleave', () => {
    hovering = false;
    wake();
  });
  root.addEventListener('focusin', (event) => {
    focused = true;
    const card = event.target.closest('.reel__card');
    if (card) goTo(cards.indexOf(card));
  });
  root.addEventListener('focusout', (event) => {
    if (!root.contains(event.relatedTarget)) {
      focused = false;
      wake();
    }
  });

  // Arrastre horizontal. touch-action: pan-y deja el scroll vertical al navegador.
  viewport.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    drag = { x: event.clientX, start: angle, moved: false, id: event.pointerId };
    target = null;
  });
  viewport.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add('is-dragging');
    }
    if (drag.moved) {
      angle = drag.start - dx * (180 / Math.max(viewport.clientWidth, 320));
      render();
    }
  });
  const endDrag = (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    if (drag.moved) {
      suppressClick = true;
      viewport.classList.remove('is-dragging');
      goTo(nearest(), true);
    }
    drag = null;
    wake();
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
    wake();
  }).observe(root);
  document.addEventListener('visibilitychange', wake);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) setPlaying(false);
  });

  setPlaying(playing);
  render();
}

function initTrace(figure) {
  if (!figure) return;
  const status = figure.querySelector('[data-trace-status]');
  figure.addEventListener('change', () => {
    const q = figure.querySelector('input[name="trace-q"]:checked')?.value;
    const s = figure.querySelector('input[name="trace-step"]:checked')?.value;
    const panel = figure.querySelector(`.trace__panel[data-q="${q}"][data-step="${s}"]`);
    if (panel && status) status.textContent = panel.dataset.announce;
  });
}

function initFilter(status) {
  if (!status) return;
  const section = status.closest('section');
  const items = [...section.querySelectorAll('.project')];
  const hasSupport = CSS.supports('selector(:has(*))');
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
