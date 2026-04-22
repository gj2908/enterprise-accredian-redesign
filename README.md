# Accredian Enterprise — Redesigned

A pixel-polished, fully responsive clone-and-redesign of [enterprise.accredian.com](https://enterprise.accredian.com), built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

---

## Setup Instructions

### Prerequisites
- Node.js 18.17+ 
- npm or yarn

### Install & Run

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) and it auto-deploys on push.

---

## Project Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   ├── enquiry/route.ts      # POST /api/enquiry — contact form handler
│   │   ├── programs/route.ts     # GET /api/programs — program catalog
│   │   └── stats/route.ts        # GET /api/stats — platform stats
│   ├── globals.css               # Global styles, CSS variables, custom components
│   ├── layout.tsx                # Root layout with metadata + font loading
│   ├── page.tsx                  # Main landing page (composes all sections)
│   ├── loading.tsx               # Loading UI
│   └── not-found.tsx             # 404 page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Sticky nav with Solutions dropdown + mobile menu
│   │   └── Footer.tsx            # Dark footer with links, contact, socials
│   ├── sections/
│   │   ├── HeroSection.tsx       # Above-fold hero with dashboard preview
│   │   ├── PartnersSection.tsx   # Infinite marquee of partner logos
│   │   ├── StatsSection.tsx      # Animated count-up stats
│   │   ├── FeaturesSection.tsx   # 8-card feature grid + integrations strip
│   │   ├── ProgramsSection.tsx   # Filterable program catalog (API-driven)
│   │   ├── HowItWorksSection.tsx # 4-step process timeline
│   │   ├── TestimonialsSection.tsx # Customer testimonial grid
│   │   ├── PricingSection.tsx    # 3-tier pricing cards (API-driven)
│   │   ├── CTASection.tsx        # Full-width conversion section
│   │   └── ContactSection.tsx    # Contact form + info panel
│   └── ui/
│       ├── Badge.tsx
│       ├── Button.tsx
│       └── Card.tsx
├── lib/
│   ├── api.ts                    # Mock API layer (typed fetch functions)
│   └── useScrollReveal.ts        # Intersection Observer scroll hook
├── tailwind.config.js            # Custom brand colors, shadows, animations
├── vercel.json                   # Vercel deployment config
└── README.md
```

---

## Approach Taken

### Design Philosophy
The redesign moves from the original's neutral indigo palette to a bolder, more distinctive **electric blue (`#0057FF`) + teal accent (`#00D4AA`)** system — a pairing that reads as trustworthy and innovative rather than generic SaaS.

Key visual upgrades:
- **Typography**: Replaced Sora/DM Sans with **Bricolage Grotesque** (display) + **Plus Jakarta Sans** (body) — both more characterful and contemporary
- **Backgrounds**: Dot-grid radial pattern instead of line grids; blue radial glows on hero; tonal `#F6F8FC` alternating sections
- **Cards**: Rounded-2xl with hover states that reveal gradient top borders and brand-colored shadows
- **Hero**: Wavy teal underline on the headline word, gradient progress bars in the dashboard preview, animated live indicator
- **CTA Section**: Diagonal gradient background with dot-grid overlay and teal blob accents instead of flat indigo
- **Footer**: Deeper dark `#050A18` with subtle borders for refinement

### Component Architecture
- All sections are **pure functional components** using hooks
- Data-dependent sections (Programs, Testimonials, Pricing, Stats, Partners) fetch via `lib/api.ts` — swappable between mock and real API with a single URL change
- Scroll animations use a custom `useScrollReveal` IntersectionObserver hook (`.reveal` / `.reveal.visible` CSS classes)
- The contact form POSTs to `/api/enquiry` (Next.js Route Handler) with full server-side validation

### API Layer
`lib/api.ts` exports typed async functions that simulate real API latency (100–800ms). Each maps to a corresponding `/app/api/*/route.ts` Route Handler. In production, replace `setTimeout` mocks with database queries or third-party calls (HubSpot, Salesforce, etc.).

---

## AI Usage

Claude (Anthropic) was used throughout this build for:

1. **Component scaffolding** — generating the initial structure of each section component based on content parity with the live site
2. **Design token decisions** — selecting the color palette, font pairing, and spacing scale
3. **Tailwind class generation** — translating design intent (e.g. "soft glow shadow for brand cards") into precise utility combinations
4. **TypeScript interface definitions** — generating consistent typed interfaces for all API data shapes
5. **Responsive layout logic** — generating grid/flex patterns for mobile-first breakpoints
6. **Animation keyframes** — writing the `float`, `marquee`, `fadeUp`, and `pulse-ring` CSS keyframes

All AI-generated code was reviewed, adjusted, and integrated by hand — with particular attention to accessibility, semantic HTML, and visual consistency across sections.

---

## Improvements With More Time

### Performance
- [ ] Add `next/image` for all avatar and logo assets (currently SVG/CSS only)
- [ ] Implement ISR (Incremental Static Regeneration) for the programs and pricing API routes
- [ ] Add `<Suspense>` boundaries with streaming for data-fetching sections
- [ ] Lazy-load below-fold sections with dynamic imports

### Features
- [ ] Connect contact form to a real CRM (HubSpot / Salesforce) via server action
- [ ] Add program detail modal/drawer with full curriculum view
- [ ] Implement real search + filter with URL state (`useSearchParams`)
- [ ] Add a cookie consent banner (GDPR compliance)
- [ ] Dark mode toggle using `next-themes`

### UX/Animations
- [ ] Add `framer-motion` for page transitions and staggered card reveals
- [ ] Implement scroll-triggered counter animations via the `useScrollReveal` hook (currently CSS-only)
- [ ] Add a sticky "Get Demo" floating CTA on mobile

### Testing & Quality
- [ ] Add Playwright E2E tests for form submission and navigation
- [ ] Add Jest + React Testing Library unit tests for key components
- [ ] Set up Storybook for component documentation
- [ ] Accessibility audit with axe-core; target WCAG 2.1 AA

### Infrastructure
- [ ] Add environment variables for API endpoints (`.env.local` template)
- [ ] Set up CI/CD pipeline with GitHub Actions (lint → test → deploy)
- [ ] Add Sentry for error monitoring in production
