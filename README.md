<div align="center">

<br/>

# 🦷 AVMSmiles

### **India's Future of Dentistry**

*Cloud & AI Powered Dental Service Organization (DSO)*

<br/>

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-EF0082?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=flat-square)](./LICENSE)

<br/>

> A premium, **Web3-level** dental franchise marketing website for **AVMSmiles Dental Wellness** — owned by Dr. A. Velumani (Founder of Thyrocare, India's largest diagnostic chain) and promoted by Dr. Kunal Shet & Dr. Riddhi Rathi Shet, India's highest-rated dental professionals with 500+ clinics across 50+ cities.

<br/>

</div>

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Live Demo](#-live-demo)
- [Features](#-features)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Pages & Routes](#️-pages--routes)
- [Design System](#-design-system)
- [Architecture](#-architecture)
- [Docker Deployment](#-docker-deployment)
- [Cloud Deployment](#-cloud-deployment)
- [Clinic Data Pipeline](#️-clinic-data-pipeline)
- [SEO & Performance](#-seo--performance)
- [Security](#-security)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**AVMSmiles** is a full-stack marketing and lead-generation platform for a dental franchise network. The site serves four distinct user groups simultaneously:

| User Type | Goal | Key Page |
|---|---|---|
| 🦷 **Patients** | Find a clinic, book an appointment | Home, Clinics, Services, Contact |
| 🏢 **Franchise Investors** | Learn about and apply for a franchise | Franchise |
| 👨‍⚕️ **Dental Professionals** | Find career opportunities | Career |
| 📊 **Business Partners** | Understand the DSO model | About |

The UI is deliberately built to a **Web3 aesthetic** — dark backgrounds, neon accents, glassmorphism, animated particles, and real-time-style data panels — to project technical sophistication and differentiate AVMSmiles from traditional dental brands.

---

## 🌐 Live Demo

> The application runs locally on **[http://localhost:3000](http://localhost:3000)** after setup.

For production deployment, see the [Docker](#-docker-deployment) and [Cloud Deployment](#-cloud-deployment) sections.

---

## ✨ Features

### 🎬 Hero & Visual Experience

- **Parallax hero** — background image scrolls at a different rate than content
- **Floating ambient orbs** — animated red, blue, and neon colour spheres blurred behind content
- **60-particle dot field** — subtle floating particles animating across the viewport
- **Cyber grid overlay** — fine grid line pattern adds futuristic depth
- **Animated stat counters** — 200+ Clinics, 15+ Cities, 50,000+ Patients count up on page load
- **Glassmorphic Network Status panel** — dark frosted panel with active indicator and four-quadrant stats
- **Animated scroll indicator** — pulsing vertical line at the bottom of the hero
- **Live Network badge** — pulsing primary-red dot with monospace label

### 📊 Content Sections

- **Metrics Ticker** — dark marquee bar cycling through key performance stats (ISO 9001, AI Planning, Patient Satisfaction)
- **About Section** — vision, mission, core values + three-column editorial image grid
- **Services Grid** — 6-card treatment showcase with hover grayscale-to-colour transitions
- **Detailed Services** — accordion-style expandable service deep-dives with images and bullet points
- **Testimonials Carousel** — Swiper.js powered auto-playing patient review slider
- **Franchise Section** — split layout with benefit list and embedded enquiry form
- **Career Section** — benefits grid plus in-page resume upload form
- **FAQ Accordion** — viewport-aware, auto-opens as user scrolls through
- **Contact Section** — dark full-bleed form with service type selector and terms checkbox
- **Directors/Mentors** — profile card grid with hover colour-reveal effect

### 🗺️ Clinic Finder

- **Geolocation-aware** — requests browser location and sorts clinics by proximity
- **Multi-level filter** — Country → State → Taluk cascading dropdowns
- **Live search** — instant filter by city name or address string
- **Directions integration** — each clinic card links directly to a Google Maps search
- **Open/Closed status** — computed from actual opening hours, shown per clinic card
- **Distance badge** — shows "X.X KM AWAY" and highlights the closest clinic

### 🔍 SEO & Technical

- Per-page `<title>` and `<meta description>` via `react-helmet-async`
- Pre-generated `sitemap.xml` and `robots.txt`
- Animated page transitions with `AnimatePresence` from Framer Motion
- Custom cursor component (desktop)
- Loading screen with completion callback
- Floating franchise CTA button (desktop only)
- Consultation modal overlay

### 🔒 Content Protection

- Right-click context menu disabled
- Text selection disabled site-wide (`user-select: none`)
- `Ctrl+A`, `Ctrl+C`, `Ctrl+U`, `Ctrl+S`, `Ctrl+P`, `F12` keyboard shortcuts blocked
- Image drag-and-drop prevented

---

## 🛠️ Tech Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| **UI Framework** | React | 19 | Component model, rendering |
| **Language** | TypeScript | ~5.8 | Type safety across entire codebase |
| **Build Tool** | Vite | 6 | Dev server, HMR, production bundling |
| **Styling** | TailwindCSS | v4 | Utility-first CSS with custom design tokens |
| **CSS Plugin** | @tailwindcss/vite | 4 | TailwindCSS v4 Vite integration |
| **Animations** | Framer Motion (`motion/react`) | 12 | Page transitions, scroll animations, counters |
| **Routing** | React Router DOM | v7 | Client-side SPA routing |
| **Icons** | Lucide React | latest | Consistent icon set |
| **Carousel** | Swiper.js | 12 | Testimonials slider |
| **SEO** | react-helmet-async | 2 | Dynamic `<head>` management |
| **AI** | @google/genai | 1.29 | Google Gemini API integration |
| **Utilities** | clsx + tailwind-merge | latest | Conditional class composition |
| **Server (prod)** | Nginx | alpine | Static file serving with SPA fallback |
| **Container** | Docker | multi-stage | Build + production image |

---

## 📁 Project Structure

```
avm-smiles/
│
├── public/                         # Static public assets (copied verbatim to /dist)
│
├── src/
│   │
│   ├── components/                 # Reusable UI components & page sections
│   │   ├── AllSections.tsx         # Testimonials, FranchiseSection, CareerSection,
│   │   │                           #   ClinicsSection, DetailedServices, MentorsSection
│   │   ├── Sections.tsx            # AboutSection, ServicesGrid, ContactSection, FAQSection
│   │   ├── TreatmentsSection.tsx   # Full dental treatments listing (used on /services)
│   │   ├── Navbar.tsx              # Top navigation bar with mobile menu
│   │   ├── Footer.tsx              # Site footer with social links and sitemap
│   │   ├── SEO.tsx                 # Wrapper around react-helmet-async for per-page meta
│   │   └── ui.tsx                  # Primitive components: Button, SectionHeading,
│   │                               #   CustomCursor, LoadingScreen, ConsultationModal
│   │
│   ├── data/
│   │   └── clinics.json            # Structured clinic data (generated by parse_clinics.cjs)
│   │
│   ├── lib/
│   │   └── utils.ts                # cn() utility for merging Tailwind classes
│   │
│   ├── pages/                      # One file per route
│   │   ├── Home.tsx                # /  — Hero, MetricsBar, About, Services, Testimonials...
│   │   ├── About.tsx               # /about
│   │   ├── Services.tsx            # /services
│   │   ├── Franchise.tsx           # /franchise
│   │   ├── Career.tsx              # /career
│   │   ├── Clinics.tsx             # /clinics
│   │   ├── Contact.tsx             # /contact
│   │   └── NotFound.tsx            # * (404 fallback)
│   │
│   ├── App.tsx                     # Root: Router, Layout, AnimatedRoutes, modals, cursor
│   ├── index.css                   # Global base styles, Tailwind @theme tokens,
│   │                               #   custom utility classes (.glass, .neon-glow, etc.)
│   └── main.tsx                    # ReactDOM.createRoot entry point
│
├── dist/                           # ⚡ Vite production build output (gitignored except robots/sitemap)
│   ├── index.html
│   ├── robots.txt
│   └── sitemap.xml
│
├── .env.example                    # Environment variable template
├── .gitignore
├── .dockerignore
├── Dockerfile                      # Multi-stage: node:18-alpine build → nginx:alpine serve
├── docker-compose.yml              # One-command local production stack
├── nginx.conf                      # Nginx config: gzip, SPA fallback, cache headers
├── clinics_raw.txt                 # Raw clinic data (scraped source)
├── parse_clinics.cjs               # Node.js script: parses clinics_raw.txt → data/clinics.json
├── vite.config.ts                  # Vite config: React plugin, TailwindCSS, path alias (@/)
├── tsconfig.json                   # TypeScript compiler options
└── package.json                    # Dependencies and npm scripts
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Minimum Version | Check |
|---|---|---|
| Node.js | v18 | `node --version` |
| npm | v9 | `npm --version` |
| Git | Any recent | `git --version` |

### Step 1 — Clone

```bash
git clone https://github.com/your-org/avm-smiles.git
cd avm-smiles
```

### Step 2 — Install Dependencies

```bash
npm install
```

### Step 3 — Set Up Environment

```bash
# Copy the template
cp .env.example .env.local

# Edit with your values
notepad .env.local   # Windows
# or
nano .env.local      # macOS / Linux
```

See [Environment Variables](#-environment-variables) for what each variable does.

### Step 4 — Start Development Server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

> **Hot Module Replacement (HMR)** is enabled by default. It can be disabled by setting `DISABLE_HMR=true` in your environment (used in some CI/cloud-preview environments).

---

## 🔐 Environment Variables

| Variable | Description | Required | Default |
|---|---|---|---|
| `GEMINI_API_KEY` | Google Gemini API key — used for any AI-powered features | No | — |
| `APP_URL` | Public base URL of the deployed application | No | — |

> **Note:** The Vite config exposes `GEMINI_API_KEY` to the client bundle via `process.env.GEMINI_API_KEY`. Do **not** put secrets here that should remain server-only.

Create `.env.local` (never committed to Git):

```env
GEMINI_API_KEY=your_key_here
APP_URL=https://your-domain.com
```

---

## 📦 Available Scripts

| Command | What It Does |
|---|---|
| `npm run dev` | Start Vite dev server on `http://0.0.0.0:3000` with HMR |
| `npm run build` | Type-check + compile TypeScript + bundle for production → `/dist` |
| `npm run preview` | Serve the `/dist` folder locally to preview the production build |
| `npm run lint` | Run `tsc --noEmit` for TypeScript type errors (no output = clean) |
| `npm run clean` | Delete the `/dist` folder (`rm -rf dist`) |

---

## 🗺️ Pages & Routes

| Route | Component | Sections Rendered |
|---|---|---|
| `/` | `Home.tsx` | Hero · MetricsBar · About · Services Grid · Testimonials · Franchise · Career · FAQ · Contact |
| `/about` | `About.tsx` | Hero text · About · Mentors/Directors · FAQ |
| `/services` | `Services.tsx` | TreatmentsSection · FAQ · Contact |
| `/franchise` | `Franchise.tsx` | Full franchise pitch + application form |
| `/career` | `Career.tsx` | Benefits · Resume upload form |
| `/clinics` | `Clinics.tsx` | Full-page ClinicsSection (geolocation + filters) |
| `/contact` | `Contact.tsx` | Full-page ContactSection |
| `*` | `NotFound.tsx` | 404 error page with navigation back home |

All routes are wrapped in:

- `<PageWrapper>` — fade + slide transition via Framer Motion `AnimatePresence`
- `<Layout>` — adds Navbar, Footer, floating CTA button, and dot-grid background
- `<ScrollToTop>` — scrolls to `(0,0)` on every route change

---

## 🎨 Design System

### Color Tokens

Defined in `src/index.css` under `@theme {}` (TailwindCSS v4 syntax):

```css
--color-primary:    #E31E24  /* AVMSmiles brand red       */
--color-secondary:  #3B3B98  /* Deep indigo accent         */
--color-charcoal:   #0A0A0F  /* Near-black base background */
--color-off-white:  #F5F5F0  /* Warm off-white sections    */
--color-accent:     #D97706  /* Amber highlight            */
--color-neon:       #00F0FF  /* Cyber cyan glow            */
--color-neon-pink:  #FF006E  /* Neon pink accent           */
--color-neon-green: #39FF14  /* Neon green accent          */
--color-deep:       #05050A  /* Darkest possible bg        */
```

### Typography

| Token | Font | Usage |
|---|---|---|
| `font-sans` | Inter | Body text, UI labels |
| `font-display` | Space Grotesk | Headings, large display text |
| `font-mono` | JetBrains Mono | Badges, data readouts, code |

### Key Utility Classes

| Class | Description |
|---|---|
| `.section-padding` | `py-32 px-6 md:px-12 lg:px-24` — consistent section spacing |
| `.display-text` | Space Grotesk, medium weight, tight tracking, 1.1 line-height |
| `.glass` | `backdrop-blur-xl bg-white/40 border border-white/10` |
| `.glass-dark` | `bg-black/80 backdrop-blur-xl border border-neon/10` |
| `.glass-neon` | `bg-black/60 backdrop-blur-xl border border-neon/15` with neon shadow |
| `.neon-glow` | Cyan outer box-shadow glow |
| `.neon-glow-strong` | Stronger multi-layer cyan glow with inset |
| `.neon-glow-red` | Brand-red outer box-shadow glow |
| `.cyber-grid` | Faint cyan 60px × 60px grid line background |
| `.cyber-grid-dense` | Denser 30px × 30px version |
| `.cyber-badge` | JetBrains Mono, neon cyan border, tiny uppercase label |
| `.text-glow` | Cyan text-shadow for glowing headlines |
| `.text-glow-red` | Brand-red text-shadow |
| `.border-glow` | Pseudo-element gradient border effect |
| `.holo-gradient` | Animated holographic gradient background |
| `.scan-lines` | Repeating scan-line overlay via `::after` |
| `.animate-marquee` | 30s infinite horizontal scroll for ticker bars |
| `.animate-float` | 4s vertical float loop |
| `.animate-scan` | 8s vertical scan effect |
| `.hero-headline-gradient` | Animated red gradient for hero `OF SMILES.` text |
| `.hero-stats-border` | Neon-to-red diagonal gradient border for stats card |
| `.pulse-ring` | Scale + opacity pulse for status indicators |

---

## 🏗️ Architecture

```
Browser
   │
   ▼
┌─────────────────────────────────────────────────────┐
│                   React SPA                         │
│                                                     │
│  ┌──────────┐   ┌──────────────────────────────┐   │
│  │  Navbar  │   │    AnimatedRoutes             │   │
│  └──────────┘   │  ┌────────────────────────┐  │   │
│                 │  │   PageWrapper (Motion)  │  │   │
│  ┌──────────┐   │  │  ┌──────────────────┐  │  │   │
│  │  Footer  │   │  │  │   Page Component │  │  │   │
│  └──────────┘   │  │  │  (Home/About/...) │  │  │   │
│                 │  │  └──────────────────┘  │  │   │
│  ┌──────────┐   │  └────────────────────────┘  │   │
│  │ Floating │   └──────────────────────────────┘   │
│  │ CTA Btn  │                                       │
│  └──────────┘   Shared State (App.tsx):             │
│                  • isLoading (LoadingScreen)         │
│  ┌──────────┐    • isConsultModalOpen               │
│  │ Consult  │                                       │
│  │  Modal   │   Layout Components:                  │
│  └──────────┘    • CustomCursor                     │
│                  • LoadingScreen                    │
│  ┌──────────┐                                       │
│  │ Custom   │                                       │
│  │ Cursor   │                                       │
│  └──────────┘                                       │
└─────────────────────────────────────────────────────┘
   │
   ▼  
Vite Build → /dist (static HTML/CSS/JS)
   │
   ▼
Nginx (Docker) → serves /dist with SPA fallback
```

### Data Flow — Clinic Finder

```
clinics_raw.txt
    │
    ▼ node parse_clinics.cjs
src/data/clinics.json
    │
    ▼ import in ClinicsSection.tsx
React state (search, filters, geolocation)
    │
    ▼ computed filteredClinics[]
Rendered clinic cards with distance + status
```

---

## 🐳 Docker Deployment

The project includes a **multi-stage Dockerfile** that builds the app and serves it with Nginx.

### Build & Run

```bash
# Build the Docker image
docker build -t avm-smiles:latest .

# Run on port 80
docker run -p 80:80 avm-smiles:latest

# Run on a custom port (e.g. 8080)
docker run -p 8080:80 avm-smiles:latest
```

### Docker Compose (Recommended)

```bash
# Start in background
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

The Nginx config (`nginx.conf`) is pre-configured for:

- **SPA fallback** — all unmatched paths return `index.html` (required for React Router)
- **Gzip compression** — text assets are compressed
- **Cache headers** — static assets (`/assets/*`) are cached for 1 year; `index.html` is not cached

### Dockerfile Overview

```dockerfile
# Stage 1: Build
FROM node:18-alpine as build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --legacy-peer-deps
COPY . .
RUN npm run build

# Stage 2: Serve
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

---

## ☁️ Cloud Deployment

### Vercel (Easiest)

```bash
npm i -g vercel
vercel --prod
```

> Add a `vercel.json` with `"rewrites": [{"source": "/(.*)", "destination": "/index.html"}]` for SPA routing.

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Add a `_redirects` file in `public/`:

   ```
   /*    /index.html    200
   ```

### Google Cloud Run

```bash
# Build and push to Artifact Registry
gcloud builds submit --tag gcr.io/YOUR_PROJECT/avm-smiles

# Deploy
gcloud run deploy avm-smiles \
  --image gcr.io/YOUR_PROJECT/avm-smiles \
  --platform managed \
  --allow-unauthenticated \
  --port 80
```

### AWS Amplify / S3 + CloudFront

1. Run `npm run build`
2. Upload `dist/` to an S3 bucket
3. Configure CloudFront distribution with a custom error page: `404 → /index.html (200)`

---

## 🏭 Clinic Data Pipeline

Raw clinic data is stored in `clinics_raw.txt` (one clinic per block of text). To regenerate the structured JSON:

```bash
node parse_clinics.cjs
```

**Input:** `clinics_raw.txt` — raw scraped text with clinic names, addresses, phones, and cities.

**Output:** `src/data/clinics.json` — array of objects:

```json
[
  {
    "city": "Mumbai",
    "state": "Maharashtra",
    "address": "123 Example Street, Andheri West",
    "phone": "+91 XXXXX XXXXX"
  }
]
```

The `ClinicsSection` component then imports this JSON, augments it with mock lat/lng for demo distance sorting, and renders the searchable/filterable clinic grid.

> **For production:** Replace the mock `lat`/`lng` values in `ClinicsSection.tsx` with actual GPS coordinates, or integrate a geocoding API (Google Maps Geocoding, OpenCage, etc.) for accurate distance sorting.

---

## 🌐 SEO & Performance

### SEO Implementation

- Every page uses the `<SEO>` component which sets `<title>` (format: `{Page} | AVMSmiles`) and `<meta name="description">` via `react-helmet-async`
- `dist/sitemap.xml` lists all 7 main routes with `<lastmod>` and `<priority>` values
- `dist/robots.txt` allows all crawlers and references the sitemap URL

### Performance Optimisations

| Technique | Implementation |
|---|---|
| Code splitting | Vite's Rollup chunking — each page is a separate JS chunk |
| Image lazy loading | Native browser deferred loading on all `<img>` tags |
| Grayscale hover | Images start as greyscale (cheaper GPU composite) and transition on hover |
| `referrerPolicy="no-referrer"` | Prevents third-party referrer tracking on Unsplash images |
| Swiper lazy | Carousel only renders visible slides |
| `will-change` | Framer Motion applies automatically for animated elements |
| Nginx gzip | Text assets compressed ~70% in Docker production |

---

## 🔒 Security

| Measure | Where | Purpose |
|---|---|---|
| Context menu disabled | `App.tsx` (`contextmenu` event) | Prevents casual image/source theft |
| Text selection disabled | `index.css` (`user-select: none`) | Deters content copying |
| Keyboard shortcuts blocked | `App.tsx` (`keydown` event) | Blocks `Ctrl+U`, `F12`, `Ctrl+S`, etc. |
| Image drag disabled | `App.tsx` (`dragstart` event) | Prevents drag-to-desktop image theft |
| `referrerPolicy="no-referrer"` | All `<img>` tags | Controls information sent to image CDN |
| No sensitive data in bundle | `.env.local` (gitignored) | API keys never committed |
| `.dockerignore` | Root | Excludes `node_modules`, `.env*` from Docker build context |

> **Note:** Client-side content protection provides UX-level deterrence only — determined users can always access source via browser developer tools or network inspection. These measures protect casual visitors, not against sophisticated actors.

---

## 🤝 Contributing

### Workflow

1. **Fork** the repository on GitHub
2. **Create** a feature branch from `main`:

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make** your changes — follow the existing code style
4. **Type-check** before committing:

   ```bash
   npm run lint
   ```

5. **Commit** with a descriptive message (Conventional Commits preferred):

   ```bash
   git commit -m "feat(home): add hero parallax background"
   git commit -m "fix(clinics): correct distance calculation formula"
   git commit -m "docs: update README with deployment guide"
   ```

6. **Push** your branch and open a Pull Request against `main`

### Code Standards

- **TypeScript strict** — no `any` unless genuinely unavoidable (add a justification comment)
- **No inline styles** — move all dynamic styles to `index.css` utility classes or CSS variables
- **Component naming** — PascalCase for components, camelCase for hooks/utilities
- **Section components** — keep page sections in `Sections.tsx` or `AllSections.tsx`, not inside page files
- **Tailwind classes** — prefer predefined utility classes; avoid long arbitrary value chains

---

## 📄 License

Copyright © 2024 **AVMSmiles Dental Wellness**. All rights reserved.

This codebase is proprietary. Unauthorized copying, distribution, or modification of any files in this repository, via any medium, is strictly prohibited without explicit written permission from AVMSmiles.

---

<div align="center">

<br/>

**AVMSmiles Dental Wellness**

*Owned by Dr. A. Velumani (Thyrocare Founder)*
*Promoted by Dr. Kunal Shet (MDS, MBA) & Dr. Riddhi Rathi Shet (MDS)*

<br/>

`200+ Clinics` · `15+ Cities` · `50,000+ Patients Served` · `Cloud & AI Powered`

<br/>

*Built with precision, just like our smiles.* 🦷

<br/>

</div>
