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

// Cinta de película de la sección Proyectos: un anillo cerrado de 7 fotogramas (heptágono) visto en perspectiva, inclinado
// en diagonal ascendente. Cada cara tiene un frente (el enlace) y un reverso decorativo; al girar, los
// reversos de la vuelta trasera se ven detrás de las caras delanteras, sin ocultar caras ni saltos de fase.
// Las caras son tangentes al círculo de radio R (apotema) con ancho exacto 2·R·tan(π/7), así se tocan por
// el borde y ninguna cara delantera se solapa con otra.
// Con movimiento reducido o sin JS queda la fila desplazable de CSS.
function initReel(root) {
  if (!root || reducedMotion.matches) return;
  const viewport = root.querySelector('[data-reel-viewport]');
  const ring = root.querySelector('.reel__ring');
  const cards = [...root.querySelectorAll('.reel__card')];
  const toggle = root.querySelector('[data-reel-toggle]');
  if (!viewport || !ring || !toggle || cards.length < 3) return;

  root.classList.add('is-film');
  toggle.hidden = false;

  const count = cards.length;
  const delta = (2 * Math.PI) / count;
  let pitch = 0;
  let loop = 0;
  let radius = 0;
  let speed = 0;
  let offset = 0;
  let last = 0;
  let frame = 0;
  let onScreen = true;
  let userPaused = false;
  let keyboardHold = false;

  function measure() {
    const vw = viewport.clientWidth;
    const narrow = vw < 640;
    // Ancho proyectado del anillo ≈ 2R + cara: ~600 px en escritorio; en móvil cabe en la pantalla.
    const span = narrow ? vw - 20 : Math.min(vw - 64, 600);
    const k = 2 * Math.tan(delta / 2);
    radius = span / (2 + k);
    const cell = radius * k;
    const cellH = cell * (narrow ? 1.6 : 1.05);
    pitch = radius * delta;
    loop = pitch * count; // = 2πR: trayectoria cerrada
    root.style.setProperty('--cell', `${cell.toFixed(1)}px`);
    root.style.setProperty('--cell-h', `${cellH.toFixed(1)}px`);
    speed = narrow ? 22 : 30; // px por segundo sobre la cinta
    const tilt = narrow ? 18 : 22;
    viewport.style.perspective = `${Math.round(radius * 5)}px`;
    ring.style.transform = `rotateZ(${-tilt}deg) rotateX(-24deg)`;
    viewport.style.blockSize = `${Math.round(cellH + span * Math.sin((tilt * Math.PI) / 180) * 0.8)}px`;
    render();
  }

  function render() {
    cards.forEach((card, i) => {
      const s = ((((i * pitch + offset) % loop) + loop) % loop) - loop / 2;
      const phi = s / radius;
      const facing = Math.cos(phi);
      // Trayectoria levemente elíptica (profundidad 0,88·R) y cara orientada a la tangente: abre la vuelta
      // como en perspectiva real sin inflar el volumen.
      const depth = radius * 0.88;
      const x = radius * Math.sin(phi);
      const z = depth * (facing - 1);
      const turn = Math.atan2(depth * Math.sin(phi), radius * facing);
      card.style.transform = `translate3d(${x.toFixed(2)}px, 0, ${z.toFixed(2)}px) rotateY(${turn.toFixed(4)}rad)`;
      // Luz direccional muy sutil desde la izquierda: las caras que la miran aclaran un poco.
      card.style.setProperty('--lit', Math.max(0, Math.cos(phi + 0.6)).toFixed(3));
      card.classList.toggle('is-back', facing < 0.05);
    });
  }

  const running = () => onScreen && !document.hidden && !userPaused && !keyboardHold;

  function tick(now) {
    frame = 0;
    if (!running()) {
      last = 0;
      return;
    }
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    offset = (offset + speed * dt) % loop;
    render();
    frame = requestAnimationFrame(tick);
  }

  function wake() {
    if (!frame && running()) frame = requestAnimationFrame(tick);
  }

  // Pausa accesible: el botón solo aparece al recibir foco de teclado.
  toggle.addEventListener('click', () => {
    userPaused = !userPaused;
    toggle.setAttribute('aria-pressed', String(userPaused));
    wake();
  });

  // El teclado detiene la cinta y lleva el fotograma enfocado al centro; el clic con ratón no la detiene.
  root.addEventListener('focusin', (event) => {
    const card = event.target.closest('.reel__card');
    if (!card || !event.target.matches(':focus-visible')) return;
    keyboardHold = true;
    offset = loop / 2 - cards.indexOf(card) * pitch;
    render();
  });
  root.addEventListener('focusout', (event) => {
    if (!event.relatedTarget || !event.relatedTarget.closest('.reel__card')) {
      keyboardHold = false;
      wake();
    }
  });

  new ResizeObserver(measure).observe(viewport);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    wake();
  }).observe(root);
  document.addEventListener('visibilitychange', wake);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      userPaused = true;
      toggle.setAttribute('aria-pressed', 'true');
    }
  });

  measure();
  wake();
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
