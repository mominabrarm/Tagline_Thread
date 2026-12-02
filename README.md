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
│       ├── FooterWave.tsx
│       ├── PhilosophyTitleAnimation.tsx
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

The Our Work section currently features the live Vega Miti and Ink&Post websites in
interactive embedded previews. Visitors can also open either site in a new tab.

### Cloudinary project media

Set `VITE_CLOUDINARY_CLOUD_NAME` in `.env` (and in your hosting provider's environment
variables) to the Cloudinary cloud name shown in the Cloudinary Console. The Our Work
gallery builds optimized image and video delivery URLs from this value. This value is
also listed in `.env.example`.

The current Cloudinary Media Library folder layout is:

- `home/Tagline-Thread/images`
- `home/Tagline-Thread/videos`

The frontend does not have permission to enumerate a Cloudinary folder by its folder
name. Add each asset's **Public ID** from Cloudinary to the appropriate project's
`media` array in `src/data/projects.ts`; use `type: 'image'` for images and
`type: 'video'` for videos. For example, replace a project's empty array with:

```ts
media: [
  {
    type: 'image',
    publicId: 'replace-with-the-actual-image-public-id',
    alt: 'Describe the image',
    desc: 'A short description shown with the selected image.',
  },
  {
    type: 'video',
    publicId: 'replace-with-the-actual-video-public-id',
    alt: 'Describe the video',
    desc: 'A short description shown with the selected video.',
  },
],
```

Use the exact Public ID shown for each asset in Cloudinary; with dynamic folder mode,
the Media Library folder path and Public ID may differ. For example, the current
assets in `home/Tagline-Thread/images` and `home/Tagline-Thread/videos` use their
filename as the Public ID, without the folder prefix. The app builds optimized
delivery URLs from those IDs, and videos render with player controls.

The browser only needs the cloud name and public asset IDs for delivery. Do not put
Cloudinary API keys or API secrets in `.env` variables prefixed with `VITE_`, source
code, or any frontend bundle. They are not needed to display public assets. If you
need to view API credentials, find the API Key and API Secret in the Cloudinary
Console's Settings/API Keys page; this current website integration does not use either.
If you later add authenticated uploads, store them only in a server-side environment
as `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET` (without a `VITE_` prefix). This
project has no backend to hold them. For the current setup, upload media in the
Cloudinary Media Library, where you create the folders above.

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

