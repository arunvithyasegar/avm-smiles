<div align="center">

# 🦷 AVMSmiles — Dental Wellness Platform

**India's Future of Dentistry · Cloud & AI Powered DSO Network**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker)](https://www.docker.com)

> A premium, Web3-inspired dental franchise website for **AVMSmiles** — owned by Dr. A. Velumani (Thyrocare Founder) and led by Dr. Kunal Shet & Dr. Riddhi Rathi Shet. Built with modern React, Framer Motion animations, and a cutting-edge dark/glassmorphic UI.

</div>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎬 **Web3 Hero Section** | Parallax scrolling, floating ambient orbs, particle dot field, cyber grid, animated stat counters |
| 📊 **Live Metrics Ticker** | Auto-scrolling marquee bar showing real-time-style network metrics |
| 💎 **Glassmorphic UI** | Dark glass panels, neon glow accents, holographic gradients throughout |
| 🗺️ **Clinic Finder** | Location-aware clinic search with distance sorting, country/state/taluk filters |
| 📋 **Franchise Portal** | Dedicated franchise enquiry form with lead capture |
| 💼 **Career Section** | Resume upload form targeting dental professionals |
| 💬 **Testimonials Carousel** | Auto-playing Swiper carousel with patient reviews |
| ❓ **FAQ Accordion** | Viewport-triggered animated FAQ with smooth expand/collapse |
| 📬 **Contact Form** | Full lead capture with service selection and terms agreement |
| 🔍 **SEO Ready** | `react-helmet-async` driven per-page title, description, and meta tags |
| 🗃️ **Sitemap & Robots** | Pre-generated `sitemap.xml` and `robots.txt` in `/dist` |
| 🐳 **Docker Support** | Multi-stage Dockerfile with Nginx for production deployment |
| 🔒 **Content Protection** | Right-click, text-select, keyboard shortcut, and image-drag prevention |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 + TypeScript |
| **Bundler** | Vite 6 |
| **Styling** | TailwindCSS v4 (via `@tailwindcss/vite`) + Vanilla CSS |
| **Animations** | Framer Motion (`motion/react`) |
| **Routing** | React Router DOM v7 |
| **Icons** | Lucide React |
| **Carousel** | Swiper.js |
| **SEO** | react-helmet-async |
| **AI Integration** | Google Gemini API (`@google/genai`) |
| **Production Server** | Nginx (via Docker) |

---

## 📁 Project Structure

```
avm-smiles/
├── public/                     # Static assets served as-is
├── src/
│   ├── components/
│   │   ├── AllSections.tsx     # Testimonials, Franchise, Career, Clinics, Mentors sections
│   │   ├── Sections.tsx        # About, ServicesGrid, Contact, FAQ sections
│   │   ├── TreatmentsSection.tsx # Full treatments listing page section
│   │   ├── Navbar.tsx          # Responsive navigation bar
│   │   ├── Footer.tsx          # Site footer with links
│   │   ├── SEO.tsx             # Per-page SEO meta tag component
│   │   └── ui.tsx              # Shared UI primitives (Button, SectionHeading, etc.)
│   ├── data/
│   │   └── clinics.json        # Parsed clinic location data
│   ├── lib/
│   │   └── utils.ts            # Utility helpers (cn, etc.)
│   ├── pages/
│   │   ├── Home.tsx            # Homepage (Hero + Metrics + About + Services + ...)
│   │   ├── About.tsx           # About page
│   │   ├── Services.tsx        # Services & Treatments page
│   │   ├── Franchise.tsx       # Franchise opportunity page
│   │   ├── Career.tsx          # Careers page
│   │   ├── Clinics.tsx         # Clinic finder page
│   │   ├── Contact.tsx         # Contact page
│   │   └── NotFound.tsx        # 404 page
│   ├── App.tsx                 # Root app with router, layout, modal, cursor
│   ├── index.css               # Global styles, Tailwind config, custom utilities
│   └── main.tsx                # React entry point
├── dist/                       # Production build output
├── .env.example                # Environment variable reference
├── Dockerfile                  # Multi-stage Docker build
├── docker-compose.yml          # Docker Compose configuration
├── nginx.conf                  # Nginx config for SPA routing
├── parse_clinics.cjs           # Script to parse raw clinic data into JSON
├── vite.config.ts              # Vite configuration
└── tsconfig.json               # TypeScript configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/avm-smiles.git
cd avm-smiles
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable | Description | Required |
|---|---|---|
| `GEMINI_API_KEY` | Google Gemini API key for AI features | Optional |
| `APP_URL` | Public URL of the deployed app | Optional |

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at **[http://localhost:3000](http://localhost:3000)**

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server on port `3000` |
| `npm run build` | Build the production bundle to `/dist` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run TypeScript type-check (`tsc --noEmit`) |
| `npm run clean` | Remove the `/dist` build directory |

---

## 🐳 Docker Deployment

### Build and Run with Docker

```bash
# Build the image
docker build -t avm-smiles .

# Run the container
docker run -p 80:80 avm-smiles
```

### Using Docker Compose

```bash
docker-compose up --build
```

The app will be served by **Nginx** on port `80`. The Nginx config is pre-tuned to handle React Router's client-side routing (all paths fall back to `index.html`).

---

## 🗺️ Pages & Routes

| Route | Page | Description |
|---|---|---|
| `/` | Home | Hero, Metrics ticker, About, Services grid, Testimonials, Franchise CTA, Career, FAQ, Contact |
| `/about` | About | Company story, philosophy, team mentors, FAQ |
| `/services` | Services | Full treatments listing, FAQ, Contact form |
| `/franchise` | Franchise | Franchise opportunity details and application form |
| `/career` | Career | Why join us, benefits, resume upload form |
| `/clinics` | Clinic Finder | Searchable, filterable map of all clinic locations |
| `/contact` | Contact | Lead capture form for appointments, franchise, and general queries |

---

## 🎨 Design System

The project uses a custom design system built on **TailwindCSS v4** with the following tokens:

```css
--color-primary:    #E31E24  /* AVMSmiles Red */
--color-secondary:  #3B3B98  /* Deep Blue */
--color-charcoal:   #0A0A0F  /* Near Black */
--color-off-white:  #F5F5F0  /* Warm White */
--color-neon:       #00F0FF  /* Cyber Cyan */
--color-deep:       #05050A  /* Darkest BG */
```

### Key Utility Classes

| Class | Description |
|---|---|
| `.section-padding` | Consistent `py-32 px-6 md:px-12 lg:px-24` section spacing |
| `.display-text` | Space Grotesk display font with tight tracking |
| `.glass` | Glassmorphism — blurred frosted background |
| `.glass-neon` | Dark glassmorphism with neon cyan border glow |
| `.neon-glow` | Cyan glow box-shadow |
| `.neon-glow-red` | Brand-red glow box-shadow |
| `.cyber-grid` | Subtle grid line background pattern |
| `.cyber-badge` | Monospace neon-bordered label/tag |
| `.animate-marquee` | Infinite horizontal scrolling ticker |
| `.animate-float` | Gentle vertical float loop |

---

## 🏗️ Parsing Clinic Data

The clinic location data is sourced from `clinics_raw.txt` and parsed into `src/data/clinics.json` using the included script:

```bash
node parse_clinics.cjs
```

This generates structured JSON with `city`, `state`, `address`, and `phone` fields from the raw text file.

---

## 🌐 SEO & Performance

- **Per-page SEO** via `react-helmet-async` with unique `<title>` and `<meta name="description">` on every route
- **Sitemap** pre-generated at `dist/sitemap.xml` covering all main routes
- **Robots.txt** included at `dist/robots.txt`
- **Image optimization** — all external images use `referrerPolicy="no-referrer"` and Unsplash's quality/format query params
- **Code splitting** handled automatically by Vite's Rollup bundler
- **Lazy hover effects** — images stay greyscale until hover to reduce initial render load

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "feat: add my feature"`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

> Please follow the existing code style. Use TypeScript strictly — no `any` unless absolutely necessary.

---

## 📄 License

This project is proprietary to **AVMSmiles Dental Wellness**. All rights reserved.

---

<div align="center">

**Built with ❤️ for AVMSmiles · India's Future of Dentistry**

*Owned by Dr. A. Velumani · Promoted by Dr. Kunal Shet & Dr. Riddhi Rathi Shet*

</div>
