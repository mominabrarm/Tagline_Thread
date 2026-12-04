import React, { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  ChevronDown,
  Lightbulb,
  Layers,
  Users,
  Sprout,
} from 'lucide-react'
import { LiveOrb } from '../ui/live-orb'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const PhilosophyTitleAnimation = lazy(() => import('../ui/PhilosophyTitleAnimation'))
const NeonGlyphs = lazy(() => import('../ui/NeonGlyphs'))
const HERO_ORB_COLORS = ['#FB5607', '#8338EC', '#E9ECEF']

const PHILOSOPHY_PRINCIPLES = [
  {
    num: '01',
    title: 'Intentional Creativity',
    desc: 'Ideas with a purpose, not just for the sake of being different.',
    accent: 'orange' as const,
    Icon: Lightbulb,
  },
  {
    num: '02',
    title: 'Meaningful Design',
    desc: 'Visuals and experiences that communicate, connect and build trust.',
    accent: 'purple' as const,
    Icon: Layers,
  },
  {
    num: '03',
    title: 'People Over Process',
    desc: 'Real conversations, shared ideas and a collaborative approach.',
    accent: 'orange' as const,
    Icon: Users,
  },
  {
    num: '04',
    title: 'Built to Last',
    desc: 'Digital foundations that can grow and adapt with your brand.',
    accent: 'purple' as const,
    Icon: Sprout,
  },
]

const HERO_PHILOSOPHY = [
  {
    num: '01',
    title: 'Ideas.',
    desc: 'Every great brand begins with a thought.',
    numberClass: 'text-[#FB5607] group-hover:drop-shadow-[0_0_8px_rgba(251,86,7,0.55)]',
  },
  {
    num: '02',
    title: 'Identity.',
    desc: 'Every thought deserves a distinctive voice.',
    numberClass: 'text-[#8338EC] group-hover:drop-shadow-[0_0_8px_rgba(131,56,236,0.6)]',
  },
  {
    num: '03',
    title: 'Impact.',
    desc: 'Every identity should leave a mark.',
    numberClass: 'text-[#E9ECEF] group-hover:drop-shadow-[0_0_8px_rgba(233,236,239,0.5)]',
  },
]

export const HeroAndPhilosophy: React.FC = () => {
  const reduced = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const heroContentRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLElement>(null)
  const backgroundRef = useRef<HTMLDivElement>(null)
  const [heroActive, setHeroActive] = useState(true)
  const [philosophyVisible, setPhilosophyVisible] = useState(false)

  // Hero refs
  const tagRef = useRef<HTMLDivElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const metricsRef = useRef<HTMLDivElement>(null)
  const bottomBarRef = useRef<HTMLDivElement>(null)

  // About refs
  const aboutHeadingRef = useRef<HTMLDivElement>(null)
  const principlesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = aboutRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setPhilosophyVisible(true)
        observer.disconnect()
      },
      { rootMargin: '250px' },
    )
    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const background = backgroundRef.current
    const about = aboutRef.current
    if (!background || !about) return

    const updateBackgroundActivity = (progress: number) => {
      const shouldBeActive = progress < 1
      setHeroActive((isActive) =>
        isActive === shouldBeActive ? isActive : shouldBeActive,
      )
    }

    const context = gsap.context(() => {
      gsap.to(background, {
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: about,
          start: 'top bottom',
          end: 'top 44%',
          scrub: 0.6,
          onUpdate: (self) => updateBackgroundActivity(self.progress),
          onRefresh: (self) => updateBackgroundActivity(self.progress),
        },
      })
    }, about)

    return () => context.revert()
  }, [reduced])

  // ─── Hero Staggered GSAP Entrance Animation ───
  useEffect(() => {
    if (reduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(tagRef.current, { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 0.6 }, 0.2)
        .fromTo(h1Ref.current, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.85 }, 0.35)
        .fromTo(subRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.75 }, 0.6)
        .fromTo(ctaRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.65 }, 0.8)
        .fromTo(metricsRef.current, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 1.0)
        .fromTo(
          '.hero-philosophy-number',
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power3.out' },
          1.03,
        )
        .fromTo(
          '.hero-philosophy-divider',
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.35, stagger: 0.08, ease: 'power2.out' },
          1.12,
        )
        .fromTo(
          '.hero-philosophy-title',
          { autoAlpha: 0, y: 8 },
          { autoAlpha: 1, y: 0, duration: 0.38, stagger: 0.08, ease: 'power3.out' },
          1.3,
        )
        .fromTo(
          '.hero-philosophy-description',
          { autoAlpha: 0, y: 7 },
          { autoAlpha: 1, y: 0, duration: 0.38, stagger: 0.08, ease: 'power3.out' },
          1.42,
        )
        .fromTo(
          '.hero-philosophy-footer',
          { autoAlpha: 0, y: 6 },
          { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' },
          1.65,
        )
        .fromTo(bottomBarRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.2)
    }, heroRef)

    return () => ctx.revert()
  }, [reduced])

  // ─── About GSAP Scroll Reveal Animation ───
  useEffect(() => {
    if (reduced || !aboutRef.current) return

    const ctx = gsap.context(() => {
      gsap.set(aboutHeadingRef.current, { autoAlpha: 0, x: -50 })
      gsap.set('.philosophy-principle-item', { autoAlpha: 0, x: 52 })
      gsap.set('.about-meta-tags', { autoAlpha: 0, x: 30 })
      gsap.set('.about-bottom-accent', { autoAlpha: 0 })

      gsap.to([heroContentRef.current, bottomBarRef.current], {
      autoAlpha: 0,
      y: -20,
      ease: 'power2.out',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top bottom',
        end: 'top 44%',
          scrub: 0.6,
        },
      })

      const reveal = gsap.timeline({
      scrollTrigger: {
        trigger: aboutRef.current,
        start: 'top 44%',
        end: 'top top',
        scrub: 0.6,
      },
      })

      reveal
      .to(aboutHeadingRef.current, {
        autoAlpha: 1,
        x: 0,
        duration: 0.5,
        ease: 'power3.out',
      })
        .fromTo(
          '.philosophy-principle-item',
          { autoAlpha: 0, x: 52 },
          {
            autoAlpha: 1,
            x: 0,
          duration: 0.45,
            ease: 'power3.out',
          stagger: 0.1,
          },
        0
        )
        .to(
        ['.about-meta-tags', '.about-bottom-accent'],
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.25,
            ease: 'power3.out',
          },
        '>-0.1'
        )
    }, aboutRef)

    return () => ctx.revert()
  }, [reduced])

  const handleNav = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const staticPhilosophyTitle = (
    <h2
      aria-hidden={philosophyVisible && !reduced}
      className="flex h-full items-center justify-center text-center font-manrope text-[clamp(1.35rem,6.6vw,5.5rem)] font-semibold leading-none tracking-[-0.06em]"
    >
      <span className="text-brand-ash">Tagline-</span>
      <span className="text-[#FB5607]">Thread</span>
    </h2>
  )

  return (
    <div
      id="hero-about-experience"
      className="relative w-full"
    >
      <div
        ref={backgroundRef}
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          display: heroActive ? 'block' : 'none',
          backgroundImage:
            'radial-gradient(ellipse at 68% 50%, rgba(131,56,236,0.12), transparent 42%), radial-gradient(ellipse at 34% 50%, rgba(251,86,7,0.12), transparent 48%)',
        }}
      >
        <Suspense fallback={null}>
          <NeonGlyphs
            colors={['#FB5607', '#8338EC', '#E9ECEF']}
            cellSize={22}
            depth={7}
            tilt={25}
            perspective={60}
            sway={0.15}
            speed={0.06}
            density={0.26}
            trails={0.08}
            glow={0.3}
            flicker={0.12}
            scramble={0.16}
            brightness={0.8}
            fade={0.75}
            aberration={0.12}
            opacity={0.6}
            mouseInteraction={true}
            burstOnClick={true}
            paused={!heroActive}
            dpr={1}
            className="z-0"
          />
        </Suspense>
      </div>

      {/* ═══ Content Stream Layer (Hero + About) ═══ */}
      <div className="relative z-10">
        {/* ─── 01 // HERO SECTION ─── */}
        <section
          ref={heroRef}
          id="hero"
          className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden pt-24 sm:pt-28 pb-5 sm:pb-6"
        >
          {/* Main Hero Grid */}
          <div ref={heroContentRef} className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 my-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Left Column: Typography & Action CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start space-y-5 pt-2 lg:pt-0">
              {/* Category Tag */}
              <div ref={tagRef} className="flex items-center gap-2.5">
                <span className="section-label text-brand-ash/80">
                  CREATIVE DIGITAL STUDIO
                </span>
                <span className="w-8 h-[1.5px] bg-[#FB5607] rounded-full shadow-[0_0_8px_#FB5607]" />
              </div>

              {/* Headline */}
              <h1
                ref={h1Ref}
                className="heading-hero text-brand-ash"
              >
                Ideas deserve
                <br />
                an{' '}
                <span
                  className="text-[#FB5607] neon-text-orange italic font-normal"
                  style={{ fontStyle: 'italic' }}
                >
                  identity.
                </span>
              </h1>

              {/* Subtitle */}
              <p
                ref={subRef}
                className="text-hero-desc text-muted max-w-lg"
              >
                Weaving creativity, strategy and technology into digital experiences that make brands unforgettable.
              </p>

              {/* CTAs */}
              <div ref={ctaRef} className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    handleNav('#contact')
                  }}
                  data-cursor="special"
                  className="btn-text inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FB5607] text-[#0C0E10]
                             shadow-[0_0_20px_rgba(251,86,7,0.45)] hover:shadow-[0_0_30px_rgba(251,86,7,0.65)]
                             hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-semibold"
                >
                  Start a Project <ArrowUpRight size={15} />
                </a>
                <a
                  href="#portfolio"
                  onClick={(e) => {
                    e.preventDefault()
                    handleNav('#portfolio')
                  }}
                  className="btn-text inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#181B1F]/70 backdrop-blur-md text-brand-ash
                             border border-brand-ash/15 hover:border-[#8338EC]/50 hover:bg-[#23272D]/80 transition-all duration-300"
                >
                  Explore Our Work
                </a>
              </div>

              {/* Philosophy statement replaces the former metrics band */}
              <div
                ref={metricsRef}
                aria-labelledby="hero-philosophy-label"
                className="w-full max-w-md border-t border-brand-ash/10 pt-3.5 sm:pt-4"
              >
                <h2
                  id="hero-philosophy-label"
                  className="section-label mb-3 text-[9px] tracking-[0.16em] text-muted sm:mb-3.5"
                >
                  01 — OUR PHILOSOPHY
                </h2>

                <div className="grid grid-cols-1 min-[480px]:grid-cols-3">
                  {HERO_PHILOSOPHY.map((item, index) => (
                    <article
                      key={item.num}
                      className="group relative grid min-w-0 grid-cols-[2.35rem_minmax(0,1fr)] items-start gap-x-3 border-b border-brand-ash/10 py-2.5 last:border-b-0 min-[480px]:block min-[480px]:border-0 min-[480px]:px-3 min-[480px]:py-0"
                    >
                      {index > 0 && (
                        <span
                          aria-hidden="true"
                          className="hero-philosophy-divider absolute left-0 top-0 hidden h-full w-px bg-brand-ash/20 min-[480px]:block"
                        />
                      )}
                      <span
                        className={`hero-philosophy-number row-span-2 block font-playfair text-[1.75rem] font-light leading-none tracking-[-0.06em] transition-[filter,opacity] duration-300 group-hover:brightness-125 motion-reduce:transition-none min-[480px]:mb-1.5 min-[480px]:row-auto ${item.numberClass}`}
                      >
                        {item.num}
                      </span>
                      <h3 className="hero-philosophy-title col-start-2 font-playfair text-[1.2rem] font-medium leading-tight tracking-[-0.035em] text-brand-ash min-[480px]:mb-1 min-[480px]:col-auto">
                        {item.title}
                      </h3>
                      <p className="hero-philosophy-description col-start-2 pt-0.5 font-manrope text-[11px] font-normal leading-[1.45] text-muted min-[480px]:col-auto min-[480px]:pt-0">
                        {item.desc}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="hero-philosophy-footer mt-2.5 flex items-center justify-between gap-3 border-t border-brand-ash/[0.08] pt-2.5 font-grotesk text-[8px] uppercase tracking-[0.12em] text-muted sm:text-[9px]">
                  <span>THOUGHTFULLY CREATED.</span>
                  <span>INTENTIONALLY BUILT.</span>
                </div>
              </div>
            </div>

            {/* Right Column: Open focal space for the neon glyph effect */}
            <div className="lg:col-span-6 relative flex w-full h-[360px] items-center justify-center sm:h-[440px] lg:h-[540px] pointer-events-none">
              <LiveOrb
                variant="white"
                size={280}
                className="pointer-events-auto"
              />
            </div>
          </div>

          {/* Bottom Status & Scroll Indicator Bar */}
          <div
            ref={bottomBarRef}
            className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between pt-4 border-t border-brand-ash/[0.06]"
          >
            <div className="hidden sm:block w-36" />
            <button
              onClick={() => handleNav('#about')}
              className="flex flex-col items-center gap-1 group cursor-pointer"
              aria-label="Scroll to explore philosophy"
            >
              <div className="w-3.5 h-6 rounded-full border border-brand-ash/40 flex items-start justify-center p-0.5 group-hover:border-[#FB5607] transition-colors">
                <span className="w-0.5 h-1.5 bg-[#FB5607] rounded-full animate-bounce" />
              </div>
              <span className="font-manrope text-[11px] text-muted tracking-wider group-hover:text-brand-ash transition-colors">
                Scroll to Explore
              </span>
              <ChevronDown size={12} className="text-[#FB5607] animate-pulse" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-px bg-brand-ash/20" />
              <span className="font-grotesk text-[10px] tracking-[0.14em] text-muted uppercase">
                WHERE IDEAS ARE WOVEN INTO IDENTITY.
              </span>
            </div>
          </div>
        </section>

        {/* ─── 02 // ABOUT SECTION (OUR PHILOSOPHY) ─── */}
        <section
          ref={aboutRef}
          id="about"
          className="relative w-full py-12 sm:py-16 px-4 lg:px-8 overflow-hidden"
        >
          <div className="max-w-7xl mx-auto">
            {/* Section Heading */}
            <div ref={aboutHeadingRef} className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="section-label text-muted">
                  02 / OUR PHILOSOPHY
                </span>
                <div className="w-16 h-0.5 bg-gradient-to-r from-[#FB5607] to-[#8338EC] rounded-full shadow-[0_0_8px_#FB5607]" />
              </div>
              <div className="relative flex h-[112px] w-full items-center justify-center sm:h-[145px] lg:h-[190px]">
                {reduced || !philosophyVisible ? (
                  staticPhilosophyTitle
                ) : (
                  <>
                    <h2 className="sr-only">Tagline-Thread</h2>
                    <Suspense fallback={staticPhilosophyTitle}>
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full -translate-x-[5.5%] items-center justify-center"
                      >
                        <PhilosophyTitleAnimation
                          text="Tagline - "
                          fontFamily="Seoge UI"
                          fontWeight={500}
                          fontSize={150}
                          letterSpacing={-0.05}
                          align="right"
                          color="#E9ECEF"
                          accentColor="#FB5607"
                          reveal="letter"
                          reach={180}
                          softness={0.7}
                          dashLength={4}
                          dashGap={2}
                          strokeWidth={1.5}
                          lineStyle="dashed"
                          specks={8}
                          selection
                          labels={true}
                          draggable
                          clickKick={true}
                          intro="none"
                          guides={true}
                          sweep={true}
                          style={{ width: '55%' }}
                        />
                        <PhilosophyTitleAnimation
                          text="Thread"
                          fontFamily="Seoge UI"
                          fontWeight={500}
                          fontSize={150}
                          letterSpacing={-0.05}
                          align="left"
                          color="#FB5607"
                          accentColor="#8338EC"
                          reveal="letter"
                          reach={180}
                          softness={0.7}
                          dashLength={4}
                          dashGap={2}
                          strokeWidth={1.5}
                          lineStyle="dashed"
                          specks={8}
                          selection
                          labels={true}
                          draggable
                          clickKick={true}
                          intro="none"
                          guides={true}
                          sweep={true}
                          style={{ width: '45%', marginLeft: '-5%' }}
                        />
                      </div>
                    </Suspense>
                  </>
                )}
              </div>
              <p className="text-body mb-8 max-w-3xl text-[clamp(0.9rem,1vw,1rem)] leading-[1.65] text-muted">
                We believe every brand has a story worth telling. Our philosophy is to transform ideas into meaningful digital experiences through thoughtful design, creative storytelling and purposeful technology.
              </p>
            </div>

            {/* Four Philosophy Principles in a 2-by-2 grid */}
            <div ref={principlesRef} className="grid grid-cols-2 gap-x-5 sm:gap-x-8">
              {PHILOSOPHY_PRINCIPLES.map((p) => {
                const isOrange = p.accent === 'orange'
                const accentHex = isOrange ? '#FB5607' : '#8338EC'
                const IconComponent = p.Icon

                return (
                  <div
                    key={p.num}
                    className="philosophy-principle-item group flex flex-col items-start gap-3 border-t border-brand-ash/[0.08] py-4 transition-all duration-300 sm:flex-row sm:gap-4 sm:py-5"
                  >
                    {/* Glowing Glass Icon Badge */}
                    <div
                      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
                      style={{
                        background: isOrange
                          ? 'linear-gradient(135deg, rgba(251,86,7,0.18), rgba(24,27,31,0.7))'
                          : 'linear-gradient(135deg, rgba(131,56,236,0.18), rgba(24,27,31,0.7))',
                        backdropFilter: 'blur(16px)',
                        border: `1px solid ${accentHex}40`,
                        boxShadow: `0 0 20px -5px ${accentHex}35, inset 0 1px 0 rgba(255,255,255,0.08)`,
                      }}
                    >
                      <IconComponent
                        size={18}
                        style={{
                          color: accentHex,
                          filter: `drop-shadow(0 0 8px ${accentHex}90)`,
                        }}
                      />
                    </div>

                    {/* Content Block */}
                    <div className="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <span className="font-grotesk text-xs font-semibold tracking-wider text-muted">
                          {p.num}
                        </span>
                        <div
                          className="h-3.5 w-[2px] rounded-full"
                          style={{
                            background: accentHex,
                            boxShadow: `0 0 6px ${accentHex}`,
                          }}
                        />
                        <h3 className="card-heading text-[clamp(0.9rem,1.3vw,1.2rem)] leading-tight tracking-tight text-brand-ash transition-colors group-hover:text-brand-ash">
                          {p.title}
                        </h3>
                      </div>
                      <p className="card-desc text-[clamp(0.78rem,1vw,0.95rem)] leading-[1.5] text-muted sm:pl-7">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Bottom Meta Tags */}
            <div className="about-meta-tags mt-4 flex flex-wrap items-center justify-start gap-x-2 gap-y-1 border-t border-brand-ash/[0.08] pt-4 font-grotesk text-[9px] uppercase tracking-[0.08em] text-muted sm:gap-x-3 sm:text-[10px] sm:tracking-[0.12em]">
              <span>STRATEGY</span>
              <span>/</span>
              <span>DESIGN</span>
              <span>/</span>
              <span>TECHNOLOGY</span>
              <span>/</span>
              <span>TOGETHER</span>
            </div>
          </div>

          {/* Bottom Gradient Accent Line */}
          <div className="about-bottom-accent max-w-7xl mx-auto mt-8">
            <div className="w-24 h-0.5 bg-gradient-to-r from-[#FB5607] to-[#8338EC] rounded-full opacity-60" />
          </div>
        </section>
      </div>
    </div>
  )
}
