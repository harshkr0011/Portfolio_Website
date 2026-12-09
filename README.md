# Harsh Kumar — 3D Glassmorphism Portfolio

Personal developer portfolio for **Harsh Kumar** ([harshkr0011.in](https://harshkr0011.in)), built with **Next.js 15 App Router**, **React 18**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Features a multi-tier 3D Glassmorphism design system, physical stacked-card layers, interactive desktop cursor lighting, a 3D experience timeline, verified project case studies, credentials gallery, engineering blog, and a Resend-powered inquiry form.

---

## Key Features

### Visual & 3D Glassmorphism Experience
- **Multi-Tier Glassmorphism Design System:** Layered translucent surfaces (`glass-tier-1`, `glass-tier-2`, `glass-tier-3`, `glass-floating`, `glass-accent`) with depth-calibrated `backdrop-filter`, specular rim highlights, and ambient shadows.
- **Lightweight 3D Architectural Environment:** GPU-friendly CSS 3D perspective grid, subtle film grain, scroll-linked parallax glass shards, and CSS-variable pointer lighting (`src/components/3d/ambient-3d-background.tsx`).
- **Reusable Stacked 3D Card System:** `StackedCards` and `TiltGlassCard` supporting cursor-tracking `rotateX`/`rotateY` perspective tilt, physical stacked backing plates, hover elevation, localized radial glare, and an interactive **3D Stack Grid / Interactive Deck** switcher.
- **Desktop Interactive Cursor:** Precision center dot, spring-interpolated outer glass ring, subtle magnetic button attraction, and contextual project/certificate inspection labels (`src/components/shared/interactive-cursor.tsx`)—disabled cleanly on touch devices and `prefers-reduced-motion`.
- **Floating Frosted Navigation & Smooth Scroll:** Active section tracking pill via Framer Motion `layoutId`, Lenis smooth scrolling, and responsive mobile drawer.

### Portfolio Sections & Routes
- **Hero (`#home`):** Cinematic introduction, floating glass portrait composition with tech badges, telemetry counters (`GitHub`, `LeetCode`, `Credly`), and an optional Gemini-powered `AIWelcome` greeting.
- **About & Technical Stack (`#about`, `#skills`):** Profile overview and categorized interactive stack matrix (`Frontend Engineering`, `Backend & APIs`, `Databases & Cloud`, `AI, Languages & Tooling`).
- **Projects (`#projects` & `/projects/[slug]`):** Flagship 3D case studies (`PharmaCare`, `Innovation Platform`, `AutoQA Agent`), category-filtered catalog, interactive architecture modal, and dedicated SSG project pages.
- **Experience & Accenture Milestone (`#experience`, `#accenture`):** Scroll-driven 3D vertical timeline with floating organization nodes and a dedicated Accenture campus selection milestone showcase.
- **Certifications & Achievements (`#certifications`, `#achievements`):** Filterable 3D certificate gallery with lightbox viewer, expandable 18 verified MongoDB Credly skill badges drawer, and community impact highlights.
- **Education & Engineering Activity (`#education`, `#activity`):** Academic milestones and GitHub/LeetCode breakdown metrics.
- **Blog (`/blog` & `/blog/[slug]`):** Markdown engineering articles with Prism syntax highlighting and dynamic table of contents.
- **Get In Touch (`#contact`):** Broad inquiry form (Name, Email, Inquiry Type, Company/Organization, Phone/WhatsApp/LinkedIn, Timeline, Engagement/Budget, Subject, Message) backed by Zod validation, rate limiting, and Resend email delivery, alongside direct social channels (LinkedIn, GitHub, X/Twitter, Instagram, Facebook, YouTube, and Discord `harshkr0011`).

### Security Hardening
- Configured HTTP security headers (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`) and `poweredByHeader: false` in `next.config.ts`.
- Centralized Server Action validation, HTML/JSON-LD escaping, referrer sanitization, and sliding-window rate limiting in `src/lib/security.ts`.
- Documented security assessment, test cases, and remediation logs in `SECURITY_AUDIT_REPORT.md`, `VULNERABILITY_REGISTER.md`, `SECURITY_TEST_CASES.md`, `REMEDIATION_LOG.md`, and `TEST_EXECUTION_REPORT.md`.

---

## Tech Stack

- **Framework & Language:** Next.js `15.5.29` (App Router), React `18`, TypeScript `5`
- **Styling & Motion:** Tailwind CSS `3.4`, Framer Motion `11`, Lenis, Lucide React, Radix UI (`Dialog`, `Sheet`, `Toast`, `Label`, `Slot`)
- **Forms & Validation:** React Hook Form, Zod
- **Email & AI:** Resend (`RESEND_API_KEY`), Google Genkit (`@genkit-ai/googleai`, optional `GOOGLE_GENAI_API_KEY`)
- **Blog Rendering:** `react-markdown`, `remark-gfm`, `react-syntax-highlighter`

---

## Getting Started

### Prerequisites
- Node.js `20+` (tested on `v24.18.0`)
- npm

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/harshkr0011/Portfolio_Website.git
   cd Portfolio_Website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Copy `.env.example` to `.env.local` and fill in your credentials:
   ```env
   # Resend API key for the Get In Touch form
   RESEND_API_KEY=your_resend_api_key

   # Destination email for incoming inquiries
   CONTACT_EMAIL=harshkr0011@gmail.com

   # Optional: Custom verified Resend sender (defaults to onboarding@resend.dev)
   CONTACT_FROM_EMAIL=

   # Optional: Google Gemini API key for AIWelcome personalization
   GOOGLE_GENAI_API_KEY=
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:9003](http://localhost:9003) in your browser.

---

## Available Scripts

```bash
npm run dev            # Start Next.js dev server with Turbopack on port 9003
npm run build          # Create production build
npm run start          # Start production server
npm run typecheck      # Run TypeScript type checks (tsc --noEmit)
npm run test:security  # Run targeted security unit tests (node --test)
npm run genkit:dev     # Start Genkit developer UI for AI flows
```

You can also run the live HTTP header & headless Chrome functional regression suite after building:
```bash
npm run build && node tests/regression-live.mjs
```

---

## Project Structure

```text
Portfolio_Website/
├── public/
│   ├── assets/                 # Profile, project, certificate, and organization assets
│   ├── Favicon.jpg / .ico      # Site icons
│   └── HK_Resume_Special.pdf   # Resume PDF
├── src/
│   ├── ai/                     # Genkit AI setup & personalized-welcome flow
│   ├── app/
│   │   ├── actions.ts          # Hardened Server Actions (welcome & contact email)
│   │   ├── blog/               # Engineering blog listing & [slug] pages
│   │   ├── projects/[slug]/    # Dynamic project case study pages
│   │   ├── globals.css         # Multi-tier 3D glassmorphism design tokens & utilities
│   │   ├── layout.tsx          # Root layout, metadata, JSON-LD, and ClientShell
│   │   └── page.tsx            # Main portfolio landing page
│   ├── components/
│   │   ├── 3d/                 # Ambient3DBackground
│   │   ├── blog/               # Markdown PostBody & TableOfContents
│   │   ├── sections/           # Hero, About, Projects, Experience, Accenture, Certs, Achievements, Education, Activity, Contact
│   │   ├── shared/             # Header, Footer, StackedCards, TiltGlassCard, InteractiveCursor, ClientShell
│   │   └── ui/                 # Active Radix/shadcn UI primitives
│   ├── data/
│   │   ├── profile.ts          # Verified portfolio profile, projects, experience, certs & metrics
│   │   └── index.ts            # Profile exports & blog post data
│   ├── hooks/                  # use-toast hook
│   └── lib/
│       ├── security.ts         # Validation schemas, sanitizers, rate limiter & URL guards
│       └── utils.ts            # Class merging & slugify helpers
├── tests/
│   ├── security.test.mts       # Unit tests for validation, XSS/JSON-LD escaping & rate limiting
│   └── regression-live.mjs     # Live security header & Chrome CDP functional QA runner
├── next.config.ts              # Security headers, image remotePatterns & Next config
└── package.json
```

---

## Deployment (Vercel)

1. Connect the GitHub repository to **Vercel**.
2. Add `RESEND_API_KEY` and `CONTACT_EMAIL` (and optionally `CONTACT_FROM_EMAIL` / `GOOGLE_GENAI_API_KEY`) under **Project Settings → Environment Variables**.
3. Push to `master` to trigger an automatic production build and deployment.

> **Resend Tip:** When using Resend's default `onboarding@resend.dev` sender, `CONTACT_EMAIL` must match your Resend account's verified email address. To deliver to any inbox using `@harshkr0011.in`, verify the domain in **Resend → Domains** and set `CONTACT_FROM_EMAIL`.

---

## Contact

- **Website:** [https://harshkr0011.in](https://harshkr0011.in)
- **Email:** harshkr0011@gmail.com
- **LinkedIn:** [harsh-kumar-1b359b21a](https://www.linkedin.com/in/harsh-kumar-1b359b21a/)
- **GitHub:** [harshkr0011](https://github.com/harshkr0011)
- **Discord:** `harshkr0011`
