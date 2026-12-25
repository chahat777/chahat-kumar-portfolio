<div align="center">

# Chahat Kumar — Personal Developer Portfolio

**Cinematic dark, responsive, recruiter-focused portfolio website built with React, TypeScript, Vite, Tailwind CSS & Framer Motion.**

### 🌐 Live at **[chahatkumar.cv](https://chahatkumar.cv)**

[![Live Site](https://img.shields.io/badge/Live-chahatkumar.cv-5B8CFF?style=for-the-badge)](https://chahatkumar.cv)
[![Resume PDF](https://img.shields.io/badge/Resume-PDF-9875FF?style=for-the-badge)](https://chahatkumar.cv/resume.pdf)
[![GitHub](https://img.shields.io/badge/GitHub-chahat777-121827?style=for-the-badge&logo=github)](https://github.com/chahat777)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Chahat%20Kumar-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/chahat-kumar-0134b2255/)

**Developed by Chahat Kumar**

</div>

---

## ✨ About This Portfolio

A modern personal brand website for **Chahat Kumar** — a pre-final-year **B.Tech Computer Science & Engineering (AI & ML)** undergraduate at **COER University, Uttarakhand (2024–2028)**, **3× Hackathon Winner**, **Founder of [NEXORA Career Hub](https://nexora-career-hub.xyz)**, and **Google Cloud Arcade** achiever (`5945+` skill points as stated on resume).

Designed with a **Cinematic Dark + Balanced Motion** aesthetic (`#080A10` obsidian canvas, `#5B8CFF` electric blue & `#9875FF` violet accents) alongside a fully functional light theme.

---

## 🚀 Key Features

- **Cinematic Hero**: Staggered character-by-character **`CHAHAT KUMAR`** display reveal, overlapping animated role transitions (`AI/ML Developer`, `Full Stack Developer`, `Cloud Enthusiast`), lightweight DPR-capped HTML5 Canvas constellation, mouse-responsive ambient glow, scroll-linked parallax on the profile portrait, and animated scroll cue.
- **Custom Motion System (`src/components/motion/`)**:
  - `AmbientCanvas.tsx` — Lightweight 2D constellation (auto-pauses when tab is hidden or under `prefers-reduced-motion`).
  - `Magnetic.tsx` — Desktop-only magnetic spring pull on CTAs and social icons.
  - `SpotlightCard.tsx` — Zero-re-render radial cursor spotlight with optional subtle 3D perspective tilt (`±5°`).
  - `AnimatedCounter.tsx` — Viewport-triggered counter for verified resume metrics (`5945+`).
- **Inline Resume Preview & Download**: Native `<dialog>` PDF previewer (`public/resume.pdf`) with **Open Tab** and instant **Download PDF** (`Chahat_Kumar_Resume.pdf`).
- **Interactive Experience Timeline**: Scroll-linked glowing vertical spine covering all internships, leadership roles, and competitive engineering milestones.
- **Filterable Projects Showcase**: Sliding `layoutId` category tabs (`All`, `Flagship`, `AI/ML`, `Full Stack`), animated gradient border flagship card, 3D tilt cards, verified GitHub links, and native `<dialog>` case-study modal.
- **Interactive Skills Constellation**: Filterable across 5 domains (`Programming Languages`, `Frontend & Backend`, `Databases`, `AI/ML & Data Science`, `Cloud & Tools`).
- **Google Cloud & Achievements**: Dedicated Google Cloud Arcade / BigQuery / Cloud Healthcare API / GenAI section plus a recognition grid featuring JPMorgan Chase, Goldman Sachs, Kaggle, HackerRank, Unstop Talent Awards 2026, IIT BHU Codefest, and NVIDIA Community Member.
- **Accessible Contact Hub**: Copyable email, verified external profiles, `:user-invalid` validation with `aria-invalid` syncing, polite live-region announcements, honeypot anti-spam field, and honest client-side `mailto:` + copy-summary handoff (no exposed API keys).
- **Theme Switching, Navigation & SEO**: Zero-FOUC dark/light toggle (`color-scheme` + `localStorage`), floating glass pill navbar with live `requestAnimationFrame` scroll-spy, solid mobile drawer, scroll progress indicator, back-to-top button, custom `CK` SVG favicon, Open Graph / Twitter Card / `Person` JSON-LD, `robots.txt`, `sitemap.xml`, custom `404` page, and `React.lazy` + `Suspense` code splitting.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Framework** | React 19, TypeScript, Vite 6 |
| **Styling** | Tailwind CSS v4, CSS Custom Properties, `light-dark()` |
| **Motion** | Framer Motion 12, HTML5 Canvas 2D, CSS Scroll-Driven Animations |
| **Icons & Routing** | Lucide React, React Router v7 |
| **Deployment** | Vercel (auto-deploy from GitHub `main`), custom domain `chahatkumar.cv` |

---

## 📂 Featured Projects

| Project | Highlights | Source |
| :--- | :--- | :--- |
| **Multi-AI Comparison Platform** *(Flagship)* | Side-by-side prompt & response evaluation workspace | *Editable slot in `src/data/portfolioData.ts`* |
| **AI Disaster Monitoring System** | Real-time seismic simulation & disaster alert dashboard | [chahat777/Kamboj](https://github.com/chahat777/Kamboj) |
| **Water Usage Tracker** | Daily water consumption logging & conservation insights | [chahat777/Water-Usage-Tracker](https://github.com/chahat777/Water-Usage-Tracker) |
| **Smart Farming Recommendation System (CropSense AI)** | ML-based soil & climate crop advisory assistant | [chahat777/cropsense-ai](https://github.com/chahat777/cropsense-ai) |

---

## 💼 Experience Timeline

- **Campus Ambassador** — CampusCrew (`Dec 2026 – Present`)
- **Summer Intern (Artificial Intelligence)** — Syntecxhub (`Jul 2026`)
- **Summer Internship / Training** — COER University (`Jun – Jul 2026`)
- **Social Media Marketing Intern** — InAmigos Foundation (`Nov 2025`)
- **Artificial Intelligence Intern** — Codec Technologies India (`Jul – Aug 2025`)
- **Full Stack Web Development Intern** — Codec Technologies India (`Jun – Jul 2025`)
- **National-Level Hackathon Competitor & 3× Winner** (`2024 – Present`)

---

## 🗂️ Project Structure

```text
├── public/
│   ├── favicon.svg         # Custom CK monogram favicon
│   ├── profile.jpg         # Optimized portrait photo (800×880, ~90 KB)
│   ├── resume.pdf          # Original supplied resume PDF
│   ├── robots.txt          # Search engine crawl rules
│   └── sitemap.xml         # XML sitemap pointing to chahatkumar.cv
├── src/
│   ├── components/
│   │   ├── motion/         # AmbientCanvas, Magnetic, SpotlightCard, AnimatedCounter
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectModal.tsx
│   │   ├── ProjectVisual.tsx
│   │   ├── CloudSection.tsx
│   │   ├── Skills.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── ResumePreviewDialog.tsx
│   │   ├── ResumeDialog.tsx
│   │   ├── ScrollProgress.tsx
│   │   └── BackToTop.tsx
│   ├── config/siteConfig.ts
│   ├── data/portfolioData.ts
│   ├── hooks/useTheme.ts
│   ├── pages/
│   │   ├── HomePage.tsx
│   │   └── NotFoundPage.tsx
│   ├── index.css
│   └── main.tsx
├── vercel.json             # SPA rewrites, security headers (SAMEORIGIN for CV preview)
└── vite.config.ts
```

---

## 💻 Run Locally

```bash
# Clone the repository
git clone https://github.com/chahat777/chahat-kumar-portfolio.git
cd chahat-kumar-portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Type-check & build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 🌐 Deployment

This repository is connected directly to **Vercel** — every push to the `main` branch automatically builds (`npm run build`) and deploys to **`https://chahatkumar.cv`**.

- SPA fallback rewrites and security headers (`X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`) are configured in `vercel.json`.
- To update site links, email, or an optional public form endpoint, edit `src/config/siteConfig.ts`.
- To update projects, experience, skills, or achievements, edit `src/data/portfolioData.ts`.

---

## 📬 Connect With Me

- **Portfolio:** [https://chahatkumar.cv](https://chahatkumar.cv)
- **GitHub:** [https://github.com/chahat777](https://github.com/chahat777)
- **LinkedIn:** [https://www.linkedin.com/in/chahat-kumar-0134b2255/](https://www.linkedin.com/in/chahat-kumar-0134b2255/)
- **Google Developer Profile:** [me.developers.google.com](https://me.developers.google.com/u/116594539916646404616)
- **NEXORA Career Hub:** [https://nexora-career-hub.xyz](https://nexora-career-hub.xyz)
- **Email:** [chahatkumar0101@gmail.com](mailto:chahatkumar0101@gmail.com)

---

<div align="center">

**Developed by Chahat Kumar** · © 2026 Chahat Kumar

</div>
