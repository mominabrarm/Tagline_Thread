# Tagline-Thread — Creative Digital Agency Website

> **"Where ideas are woven into identity"**

A complete, production-quality React website for Tagline-Thread, a futuristic creative digital agency specializing in websites, branding, social media management and marketing.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v3 |
| Animations | GSAP + ScrollTrigger |
| WebGL effects | OGL + the isolated topology iframe |
| Icons | Lucide React |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Floating pill navbar with mobile menu
│   │   └── Footer.tsx          # Complete footer with all links
│   ├── ElectricLogo.jsx        # OGL-powered animated brand mark
│   ├── sections/
│   │   ├── HeroAndPhilosophy.tsx # Hero and philosophy
│   │   ├── OurApproach.tsx       # Scroll-linked five-step process
│   │   ├── Services.tsx          # Service cards and details
│   │   ├── Portfolio.tsx         # Selected work and case studies
│   │   ├── WhyTaglineThread.tsx  # Studio differentiators
│   │   └── Contact.tsx           # Contact form and direct channels
│   └── ui/
│       ├── AsciiStream.tsx
│       ├── CaseStudyModal.tsx
│       ├── FooterWave.tsx
│       ├── PhilosophyTitleAnimation.tsx
│       ├── ProjectCard.tsx
│       ├── SectionHeading.tsx
│       ├── topology-field.tsx
│       └── WhatsAppButton.tsx
├── data/
│   ├── contact.ts             # Contact details and form configuration
│   ├── services.ts            # Service definitions
│   └── projects.ts            # Portfolio project data
├── hooks/
│   └── useReducedMotion.ts    # Respects prefers-reduced-motion
└── styles/
    └── globals.css            # Tailwind directives + base styles
```

---

## Configuration

Copy `.env.example` to `.env.local` and set your contact details and
`VITE_WEB3FORMS_ACCESS_KEY`. Configure the same values in your deployment environment;
do not commit the Web3Forms access key. The contact form submits directly to Web3Forms
without a custom backend.
Submissions include the selected disciplines, contact details, project brief, and the
sender's email as the reply-to address.

### Portfolio Assets

Replace placeholder visuals in `src/data/projects.ts` and `ProjectCard.tsx`:

| Project | Placeholder | Action |
|---------|------------|--------|
| AURA CYBERNETICS | SVG gradient | Add real screenshot |
| SOLARIS COGNITION | SVG gradient | Add real screenshot |
| VORTEX AUDIO LABS | SVG gradient | Add real screenshot |
| CHRONO STUDIO | SVG gradient | Add real screenshot |

Place images in `public/assets/` and reference them as `/assets/project-name.jpg`.

---

## Brand Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `brand-bg` | `#0a0c0d` | Main background |
| `brand-ash` | `#E9ECEF` | Primary text |
| `brand-orange` | `#FF5400` | CTAs and highlights |
| `brand-purple` | `#8824FF` | Secondary accents |
| `surface-base` | `#0C0E10` | Sunken panels |
| `surface-card` | `#181B1F` | Cards |
| `muted` | `#9BA3AF` | Secondary text, metadata |

---

## Sections

| # | Section | ID |
|---|---------|-----|
| 1 | Navigation | — |
| 2 | Hero | `#hero` |
| 3 | Philosophy | `#about` |
| 4 | Our Approach | `#the-engine` |
| 5 | Services | `#services` |
| 6 | Our Work | `#our-work` |
| 7 | Why Tagline-Thread | `#process` |
| 8 | Contact | `#contact` |
| 9 | Footer | — |

---

## Animations

| Feature | Implementation |
|---------|---------------|
| Hero entrance | GSAP timeline, staggered fade-up |
| Section reveals | GSAP ScrollTrigger (once, threshold 80%) |
| Our Approach cards | Scroll-linked GSAP animation |
| Service card hover | CSS mouse-tracking radial gradient |
| Portfolio reveals | GSAP stagger on scroll |
| Topology background | One deferred, persistent iframe instance |
| Electric brand mark | Lazy-loaded OGL canvas effect |
| Navbar active state | IntersectionObserver |
| Reduced motion | `useReducedMotion` hook, disables GSAP |
| WebGL fallback | Static SVG art when WebGL unavailable |

---

## Accessibility

- Semantic HTML (`header`, `main`, `section`, `footer`, `nav`)
- Skip-to-content link
- `aria-label` on all icon-only buttons
- `aria-current="page"` on active nav links
- Form labels with `for`/`id` pairs
- `prefers-reduced-motion` respected
- Focus-visible ring styles
- Color not used as sole information carrier

---

## Performance Notes

- Animated canvas effects are deferred until their sections approach
- Canvas frame rates and pixel density are capped on constrained devices
- ScrollTrigger instances cleaned up on unmount (`ctx.revert()`)
- GSAP contexts scoped to component refs
- Images use `object-cover` with explicit dimensions
- Tailwind purges unused classes in production build

---

## Development

```bash
npm run dev      # http://localhost:5173
npm run build    # Production build → dist/
npm run preview  # Preview production build
```

---

*Built with React, Vite, Tailwind CSS, GSAP, and OGL*
*Tagline-Thread Creative Studio © 2025*

