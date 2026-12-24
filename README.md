# Chahat Kumar — Personal Developer Portfolio

Production-ready, recruiter-focused personal portfolio website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **React Router**.

## Features

- **Dark & Light Theme**: Deep obsidian/charcoal default with electric blue & violet accents and a sleek light theme option persisted in `localStorage` with zero FOUC.
- **Sticky Navigation & Scroll Spy**: Glass top bar, active section highlighting, responsive mobile drawer, scroll progress indicator (native CSS scroll-driven animation with JS fallback), and back-to-top button.
- **Complete Sections**: Hero (animated role cycle + monogram portrait frame), About & Education (`COER University`, `NEXORA Career Hub`), Experience Timeline, Projects Showcase (filterable + native `<dialog>` case-study modal), Dedicated Google Cloud Section (`5945+` skill points, BigQuery, Cloud Healthcare API, Google Cloud Arcade), Technical Stack, Achievements & Certifications, and Accessible Contact Form.
- **SEO & Accessibility**: Open Graph, Twitter Card, `Person` JSON-LD structured data, configurable canonical URL, `robots.txt`, `sitemap.xml`, custom `CK` SVG favicon, skip link, semantic landmarks, `:user-invalid` validation with `aria-invalid` sync, and custom `404` page.
- **Honest Assets**: Zero fabricated resumes, project URLs, testimonials, or fake metrics.

## Before Deploying — Personal Assets Checklist

1. **Add your exact Resume PDF**
   - Place your original PDF file at: `public/resume.pdf`
   - Both the navbar **Resume** button and hero **Download Resume** button automatically detect and download it as `Chahat_Kumar_Resume.pdf`.
   - Until that file exists, clicking Download Resume opens an informative dialog rather than serving a broken 404 download.

2. **Add your Profile Photograph (optional)**
   - Place your portrait image at: `public/profile.jpg`
   - In `src/config/siteConfig.ts`, update `profileImageUrl: '/profile.jpg'`.

3. **Add verified Project URLs (optional)**
   - Open `src/data/portfolioData.ts` and replace `githubUrl: null` / `liveDemoUrl: null` ONLY with your actual verified repository and demo URLs.

4. **Update your Custom Domain for SEO**
   - Replace `https://your-domain.example` in:
     - `index.html` (`canonical`, `og:url`, and JSON-LD `url`)
     - `public/robots.txt`
     - `public/sitemap.xml`
     - `src/config/siteConfig.ts` (`canonicalUrl`)

5. **Optional Contact Form Backend**
   - By default the form validates client-side and lets visitors launch their email app (`mailto:chahatkumar0101@gmail.com`) or copy the formatted message—with zero exposed secrets.
   - To enable direct inbox delivery later, create a public Formspree or Web3Forms endpoint and set `contactFormEndpoint` in `src/config/siteConfig.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Vercel Deployment

1. Push this repository to GitHub.
2. Go to https://vercel.com/new and import the repository.
3. Framework Preset: **Vite** (Build Command: `npm run build`, Output Directory: `dist`).
4. Click **Deploy**. SPA rewrites and security headers are preconfigured in `vercel.json`.
5. Under **Project Settings → Domains**, add your custom domain and configure the DNS records Vercel provides (A record / CNAME).
