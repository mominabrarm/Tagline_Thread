import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Target,
  Layers,
  Box,
  Rocket,
  TrendingUp,
  ArrowUpRight,
  Laptop,
  Megaphone,
  Users,
  Video,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface StepData {
  num: string
  title: string
  desc: string
  tags: string[]
  preview: 'discover' | 'plan' | 'create' | 'deliver' | 'grow'
  accent: 'orange' | 'purple'
  icon: LucideIcon
}

const STEPS: StepData[] = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Understand before we create.',
    tags: ['Audience', 'Goals', 'Vision'],
    preview: 'discover',
    accent: 'orange',
    icon: Target,
  },
  {
    num: '02',
    title: 'Plan',
    desc: 'Every detail gets a direction.',
    tags: ['Strategy', 'Structure', 'Direction'],
    preview: 'plan',
    accent: 'purple',
    icon: Layers,
  },
  {
    num: '03',
    title: 'Create',
    desc: 'Ideas take their visual form.',
    tags: ['Design', 'Build', 'Refine'],
    preview: 'create',
    accent: 'orange',
    icon: Box,
  },
  {
    num: '04',
    title: 'Deliver',
    desc: 'Built, tested and ready to go.',
    tags: ['Test', 'Launch', 'Handover'],
    preview: 'deliver',
    accent: 'purple',
    icon: Rocket,
  },
  {
    num: '05',
    title: 'Grow',
    desc: 'Good work keeps getting better.',
    tags: ['Analyze', 'Optimize', 'Scale'],
    preview: 'grow',
    accent: 'orange',
    icon: TrendingUp,
  },
]

const CARD_LAYOUT = [
  { x: 31, y: 33, rotation: -7 },
  { x: 69, y: 30, rotation: 6 },
  { x: 50, y: 77, rotation: -3 },
  { x: 29, y: 67, rotation: 5 },
  { x: 71, y: 67, rotation: -6 },
]

const SERVICE_TAGS = [
  { label: 'Websites', icon: Laptop },
  { label: 'Marketing', icon: Megaphone },
  { label: 'Social Media', icon: Users },
  { label: 'Content', icon: Video },
  { label: 'And More', icon: Sparkles },
]

export const OurApproach: React.FC = () => {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const processRowRef = useRef<HTMLDivElement>(null)
  const fanRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLUListElement>(null)
  const bannerRef = useRef<HTMLDivElement>(null)
  const [activeCard, setActiveCard] = useState(0)
  const activeCardRef = useRef(0)

  const updateActiveCard = (index: number) => {
    if (activeCardRef.current === index) return
    activeCardRef.current = index
    setActiveCard(index)
  }

  useEffect(() => {
    if (reduced || !sectionRef.current) return

    let responsiveTriggers: ReturnType<typeof gsap.matchMedia> | null = null
    const ctx = gsap.context(() => {
      // Left side text reveal
      gsap.fromTo(
        leftRef.current,
        { opacity: 0, x: -35 },
        {
          opacity: 1,
          x: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: leftRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      )

      const createScrollProgress = (
        pinTarget: HTMLDivElement,
        scrollDistance: number,
        scrubDuration: number
      ) => {
        const cards = cardsRef.current
        if (!cards) return

        const cardElements = Array.from(
          cards.querySelectorAll<HTMLLIElement>('.approach-card-shell')
        )
        const scroll = { progress: 0 }
        const smoothStep = (value: number) => {
          const progress = Math.max(0, Math.min(1, value))
          return progress * progress * (3 - 2 * progress)
        }

        const updateCardPositions = () => {
          const progress = scroll.progress
          const revolution = progress * Math.PI * 2
          const stepPosition = progress * STEPS.length
          const width = cards.clientWidth
          const height = cards.clientHeight

          cardElements.forEach((card, index) => {
            const layout = CARD_LAYOUT[index]
            const offsetX = layout.x - 50
            const offsetY = layout.y - 50
            const initialAngle = Math.atan2(offsetY, offsetX)
            const initialRadius = Math.hypot(offsetX, offsetY)
            const phase = index * 1.13
            const orbitAngle =
              initialAngle +
              revolution +
              0.18 * (Math.sin(revolution + phase) - Math.sin(phase))
            const radius = Math.min(
              initialRadius *
                (1 + 0.05 * (Math.cos(revolution + phase) - Math.cos(phase))),
              28
            )
            const turnProgress = stepPosition - index
            const focusStrength =
              smoothStep(turnProgress / 0.14) *
              smoothStep((1 - turnProgress) / 0.14)
            const x = 50 + Math.cos(orbitAngle) * radius
            const y = 50 + Math.sin(orbitAngle) * radius

            const focusedX = x + (50 - x) * focusStrength
            const focusedY = y + (50 - y) * focusStrength
            card.style.setProperty(
              '--card-offset-x',
              `${((focusedX - 50) / 100) * width}px`
            )
            card.style.setProperty(
              '--card-offset-y',
              `${((focusedY - 50) / 100) * height}px`
            )
            card.style.setProperty(
              '--card-current-rotation',
              `${layout.rotation * (1 - focusStrength)}deg`
            )
            card.style.setProperty(
              '--card-hover-rotation',
              `${layout.rotation * (1 - focusStrength) * 0.35}deg`
            )
          })
        }

        updateCardPositions()
        gsap.to(scroll, {
          progress: 1,
          ease: 'none',
          onUpdate: updateCardPositions,
          scrollTrigger: {
            trigger: pinTarget,
            pin: pinTarget,
            pinReparent: true,
            start: 'center center',
            end: `+=${scrollDistance}`,
            scrub: scrubDuration,
            anticipatePin: 1,
            pinSpacing: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextCard = Math.min(
                STEPS.length - 1,
                Math.floor(self.progress * STEPS.length)
              )
              updateActiveCard(nextCard)
            },
          },
        })
      }

      responsiveTriggers = gsap.matchMedia()
      responsiveTriggers.add('(min-width: 1024px)', () => {
        const processRow = processRowRef.current
        if (processRow) createScrollProgress(processRow, 2100, 0.85)
      })
      responsiveTriggers.add('(max-width: 1023px)', () => {
        const processVisual = fanRef.current
        if (processVisual) createScrollProgress(processVisual, 1600, 0.35)
      })

      // Bottom banner
      gsap.fromTo(
        bannerRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 88%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => {
      responsiveTriggers?.revert()
      ctx.revert()
      cardsRef.current
        ?.querySelectorAll<HTMLLIElement>('.approach-card-shell')
        .forEach((card) => {
          card.style.removeProperty('--card-offset-x')
          card.style.removeProperty('--card-offset-y')
          card.style.removeProperty('--card-current-rotation')
          card.style.removeProperty('--card-hover-rotation')
        })
    }
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="the-engine"
      className="relative w-full py-24 sm:py-32 px-6 lg:px-16 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* ── Main Two-Column Stage ── */}
        <div
          ref={processRowRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column: Headline & Editorial Context */}
          <div ref={leftRef} className="lg:col-span-5 flex flex-col items-start gap-6">
            {/* Top Badge: 01 / OUR APPROACH */}
            <div className="inline-flex items-center gap-3">
              <span className="section-label text-[#8824FF]">
                01 / OUR APPROACH
              </span>
              <div className="w-12 h-px bg-gradient-to-r from-[#8824FF] to-transparent" />
            </div>

            {/* Headline */}
            <h2 className="heading-section text-[#E9ECEF]">
              From the first idea
              <br />
              to a{' '}
              <span className="text-[#FF5400] neon-text-orange italic font-normal" style={{ fontStyle: 'italic' }}>
                lasting identity.
              </span>
            </h2>

            {/* Description */}
            <p className="text-body text-[#E9ECEF]/70 max-w-lg">
              A structured, creative and collaborative process that turns your goals into a
              complete digital experience, for any platform, any audience and any business need.
            </p>

            {/* Primary CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="btn-text inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[#0C0E10] bg-[#FF5400] shadow-[0_0_25px_rgba(255,84,0,0.45)] hover:shadow-[0_0_40px_rgba(255,84,0,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                <span>See How We Work</span>
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </a>
            </div>
          </div>

          {/* Right Column: Scroll-driven scattered process papers */}
          <div
            ref={fanRef}
            className="approach-stage lg:col-span-7 relative overflow-visible"
            role="group"
            aria-label="Our five-step process"
          >
            <div className="approach-stage-heading" aria-hidden="true">
              <span className="approach-stage-dot" />
              <span>Our Process</span>
            </div>
            <div className="approach-paper-space">
              <ul ref={cardsRef} className="approach-cards" aria-label="Process phases">
                {STEPS.map((step, idx) => {
                  const accentColor = step.accent === 'orange' ? '#FB5607' : '#8338EC'
                  const IconComponent = step.icon
                  const layout = CARD_LAYOUT[idx]
                  const isActive = activeCard === idx

                  return (
                    <li
                      key={step.num}
                      className={`approach-card-shell${isActive ? ' is-active' : ''}`}
                      style={{
                        '--card-x': `${layout.x}%`,
                        '--card-y': `${layout.y}%`,
                        '--card-rotation': `${layout.rotation}deg`,
                        '--card-hover-rotation': `${layout.rotation * 0.35}deg`,
                        '--card-accent': accentColor,
                        '--card-order': idx,
                      } as React.CSSProperties}
                    >
                      <button
                        type="button"
                        aria-current={isActive ? 'step' : undefined}
                        aria-label={`${step.num}: ${step.title}. ${step.desc} Focus areas: ${step.tags.join(', ')}.`}
                        onFocus={() => updateActiveCard(idx)}
                        onClick={() => updateActiveCard(idx)}
                        className="approach-card"
                      >
                        <span className="approach-card-index">{step.num}</span>
                        <IconComponent
                          size={17}
                          className="approach-card-icon"
                          aria-hidden="true"
                        />
                        <span
                          className={`approach-card-preview approach-card-preview--${step.preview}`}
                          aria-hidden="true"
                        >
                          {step.preview === 'discover' && (
                            <span className="approach-preview-moodboard">
                              <span className="approach-preview-eyebrow">BRAND / MOOD</span>
                              <span className="approach-preview-moodboard-grid">
                                <span className="approach-preview-photo approach-preview-photo--one" />
                                <span className="approach-preview-photo approach-preview-photo--two" />
                                <span className="approach-preview-swatches">
                                  <i className="approach-preview-swatch approach-preview-swatch--orange" />
                                  <i className="approach-preview-swatch approach-preview-swatch--purple" />
                                  <i className="approach-preview-swatch approach-preview-swatch--light" />
                                </span>
                              </span>
                            </span>
                          )}
                          {step.preview === 'plan' && (
                            <span className="approach-preview-plan">
                              <span className="approach-preview-eyebrow">STRATEGY MAP</span>
                              <span className="approach-preview-plan-nodes">
                                <i className="approach-preview-node approach-preview-node--root" />
                                <i className="approach-preview-node" />
                                <i className="approach-preview-node" />
                                <i className="approach-preview-node" />
                              </span>
                              <span className="approach-preview-roadmap">
                                <span>ROADMAP</span>
                                <i>
                                  <b />
                                  <b />
                                  <b />
                                </i>
                              </span>
                            </span>
                          )}
                          {step.preview === 'create' && (
                            <span className="approach-preview-browser">
                              <span className="approach-preview-browser-bar">
                                <i />
                                <i />
                                <i />
                                <b>STUDIO / WEB</b>
                              </span>
                              <span className="approach-preview-browser-body">
                                <i className="approach-preview-sidebar" />
                                <span>
                                  <i className="approach-preview-hero-block" />
                                  <i className="approach-preview-copy-line" />
                                  <i className="approach-preview-copy-line approach-preview-copy-line--short" />
                                  <i className="approach-preview-cta" />
                                </span>
                              </span>
                            </span>
                          )}
                          {step.preview === 'deliver' && (
                            <span className="approach-preview-checklist">
                              <span className="approach-preview-eyebrow">FINAL CHECKS</span>
                              {['Quality test', 'Live launch', 'Handover'].map((item) => (
                                <span className="approach-preview-check-row" key={item}>
                                  <i className="approach-preview-check" />
                                  <span>{item}</span>
                                  <i className="approach-preview-check-line" />
                                </span>
                              ))}
                            </span>
                          )}
                          {step.preview === 'grow' && (
                            <span className="approach-preview-growth">
                              <span className="approach-preview-growth-heading">
                                <span>ENGAGEMENT</span>
                                <b>+28%</b>
                              </span>
                              <svg viewBox="0 0 100 44" className="approach-preview-chart">
                                <path className="approach-preview-chart-grid" d="M2 12H98 M2 26H98 M2 40H98" />
                                <path className="approach-preview-chart-line" d="M3 36L20 30L36 33L53 20L70 23L84 12L97 5" />
                                <circle className="approach-preview-chart-point" cx="97" cy="5" r="2.5" />
                              </svg>
                            </span>
                          )}
                        </span>
                        <span className="approach-card-content">
                          <span className="approach-card-title">{step.title}</span>
                          <span className="approach-card-desc">{step.desc}</span>
                          <span className="approach-card-tags">
                            {step.tags.map((tag) => (
                              <span className="approach-card-tag" key={tag}>{tag}</span>
                            ))}
                          </span>
                          <span className="approach-card-accent" />
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Bottom Banner: [ A Flexible Process. For Every Service. ] ── */}
        <div
          ref={bannerRef}
          className="relative rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(24,27,31,0.7) 0%, rgba(12,14,16,0.85) 100%)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(233,236,239,0.12)',
            boxShadow: '0 16px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}
        >
          {/* Subtle neon horizontal gradient rail */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF5400]/40 to-transparent pointer-events-none" />

          {/* Left Title */}
          <div className="flex items-center gap-3">
            <span className="font-playfair text-base sm:text-lg font-semibold text-[#E9ECEF] tracking-tight">
              A Flexible Process. For Every Service.
            </span>
          </div>

          {/* Category Icons Row */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {SERVICE_TAGS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0C0E10]/60 hover:bg-[#181B1F] border border-[#E9ECEF]/10 hover:border-[#FF5400]/40 transition-all duration-200 group"
                >
                  <Icon size={14} className="text-[#FF5400] group-hover:scale-110 transition-transform" />
                  <span className="font-manrope text-xs text-[#E9ECEF]/80 group-hover:text-[#E9ECEF] font-medium">
                    {item.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
