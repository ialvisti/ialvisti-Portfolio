# Portafolio de Iván Alvis

Sitio estático de Iván Alvis Tijaro, ingeniero de IA y líder técnico en Medellín, Colombia.
Inglés en `/` y español en `/es/`, ambos prerenderizados como HTML semántico desde los mismos datos.
`/en/` es una redirección estática a `/` (con `noindex` y canonical a la raíz) para enlaces antiguos.
La cabecera incluye un selector de idioma con `<details>` nativo que funciona sin JavaScript.

URL prevista: https://ivan-alvis-portfolio.onrender.com/

## Comandos

Requiere Node 20.19 o superior.

```sh
npm ci          # instala dependencias (solo Vite)
npm run dev     # servidor de desarrollo
npm run build   # genera dist/
npm run preview # sirve dist/ en local
```

## Estructura

- `src/content/site.js`: datos sin idioma (enlaces, orden de proyectos, imágenes).
- `src/content/es.js` y `src/content/en.js`: textos de cada idioma, con la misma forma.
- `src/render/page.js`: plantilla única que genera cada página.
- `vite.config.js`: plugin que sustituye el marcador de `index.html` (inglés) y `es/index.html` (español) por la página generada, y emite `sitemap.xml` y `robots.txt`.
- `src/styles/main.css`: tokens y estilos.
- `src/main.js`: mejoras progresivas (cinta 3D de proyectos, menú, anuncios accesibles, copiar correo, revelados).
- `src/assets/hero/ivan-alvis.webp`: retrato propio aportado por el dueño del sitio, sin retoque, en WebP (calidad 94).
  Solo se quitó una franja de 10 px del borde izquierdo con un punto de interfaz de la captura original.
  `.hero__photo-frame` le da la forma asimétrica con `clip-path` y lo encuadra con `object-fit`/`object-position`.
- `src/assets/`: fuentes autoalojadas (licencias OFL incluidas).
- `src/assets/stack/`: logos SVG de la sección de stack, de Devicon (MIT) y Simple Icons (CC0).
  Procedencia exacta en `src/assets/stack/SOURCES.md` y licencias junto a los archivos.
  Las marcas pertenecen a sus dueños y solo identifican tecnologías usadas.

Sin JavaScript la página conserva todo el contenido: la cinta de proyectos es una fila desplazable,
el menú usa popover nativo y el filtro de proyectos funciona con radios y `:has()`.
Con `prefers-reduced-motion` la cinta queda como una fila desplazable. Al navegar con teclado, el control para pausar aparece al recibir el foco.

Para cambiar el dominio de canonical, hreflang y sitemap, define `SITE_URL` al construir.

## Despliegue en Render

Static Site sin backend ni secretos:

- Build command: `npm ci && npm run build`
- Publish directory: `dist`

## Referencias de diseño y proceso

- Hallmark: https://github.com/Nutlope/hallmark (criterios de diseño y revisión).
- Modern Web Guidance de Chrome: https://developer.chrome.com/docs/modern-web-guidance (accesibilidad, navegación, `details`, movimiento y fuentes).

Ninguno de los dos se incluye como dependencia.

Código fuente: https://github.com/ialvisti/ialvisti-Portfolio
