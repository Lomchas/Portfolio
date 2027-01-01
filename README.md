# 🚀 Daniel Losada — Full-Stack Portfolio

[Portafolio](https://portfolio-daniellosada.vercel.app/web-portfolio) · [Hoja de vida](https://portfolio-daniellosada.vercel.app/cv) · [Código del sitio](https://github.com/Lomchas/Portfolio) · [Proyectos](https://github.com/Lomchas/portfolio-fullstack-ia) · [CRM](https://portfolio-fullstack-ia.vercel.app/)

> 👨‍💻 Modern, animated, 3D-feel portfolio built with **Vue 3 + Vite + Sass**. Features dark/light themes, an animated starfield background, AI integrations section and a fully responsive design.

![Home](docs/screenshots/home.png)

## Catálogo técnico / Technical catalog

- [All eight cases](https://portfolio-daniellosada.vercel.app/web-portfolio)
- Share a specific project: `/web-portfolio?area=backend&project=reconix` (replace category and slug as appropriate).
- Filter by area or search by project name and technology. Existing CV links such as `?area=mobile` remain supported.
- Each case identifies the workflow, verifiable output, pilot limitations, sample data, project source and case guide. These are demonstrators, not evidence of corporate deployment.

Local verification (Node 22+):

```sh
npm ci
node --test tests/*.test.mjs
npm run build
```

Optional browser smoke test (Playwright and Chromium installed locally): `node tests/catalog-browser.mjs`.
Set `CHROMIUM_PATH` only when using a custom browser executable. For an isolated Playwright install use `npx playwright install chromium --only-shell` after installing Playwright in your local test environment; this is not required for the build.

### Source and release references

Production source links default to the project repository's `main`; its eight demo
paths and case guide exist on that branch. An isolated preview build may set
`VITE_PORTFOLIO_SOURCE_REF=dot/portfolio-integrated-20261230` to inspect the candidate
source and guide, but the demo URLs remain the existing published URLs (not the
candidate deployment). Do not set the variable in production to advertise the
candidate unless separately verified. Once the candidate is approved, merged and
the demo deployment is verified, keep/reset the source reference to `main`.
Preview settings do not launch or deploy either repository.

V6 release gate: promote this site candidate only after the suite's public
`/lab/operaciones/index.html` guide is deployed and verified. Until then,
this site change remains pending publication.

The contact form sends only name, email and message to the existing API. It does
not log or globally retain the payload, and avoids rendering raw API errors.
The backend was not changed or contacted during testing; server-side validation,
spam controls, delivery semantics and data retention require backend-owner review.

## 📖 Table of Contents
- [✨ Features](#-features)
- [🖼️ Screenshots](#️-screenshots)
- [🧠 Tech Stack](#-tech-stack)
- [💪 Skills](#-skills)
- [🧰 Experience](#-experience)
- [📞 Contact](#-contact)

## ✨ Features
- 🌗 **Dark / Light theme** — persistent, system-aware, smooth transitions
- 🌌 **Animated 3D starfield background** (canvas particle projection) + aurora orbs
- 🃏 **3D tilt profile card** that follows the mouse (Home hero)
- 📊 **Skill level system** — 5-dot levels with honest labels (Expert, Advanced…) instead of fake percentages
- 🙋 **Modern About-Me** — photo with rotating gradient ring, tech chips, dynamic skill-area cards
- 🧠 **AI Integrations module** — prompting, apps & API integrations, generative content and automations (proven experience at **Renault Sofasa Colombia**)
- 📄 **CV viewer** — macOS-style document frame, fullscreen mode, quick download
- ✉️ **Modern contact experience** — availability badge, copy-email button, floating labels, live validation, CSS spinner
- 📱 **Fully responsive** — dedicated layouts for tablet and mobile with a compact burger menu
- ⚡ Lazy-loaded routes, `prefers-reduced-motion` support, no external UI libraries

## 🖼️ Screenshots

| Home (3D hero + skills) | About Me |
|---|---|
| ![Home](docs/screenshots/home.png) | ![About Me](docs/screenshots/about-me.png) |

| AI Integrations | Contact Me |
|---|---|
| ![AI Integrations](docs/screenshots/ai-integrations.png) | ![Contact Me](docs/screenshots/contact-me.png) |

| CV Viewer |
|---|
| ![CV](docs/screenshots/cv.png) |

## 🧠 Tech Stack
- **Framework**: Vue 3 (Composition API, `<script setup>`)
- **Bundler**: Vite 7
- **Styling**: Sass (SCSS), CSS custom properties design tokens, glassmorphism
- **Routing**: Vue Router 4 (lazy routes + page transitions)
- **HTTP**: Axios
- **Icons & assets**: devicon CDN, custom illustrations
- **Deploy**: Vercel — [Live demo](https://portfolio-daniellosada.vercel.app/)

## 💪 Skills
- **Frontend**: HTML, CSS/SCSS, JavaScript, Vue.js, React.js, Tailwind, Bootstrap
- **Backend**: Node.js, Express.js, Python, PHP, C#
- **Databases**: MySQL, MongoDB, SQL Server
- **AI**: LLM prompting, OpenAI/Gemini API integrations, process automation
- **DevOps**: Git, Vercel, Railway, Google Cloud, Azure

## 🧰 Experience
- **ATHMOS SAS** — Front-end Developer (2022)
- **Renault Sofasa Colombia** — AI-driven process automation experience (administrative & industrial)

## 📞 Contact
- Email: **daniellosada17@gmail.com**
- LinkedIn: [Daniel Losada](https://www.linkedin.com/in/daniel-losada17/)
- GitHub: [Lomchas](https://github.com/Lomchas)
- Website: [portfolio-daniellosada.vercel.app](https://portfolio-daniellosada.vercel.app/)

---

Thank you for visiting! If you have any questions or would like to discuss an opportunity, feel free to reach out. 🚀

---

# 🇪🇸 Español

# 🚀 Portafolio Full-Stack — Daniel Losada

> 👨‍💻 Portafolio moderno y animado construido con **Vue 3 + Vite + Sass**: temas claro/oscuro, fondo de estrellas 3D, módulo de integraciones con IA y diseño 100% responsivo.

![Home](docs/screenshots/home.png)

## ✨ Características
- 🌗 **Tema claro / oscuro** persistente, con detección del sistema
- 🌌 **Fondo de estrellas 3D animado** (proyección de partículas en canvas) + orbes aurora
- 🃏 **Tarjeta de perfil con tilt 3D** que sigue al ratón
- 📊 **Sistema de niveles de skills** — 5 puntos + etiquetas honestas (Expert, Advanced…) en lugar de porcentajes falsos
- 🙋 **About-Me moderno** — foto con anillo giratorio, chips de tecnologías y tarjetas por área
- 🧠 **Módulo de Integraciones con IA** — prompting, integración con apps/APIs, contenido generativo y automatizaciones (experiencia comprobable en **Renault Sofasa Colombia**)
- 📄 **Visor de CV** con marco tipo documento, pantalla completa y descarga rápida
- ✉️ **Contacto moderno** — badge de disponibilidad, copiar email, labels flotantes y validación en vivo
- 📱 **Totalmente responsivo** con menú hamburguesa compacto

## 🖼️ Capturas
Ver sección [Screenshots](#️-screenshots) arriba.

## 📞 Contacto
- Email: **daniellosada17@gmail.com**
- LinkedIn: [Daniel Losada](https://www.linkedin.com/in/daniel-losada17/)
- GitHub: [Lomchas](https://github.com/Lomchas)
- Sitio web: [portfolio-daniellosada.vercel.app](https://portfolio-daniellosada.vercel.app/)

¡Gracias por visitar mi portafolio! 🚀

## Automation hub: personal vs commercial builds

The default `npm run build` produces the educational/personal portfolio at `dist`:
fictional examples, local calculator and summary, **no solicitation or sales-contact
handoff on the automation page**. Vercel Hobby remains this personal mode.

For an independently approved commercial host (for example, a commercial-use
eligible Netlify Free account with hard limits), use `npm run build:commercial`.
This explicit command selects Vite's `commercial` mode and sets
`VITE_COMMERCIAL_MODE=true`, producing **dist-commercial**; default Vite builds
cannot activate this UI solely from the flag. This project rejects commercial
mode in Vercel's environment. Commercial contact uses an explicitly reviewed
mailto draft; the legacy contact form does not POST in commercial mode.
Neither mode stores assessment input, sends it to a server, uses analytics or
automatically sends a message. Existing public profile data may still be loaded.
The calculator is illustrative capacity, not a quote, ROI or guaranteed savings.

Deployment checklist (only after owner approves host):
- Confirm commercial-use eligibility, free hard quota and no paid auto-recharge.
- Confirm the actual HTTPS public origin; then supply `VITE_SITE_ORIGIN` to the
  commercial build (e.g. via host environment settings, **not** a guessed URL).
  Without this value the commercial artifact removes canonical/OG URL and sitemap,
  disallows crawling, and is only a review artifact.
- Netlify build command: `npm run build:commercial`; publish directory:
  `dist-commercial`. The Vercel production build command stays `npm run build`.
  `public/_redirects` supports deep SPA routes; `public/_headers` includes basic
  security headers. No account, billing, API key or deployment is created here.
- The suite’s V7 documentation is published and verified. Links are enabled by
  default in both builds. Set `VITE_SUITE_DOCS_READY=false` only to temporarily
  hide them if a rollback makes the V7 guides unavailable; V6 cases remain.
- Verify directly in the deployed commercial origin: home, /ai-integrations,
  /contact-me (no POST), /cv, /web-portfolio, calculator & mailto draft.
  Do not send a real test message. Confirm consent and privacy practices before
  using any new contact or analytics integration.

Tests: `node --test tests/*.test.mjs`, default and commercial builds, `npm audit`.

Optional browser smoke (both builds required): `node tests/commercial-browser.mjs`.
Install Playwright in your local test environment, or use an existing installation;
set `CHROMIUM_PATH` if using a custom browser executable and `SCREENSHOT_DIR`
to an existing folder to save screenshots. The smoke runs each built variant
at 1366×900 and 390×844, tests the assessment, editable calculator, TXT download,
reviewed draft, reset and contact-form gate, and aborts external requests so no
messages are sent and profile-backend outages cannot affect the hub test.
