# AVMSmiles — Dental Wellness Platform

**India's Future of Dentistry · Cloud & AI Powered DSO Network**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-EF0082?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=flat-square)](./LICENSE)

A premium, Web3-level dental franchise marketing website for **AVMSmiles Dental Wellness** — owned by Dr. A. Velumani (Founder of Thyrocare) and promoted by Dr. Kunal Shet & Dr. Riddhi Rathi Shet, India's highest-rated dental professionals with 500+ clinics across 50+ cities.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Pages and Routes](#pages-and-routes)
- [Design System](#design-system)
- [Architecture](#architecture)
- [Docker Deployment](#docker-deployment)
- [Cloud Deployment](#cloud-deployment)
- [Clinic Data Pipeline](#clinic-data-pipeline)
- [SEO and Performance](#seo-and-performance)
- [Security](#security)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

AVMSmiles is a full-stack marketing and lead-generation platform for a dental franchise network. The site serves four distinct user groups simultaneously.

| User Type | Goal | Key Page |
| --- | --- | --- |
| Patients | Find a clinic, book an appointment | Home, Clinics, Services, Contact |
| Franchise Investors | Learn about and apply for a franchise | Franchise |
| Dental Professionals | Find career opportunities | Career |
| Business Partners | Understand the DSO model | About |

The UI is built to a **Web3 aesthetic** — dark backgrounds, neon accents, glassmorphism, animated particles, and real-time-style data panels — to project technical sophistication and differentiate AVMSmiles from traditional dental brands.

---

## Features

### Hero and Visual Experience

- **Parallax hero** — background image scrolls at a different rate than content
- **Floating ambient orbs** — animated red, blue, and neon colour spheres blurred behind content
- **60-particle dot field** — subtle floating particles animating across the viewport
- **Cyber grid overlay** — fine grid line pattern adds futuristic depth
- **Animated stat counters** — 200+ Clinics, 15+ Cities, 50K+ Patients count up on page load
- **Glassmorphic Network Status panel** — dark frosted panel with active indicator and four-quadrant stats
- **Animated scroll indicator** — pulsing vertical line at the bottom of the hero
- **Live Network badge** — pulsing primary-red dot with monospace label

### Content Sections

- **Metrics Ticker** — dark marquee bar cycling through key performance stats (ISO 9001, AI Planning, Patient Satisfaction)
- **About Section** — vision, mission, core values with three-column editorial image grid
- **Services Grid** — 6-card treatment showcase with hover grayscale-to-colour transitions
- **Testimonials Carousel** — Swiper.js powered auto-playing patient review slider
- **Franchise Section** — split layout with benefit list and embedded enquiry form
- **Career Section** — benefits grid plus in-page resume upload form
- **FAQ Accordion** — viewport-aware, auto-opens as user scrolls through
- **Contact Section** — dark full-bleed form with service type selector and terms checkbox
- **Directors Section** — profile card grid with hover colour-reveal effect

### Clinic Finder

- **Geolocation-aware** — requests browser location and sorts clinics by proximity
- **Multi-level filter** — Country, State, Taluk cascading dropdowns
- **Live search** — instant filter by city name or address string
- **Directions integration** — each clinic card links directly to a Google Maps search
- **Open/Closed status** — computed from actual opening hours, shown per clinic card
- **Distance badge** — shows distance in KM and highlights the closest clinic

### Technical

- Per-page meta tags via `react-helmet-async`
- Animated page transitions with `AnimatePresence`
- Custom cursor component (desktop)
- Loading screen with completion callback
- Floating franchise CTA button (desktop only)
- Consultation modal overlay

### Content Protection

- Right-click context menu disabled
- Text selection disabled site-wide
- `Ctrl+A`, `Ctrl+C`, `Ctrl+U`, `Ctrl+S`, `Ctrl+P`, `F12` keyboard shortcuts blocked
- Image drag-and-drop prevented

---

## Tech Stack

| Layer | Technology | Version | Purpose |
| --- | --- | --- | --- |
| UI Framework | React | 19 | Component model and rendering |
| Language | TypeScript | ~5.8 | Type safety across codebase |
| Build Tool | Vite | 6 | Dev server, HMR, production bundling |
| Styling | TailwindCSS | v4 | Utility-first CSS with custom tokens |
| CSS Plugin | @tailwindcss/vite | 4 | TailwindCSS v4 Vite integration |
| Animations | Framer Motion (motion/react) | 12 | Page transitions, scroll animations |
| Routing | React Router DOM | v7 | Client-side SPA routing |
| Icons | Lucide React | latest | Consistent icon set |
| Carousel | Swiper.js | 12 | Testimonials slider |
| SEO | react-helmet-async | 2 | Dynamic head management |
| AI | @google/genai | 1.29 | Google Gemini API integration |
| Utilities | clsx + tailwind-merge | latest | Conditional class composition |
| Server (prod) | Nginx | alpine | Static file serving with SPA fallback |
| Container | Docker | multi-stage | Build + production image |

---

## Project Structure

```text
avm-smiles/
├── public/                         # Static public assets
├── src/
│   ├── components/
│   │   ├── AllSections.tsx         # Testimonials, Franchise, Career, Clinics, Mentors
│   │   ├── Sections.tsx            # About, ServicesGrid, Contact, FAQ sections
│   │   ├── TreatmentsSection.tsx   # Full dental treatments listing (used on /services)
│   │   ├── Navbar.tsx              # Top navigation bar with mobile menu
│   │   ├── Footer.tsx              # Site footer with links
│   │   ├── SEO.tsx                 # Per-page meta tag component
│   │   └── ui.tsx                  # Button, SectionHeading, CustomCursor, LoadingScreen
│   ├── data/
│   │   └── clinics.json            # Structured clinic data (from parse_clinics.cjs)
│   ├── lib/
│   │   └── utils.ts                # cn() utility for merging Tailwind classes
│   ├── pages/
│   │   ├── Home.tsx                # / — Hero, Metrics, About, Services, Testimonials…
│   │   ├── About.tsx               # /about
│   │   ├── Services.tsx            # /services
│   │   ├── Franchise.tsx           # /franchise
│   │   ├── Career.tsx              # /career
│   │   ├── Clinics.tsx             # /clinics
│   │   ├── Contact.tsx             # /contact
│   │   └── NotFound.tsx            # * (404 fallback)
│   ├── App.tsx                     # Root: Router, Layout, AnimatedRoutes, Modal, Cursor
│   ├── index.css                   # Global styles, Tailwind @theme tokens, utilities
│   └── main.tsx                    # ReactDOM.createRoot entry point
├── dist/                           # Vite production build output
│   ├── index.html
│   ├── robots.txt
│   └── sitemap.xml
├── .env.example                    # Environment variable template
├── .npmrc                          # npm config (legacy-peer-deps=true for React 19 compat)
├── .gitignore
├── .dockerignore
├── Dockerfile                      # Multi-stage: node:18-alpine build → nginx:alpine serve
├── docker-compose.yml              # One-command local production stack
├── nginx.conf                      # Nginx config: gzip, SPA fallback, cache headers
├── clinics_raw.txt                 # Raw clinic data source
├── parse_clinics.cjs               # Script: clinics_raw.txt → src/data/clinics.json
├── vite.config.ts                  # Vite config: React, TailwindCSS, path alias
├── tsconfig.json                   # TypeScript compiler options
└── package.json                    # Dependencies and npm scripts
```

---

## Getting Started

### Prerequisites

| Tool | Minimum Version | Check |
| --- | --- | --- |
| Node.js | v18 | `node --version` |
| npm | v9 | `npm --version` |

### Step 1 — Clone

```bash
git clone https://github.com/arunvithyasegar/avm-smiles.git
cd avm-smiles
```

### Step 2 — Install Dependencies

```bash
npm install
```

### Step 3 — Set Up Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values. See [Environment Variables](#environment-variables) below.

### Step 4 — Start Development Server

```bash
npm run dev
```

Open <http://localhost:3000> in your browser.

Hot Module Replacement (HMR) is enabled by default. Set `DISABLE_HMR=true` to disable it in cloud preview environments.

---

## Environment Variables

| Variable | Description | Required |
| --- | --- | --- |
| `GEMINI_API_KEY` | Google Gemini API key for AI features | No |
| `APP_URL` | Public base URL of the deployed application | No |

Create `.env.local` (never committed to Git):

```env
GEMINI_API_KEY=your_key_here
APP_URL=https://your-domain.com
```

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on `http://0.0.0.0:3000` with HMR |
| `npm run build` | Type-check and bundle for production into `/dist` |
| `npm run preview` | Serve the `/dist` folder locally |
| `npm run lint` | Run `tsc --noEmit` to check TypeScript types |
| `npm run clean` | Delete the `/dist` build directory |

---

## Pages and Routes

| Route | Component | Sections Rendered |
| --- | --- | --- |
| `/` | `Home.tsx` | Hero, MetricsBar, About, Services Grid, Testimonials, Franchise, Career, FAQ, Contact |
| `/about` | `About.tsx` | Hero text, About, Directors, FAQ |
| `/services` | `Services.tsx` | TreatmentsSection, FAQ, Contact |
| `/franchise` | `Franchise.tsx` | Full franchise pitch and application form |
| `/career` | `Career.tsx` | Benefits, resume upload form |
| `/clinics` | `Clinics.tsx` | ClinicsSection with geolocation and filters |
| `/contact` | `Contact.tsx` | Full-page contact form |
| `*` | `NotFound.tsx` | 404 error page |

All routes are wrapped in a `PageWrapper` (Framer Motion fade/slide transition), `Layout` (Navbar, Footer, floating CTA), and `ScrollToTop` (scrolls to top on route change).

---

## Design System

### Color Tokens

Defined in `src/index.css` under `@theme {}` (TailwindCSS v4 syntax):

```css
--color-primary:    #E31E24   /* AVMSmiles brand red        */
--color-secondary:  #3B3B98   /* Deep indigo accent          */
--color-charcoal:   #0A0A0F   /* Near-black base background  */
--color-off-white:  #F5F5F0   /* Warm off-white sections     */
--color-accent:     #D97706   /* Amber highlight             */
--color-neon:       #00F0FF   /* Cyber cyan glow             */
--color-deep:       #05050A   /* Darkest possible background */
```

### Typography

| Token | Font | Usage |
| --- | --- | --- |
| `font-sans` | Inter | Body text, UI labels |
| `font-display` | Space Grotesk | Headings, large display text |
| `font-mono` | JetBrains Mono | Badges, data readouts, monospace |

### Key Utility Classes

| Class | Description |
| --- | --- |
| `.section-padding` | `py-32 px-6 md:px-12 lg:px-24` — consistent section spacing |
| `.display-text` | Space Grotesk, medium weight, tight tracking |
| `.glass` | `backdrop-blur-xl bg-white/40 border border-white/10` |
| `.glass-dark` | `bg-black/80` with WebKit-prefixed backdrop blur |
| `.glass-neon` | Dark glass with neon cyan border and glow shadow |
| `.neon-glow` | Cyan outer box-shadow glow |
| `.neon-glow-red` | Brand-red outer box-shadow glow |
| `.cyber-grid` | Faint cyan 60px grid line background |
| `.cyber-badge` | JetBrains Mono, neon cyan border, uppercase label |
| `.animate-marquee` | 30s infinite horizontal scroll for ticker bars |
| `.animate-float` | 4s vertical float loop |
| `.hero-headline-gradient` | Animated red gradient for hero text |
| `.hero-stats-border` | Neon-to-red diagonal gradient border for stats card |

---

## Architecture

```text
Browser
   │
   ▼
React SPA (Vite bundled)
   │
   ├── App.tsx
   │     ├── CustomCursor
   │     ├── LoadingScreen
   │     ├── ConsultationModal
   │     └── Layout
   │           ├── Navbar
   │           ├── Floating CTA Button
   │           ├── AnimatedRoutes (AnimatePresence)
   │           │     └── PageWrapper (motion.div)
   │           │           └── Page Component (Home / About / ...)
   │           └── Footer
   │
   └── Data Flow — Clinic Finder
         clinics_raw.txt
              │  node parse_clinics.cjs
              ▼
         src/data/clinics.json
              │  imported by ClinicsSection.tsx
              ▼
         React state (search, filters, geolocation)
              │
              ▼
         Rendered clinic cards with distance and status
```

---

## Docker Deployment

The project includes a multi-stage Dockerfile that builds the app and serves it with Nginx.

### Build and Run

```bash
# Build the Docker image
docker build -t avm-smiles:latest .

# Run on port 80
docker run -p 80:80 avm-smiles:latest
```

### Docker Compose

```bash
docker-compose up -d --build
```

The Nginx config is pre-configured for SPA fallback (all unmatched paths return `index.html`), gzip compression, and long-term caching for `/assets/*`.

---

## Cloud Deployment

### Vercel

```bash
npm i -g vercel
vercel --prod
```

Add a `vercel.json` for SPA routing:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Netlify

Set build command to `npm run build`, publish directory to `dist`, and add a `public/_redirects` file:

```text
/*    /index.html    200
```

### Google Cloud Run

```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT/avm-smiles
gcloud run deploy avm-smiles \
  --image gcr.io/YOUR_PROJECT/avm-smiles \
  --platform managed \
  --allow-unauthenticated \
  --port 80
```

---

## Clinic Data Pipeline

Raw clinic data is stored in `clinics_raw.txt`. To regenerate the structured JSON:

```bash
node parse_clinics.cjs
```

This outputs `src/data/clinics.json` — an array of objects with `city`, `state`, `address`, and `phone` fields.

> **For production:** Replace the mock `lat`/`lng` values in `ClinicsSection.tsx` with real GPS coordinates, or integrate a geocoding API (e.g. Google Maps Geocoding) for accurate distance sorting.

---

## SEO and Performance

- Every page sets a unique `<title>` and `<meta name="description">` via `react-helmet-async`
- `dist/sitemap.xml` lists all main routes with `lastmod` and `priority`
- `dist/robots.txt` allows all crawlers and references the sitemap
- Code splitting — Vite's Rollup chunking generates one JS chunk per page
- Images start greyscale (cheaper GPU composite) and transition to colour on hover
- All external images use `referrerPolicy="no-referrer"` and Unsplash format query params
- Nginx gzip compresses text assets ~70% in Docker production

---

## Security

| Measure | Where | Purpose |
| --- | --- | --- |
| Context menu disabled | `App.tsx` (contextmenu event) | Deters casual image/source theft |
| Text selection disabled | `index.css` (user-select: none) | Deters content copying |
| Keyboard shortcuts blocked | `App.tsx` (keydown event) | Blocks Ctrl+U, F12, Ctrl+S etc. |
| Image drag disabled | `App.tsx` (dragstart event) | Prevents drag-to-desktop image saving |
| No sensitive data in bundle | `.env.local` (gitignored) | API keys never committed |
| `.dockerignore` file | Root | Excludes node_modules and .env from Docker context |

> **Note:** Client-side content protection provides UX-level deterrence only. Determined users can always access source via browser developer tools.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes following the existing code style
4. Type-check before committing: `npm run lint`
5. Commit with a conventional message: `git commit -m "feat(home): add hero parallax"`
6. Push and open a Pull Request against `main`

**Code standards:**

- TypeScript strict — no `any` unless genuinely unavoidable
- No inline styles — move all styles to `index.css` utility classes
- PascalCase for components, camelCase for hooks and utilities
- Keep page sections in `Sections.tsx` or `AllSections.tsx`, not inside page files
- Use predefined Tailwind utility classes; avoid long arbitrary value chains

---

## License

Copyright 2024 AVMSmiles Dental Wellness. All rights reserved.

This codebase is proprietary. Unauthorized copying, distribution, or modification is strictly prohibited without explicit written permission from AVMSmiles.

---

*Owned by Dr. A. Velumani (Thyrocare Founder) · Promoted by Dr. Kunal Shet (MDS, MBA) & Dr. Riddhi Rathi Shet (MDS)*

`200+ Clinics` · `15+ Cities` · `50K+ Patients Served` · `Cloud & AI Powered`
