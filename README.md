# Aadeet Pataliya — Portfolio & Interactive Résumé

A dark editorial personal portfolio and interactive résumé website built for **Aadeet Pataliya** ([aadeetpataliya.com](https://aadeetpataliya.com)). It showcases selected software engineering and digital design projects, an interactive résumé modal, a project brief contact form, and a retro-futuristic tactile hardware command console with synthesized Web Audio FX and animated CRT radar scopes.

---

## Features

- **Editorial Portfolio & Hero (`index.html`)** — Responsive typographic layout with a live real-time local clock & timezone indicator, mobile navigation drawer, and quick résumé modal.
- **Filterable Project Archive (`projects.html`)** — Dedicated archive of 6 projects (*KYROS AI*, *NOIRI*, *DELANE*, *SONI ARCHIVE*, *PINE VALLEY*, *YUMIKO*) with category filters (`All`, `Full-Stack`, `Interaction & Web`, `AI & Systems`) and detailed Case Study modals (overview, challenge, solution, tech stack).
- **Interactive Tactile Command Console & Floating Dock (`js/app.js`)** — Analog-inspired control deck featuring:
  - Mechanical keycaps with Web Audio API synthesized click/thock acoustics and audio mute toggle.
  - Animated HTML5 Canvas CRT phosphor radar scopes with interactive sonar ping pulses.
  - Quick-action shortcuts for GitHub, Email copy, Contact scroll, Call booking modal, X/Twitter, Instagram, Dribbble, and Behance.
- **Project Brief & Contact Section (`#contact`)** — Interactive project-type and budget selector chips, brief submission feedback, and one-click clipboard email copy.
- **Legal & Error Pages** — Custom `404.html`, `privacy.html`, and `terms.html` styled consistently with the main site.
- **Automated GitHub Pages Deployment (`.github/workflows/deploy.yml`)** — Builds and publishes the production bundle (`dist/`) with `CNAME` automatically on every push to `main`.

---

## Tech Stack

- **Frontend:** Semantic HTML5, Vanilla CSS3 (`css/style.css`), Vanilla ES6+ JavaScript (`js/app.js`)
- **Tooling & Bundler:** Webpack 5 (`webpack-dev-server`, `html-webpack-plugin`, `copy-webpack-plugin`, `webpack-merge`)
- **Hosting / CI:** GitHub Pages & GitHub Actions

---

## Project Structure

```text
.
├── .github/workflows/
│   └── deploy.yml          # GitHub Actions CI/CD workflow for GitHub Pages
├── css/
│   └── style.css           # Global design system, layout, console & responsive styles
├── img/
│   └── project-showcase.svg # Fallback showcase graphic
├── js/
│   └── app.js              # Clock, filters, modals, contact form, radar & Web Audio engine
├── index.html              # Main portfolio landing page
├── projects.html           # Full filterable project archive
├── privacy.html            # Privacy Policy page
├── terms.html              # Terms & Conditions page
├── 404.html                # Custom 404 Not Found page
├── CNAME                   # Custom domain configuration (aadeetpataliya.com)
├── site.webmanifest        # Web app manifest
├── robots.txt              # Search crawler directives
├── webpack.common.js       # Shared Webpack entry/output config
├── webpack.config.dev.js   # Development server config (live reload & HMR)
├── webpack.config.prod.js  # Production build config (outputs to dist/)
└── package.json            # Project metadata, scripts, and dev dependencies
```

---

## Getting Started Locally

### Prerequisites

- **Node.js** (v18 or v20 recommended) and **npm**

### Installation & Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/aadeetpataliya/Portfolio--Resume-.git
   cd "Portfolio--Resume-"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server (with live reload):**
   ```bash
   npm start
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```
   This generates the optimized static site in the `dist/` directory.

---

## Deployment

Every push to the `main` branch triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which runs `npm ci`, `npm run build`, and deploys `dist/` to GitHub Pages.

- **Repository:** [github.com/aadeetpataliya/Portfolio--Resume-](https://github.com/aadeetpataliya/Portfolio--Resume-)
- **Live Domain:** [aadeetpataliya.com](https://aadeetpataliya.com)

---

## Contact

- **Author:** Aadeet Pataliya
- **Email:** [aadeetpataliyab@gmail.com](mailto:aadeetpataliyab@gmail.com)
- **GitHub:** [@aadeetpataliya](https://github.com/aadeetpataliya)
- **LinkedIn:** [Aadeet Pataliya](https://www.linkedin.com/in/aadeet-pataliya-198976343/)
- **X (Twitter):** [@AadeetPataliya](https://x.com/AadeetPataliya)
