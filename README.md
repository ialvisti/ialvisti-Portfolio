# Portafolio de Iván Alvis

Sitio estático de Iván Alvis Tijaro, ingeniero de IA y líder técnico en Medellín, Colombia.
Español en `/` e inglés en `/en/`, ambos prerenderizados como HTML semántico desde los mismos datos.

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
- `vite.config.js`: plugin que sustituye el marcador de `index.html` y `en/index.html` por la página generada, y emite `sitemap.xml` y `robots.txt`.
- `src/styles/main.css`: tokens y estilos.
- `src/main.js`: mejoras progresivas (cinta 3D del hero, menú, anuncios accesibles, copiar correo, revelados).
- `src/assets/`: fuentes autoalojadas (licencias OFL incluidas) y capturas públicas de Citoo y Knowledge Desk.

Sin JavaScript la página conserva todo el contenido: la cinta del hero es una fila desplazable,
el menú usa popover nativo y el panel de trazas y el filtro funcionan con radios y `:has()`.
Con `prefers-reduced-motion` la cinta no gira sola y se maneja con los botones o arrastrando.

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
