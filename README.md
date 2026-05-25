# Carnes La Volada — Landing Premium

Sitio demo para **Carnes La Volada**, un servicio gourmet de buffet de carnes asadas para bodas, cumpleaños, bautizos y eventos privados.

Landing page de una sola página (SPA estática) con experiencia visual cinematográfica estilo Webflow/Awwwards: smooth scroll, parallax, partículas de brasa, animaciones reveal, glassmorphism, y un sistema de iluminación atmosférica global.

🔗 **URL en producción:** https://carneslavolada.github.io/presentacion/

---

## Stack técnico

| Categoría | Tecnología |
|---|---|
| Build | Vite 5 |
| UI | React 18 |
| Styling | TailwindCSS 3 (tema custom) |
| Animaciones | Framer Motion 11 + GSAP 3 + ScrollTrigger |
| Smooth scroll | Lenis 1.1 |
| Iconos | React Icons 5 |
| Deploy | gh-pages (GitHub Pages) |

**Tipografías** (Google Fonts):
- `Bebas Neue` — display / titulares
- `Inter` — sans-serif para textos
- `Great Vibes` — script para detalles

---

## Características

### Diseño
- 13 secciones con flujo narrativo de conversión: Hero → Marquee → Experience → WhyUs → Process → Packages → Menu → Stats → Gallery → Testimonials → FAQ → FinalCTA → Contact → Footer
- Paleta cinematográfica: negros profundos (`ink`) + fuego (`flame-red/orange/gold/cream`)
- Tipografía editorial con `clamp()` para escalado fluido
- 100% responsive (mobile, tablet, desktop)

### Motion design
- Smooth scroll global con Lenis sincronizado a GSAP ScrollTrigger
- Mouse parallax con interpolación lerp
- Reveal palabra-por-palabra en el hero (GSAP `expo.out`)
- Parallax de scroll por sección (`useScroll` + `useTransform`)
- Animated counters con IntersectionObserver
- Timeline vertical con línea que se rellena con scroll
- Magnetic button (springs framer-motion)
- Ambient light global (mix-blend-mode screen + drifts asíncronos)
- Grano fílmico animado
- Partículas de brasas en canvas 2D
- Borde conic-gradient animado (`@property --angle`)
- Respeta `prefers-reduced-motion` y `(hover: none)`

### SEO / AEO / GEO
- Meta tags completos, OpenGraph 1200×630, Twitter Cards
- Canonical y hreflang (`es-MX`, `x-default`)
- JSON-LD `@graph` con 6 entidades schema.org: `Organization`, `LocalBusiness + FoodEstablishment`, `Service` con `hasOfferCatalog`, `WebSite`, `FAQPage`, `BreadcrumbList`
- `aggregateRating` 5.0 + 3 `Review` estructuradas
- Sección FAQ premium con microdatos `Question`/`Answer`, contenido siempre en DOM (rastreable sin JS)
- `robots.txt` con allowlist explícito para crawlers de IA: `GPTBot`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, `Applebot-Extended`, `CCBot`, etc.
- `sitemap.xml` con `xmlns:image` y `xmlns:xhtml/hreflang`
- `manifest.webmanifest` para soporte PWA-like
- Semántica HTML5: una sola `<h1>`, skip-link, `role="banner"`, `role="main"`, `aria-label`

### Performance
- Lazy-load de todas las secciones bajo el fold (`React.lazy` + `Suspense`)
- Animaciones 100% `transform` y `opacity` (GPU-accelerated)
- IntersectionObserver en lugar de listeners globales
- Spotlight con CSS vars (cero re-renders React)
- Bundle JS principal: ~148 kB gzip
- CSS: ~8.3 kB gzip
- Cada sección lazy < 2 kB gzip

---

## Estructura

```
presentacion/
├── public/
│   ├── 404.html              SPA fallback para GitHub Pages
│   ├── robots.txt            Allowlist para crawlers de IA
│   ├── sitemap.xml
│   └── manifest.webmanifest
├── src/
│   ├── assets/               Imágenes locales bundleadas por Vite
│   ├── components/
│   │   ├── AmbientLight.jsx     Capa atmosférica global (blend screen)
│   │   ├── Button.jsx           Botón magnético con sheen + bloom
│   │   ├── Embers.jsx           Partículas brasas en canvas 2D
│   │   ├── Marquee.jsx          Banner horizontal infinito
│   │   ├── Navbar.jsx           Flotante glass blur + menú móvil
│   │   ├── ScrollProgress.jsx   Barra superior de progreso
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   └── site.js           Único punto de edición de contenido
│   ├── hooks/
│   │   ├── useCountUp.js
│   │   ├── useLenis.js          Lenis + GSAP ScrollTrigger sync
│   │   ├── useMouseParallax.js
│   │   └── useReveal.js
│   ├── sections/             Hero, Experience, WhyUs, Process,
│   │                         Packages, Menu, Stats, Gallery,
│   │                         Testimonials, FAQ, FinalCTA,
│   │                         Contact, Footer
│   ├── styles/
│   │   └── index.css         Tailwind + utilidades premium custom
│   ├── App.jsx
│   └── main.jsx
├── index.html                Meta tags + JSON-LD @graph
├── tailwind.config.js        Tema custom (paleta, fonts, shadows, anims)
├── vite.config.js            base: '/presentacion/'
└── package.json
```

---

## Empezar

### Requisitos
- Node.js 18+
- npm 9+

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

Abre http://localhost:5173/presentacion/

### Build de producción

```bash
npm run build       # genera /dist
npm run preview     # sirve el build local en :4173
```

---

## Deploy a GitHub Pages

El repo debe llamarse `presentacion` bajo la organización/usuario `carneslavolada`.

### Opción A — `gh-pages` (incluido)

```bash
npm run build
npm run deploy
```

Luego en GitHub → **Settings → Pages** → Source: `gh-pages` branch, root.

### Opción B — GitHub Actions

Crea `.github/workflows/deploy.yml` que haga `npm ci && npm run build` y publique `dist/` con `actions/deploy-pages`.

> El `base: '/presentacion/'` en [vite.config.js](vite.config.js) garantiza que assets y rutas resuelvan correctamente bajo `https://carneslavolada.github.io/presentacion/`.

---

## Personalización

### Editar contenido

**Todo el contenido del sitio está centralizado en [src/data/site.js](src/data/site.js):**

- `brand` — nombre, teléfono, email, WhatsApp, redes sociales
- `navLinks` — enlaces del menú
- `heroBadges` / `marqueeItems` — chips y banner
- `story` — capítulos editoriales (Experience)
- `differentiators` — cards de WhyUs
- `processSteps` — pasos del Process
- `packages` — los 2 buffets (Clásica / Especial)
- `menu` — carta de cortes
- `statsBig` — métricas con counters
- `testimonials` — reseñas
- `faqs` — preguntas frecuentes
- `gallery` / `heroImage` / `heroAccent` — URLs de imágenes

Cambiar cualquier valor recompila automáticamente con HMR.

### Reemplazar imágenes

**Locales (logo, buffets):** sustituye los archivos en [src/assets/](src/assets/). Vite genera nuevos hashes en build.

**Hero, galería, story, testimonios:** son URLs externas de Unsplash. Edita las URLs en `site.js` o, mejor, mueve las imágenes a `src/assets/`, impórtalas en `site.js` y reemplaza las URLs por las importaciones.

### Sincronizar FAQ con el JSON-LD

Las preguntas/respuestas viven en dos lugares para máxima compatibilidad con crawlers:

1. [src/data/site.js](src/data/site.js) → `faqs` (UI)
2. [index.html](index.html) → bloque `FAQPage` dentro del JSON-LD (SEO/AEO)

**Si añades o modificas FAQs, actualiza ambos** para que las IAs lean lo mismo que el usuario.

### Colores y tema

La paleta y los tokens visuales viven en [tailwind.config.js](tailwind.config.js):
- `ink.*` — negros (fondo)
- `ember.*` — escala completa de fuego
- `flame.red/orange/gold/cream` — acentos clave
- `bg-fire-grad` / `bg-fire-radial` — gradientes
- `letterSpacing.cinema` / `wider2`
- `animation` + `keyframes` — animaciones globales

Utilidades adicionales en [src/styles/index.css](src/styles/index.css): `glass`, `glass-strong`, `border-fire`, `text-gradient-fire`, `text-outline`, `haze-bottom`, `bloom-warm`, `animate-breath`, `animate-drift-{a,b,c}`, `grain`, `vignette`.

---

## Verificar SEO / structured data

Después de hacer deploy:

```bash
# Google Rich Results Test
https://search.google.com/test/rich-results?url=https://carneslavolada.github.io/presentacion/

# Schema.org validator
https://validator.schema.org/

# OpenGraph debugger
https://www.opengraph.xyz/

# Lighthouse local
npx lighthouse https://carneslavolada.github.io/presentacion/ --view
```

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Servir el build local |
| `npm run deploy` | Publicar `dist/` en branch `gh-pages` |

---

## Notas

- El sitio respeta `prefers-reduced-motion` (desactiva animaciones).
- El mouse parallax y el magnetismo de botones se desactivan automáticamente en dispositivos táctiles (`(hover: none)`).
- Datos como teléfono, WhatsApp y URLs sociales en [src/data/site.js](src/data/site.js) son **placeholders** — reemplázalos antes de publicar oficialmente.
- Imágenes de Unsplash son **temporales** para la demo — pueden caducar o cambiar; ideal sustituirlas por fotografía propia del negocio.

---

## Licencia

Proyecto demo. Marca "Carnes La Volada" reservada para uso del cliente final.
