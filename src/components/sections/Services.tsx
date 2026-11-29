import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Megaphone,
  MessageCircle,
  Server,
  Sparkles,
  X,
  type LucideIcon,
} from 'lucide-react'
import { SERVICES } from '../../data/services'
import type { Service } from '../../data/services'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface ServiceCardData {
  id: string
  num: string
  title: string
  description: string
  image: string
  accent: string
  icon: LucideIcon
  details: Service
}

const SERVICE_CARDS: ServiceCardData[] = [
  {
    id: 'social-management',
    num: '01',
    title: 'Social Media Management',
    description:
      'We build and manage your social presence with consistent content, thoughtful strategy, and a distinctive brand voice.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    accent: '#8338EC',
    icon: MessageCircle,
    details: SERVICES[1],
  },
  {
    id: 'social-marketing',
    num: '02',
    title: 'Digital Marketing',
    description:
      'We help your brand reach the right audience through strategic campaigns that drive visibility, engagement, and growth.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    accent: '#FB5607',
    icon: Megaphone,
    details: SERVICES[2],
  },
  {
    id: 'websites',
    num: '03',
    title: 'Website Development',
    description:
      'From concept to launch, we create modern, responsive websites that bring your brand to life.',
    image:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    accent: '#8338EC',
    icon: Code2,
    details: SERVICES[3],
  },
  {
    id: 'hosting-management',
    num: '04',
    title: 'Website Management',
    description:
      'We keep your digital presence running smoothly with ongoing maintenance, updates, performance improvements, and support.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    accent: '#FB5607',
    icon: Server,
    details: SERVICES[4],
  },
  {
    id: 'brand-identity',
    num: '05',
    title: 'Brand Identity',
    description:
      'We shape the visual language of your brand through thoughtful design, cohesive aesthetics, and memorable identity systems.',
    image:
      'https://images.unsplash.com/photo-1523726491678-bf852e717f6a?auto=format&fit=crop&w=1200&q=80',
    accent: '#8338EC',
    icon: Sparkles,
    details: SERVICES[0],
  },
]

interface ServiceDetailsOverlayProps {
  service: ServiceCardData
  isOpen: boolean
  reducedMotion: boolean
  onClose: () => void
}

const ServiceDetailsOverlay: React.FC<ServiceDetailsOverlayProps> = ({
  service,
  isOpen,
  reducedMotion,
  onClose,
}) => {
  const Icon = service.icon

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id={`service-details-${service.id}`}
          role="region"
          aria-label={`${service.title} details`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.01 : 0.24 }}
          className="absolute inset-0 z-40 flex min-h-0 flex-col bg-[#101316]/75 p-4 backdrop-blur-[2px] sm:p-5"
          style={{ borderColor: service.accent }}
        >
          <div className="flex shrink-0 items-center justify-between gap-3">
            <span
              className="rounded-full px-2.5 py-1 font-manrope text-[9px] font-semibold uppercase tracking-[0.15em] sm:text-[10px]"
              style={{
                background: `${service.accent}18`,
                color: service.accent,
              }}
            >
              {service.num} / {service.details.category}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[#E9ECEF]/70 transition-colors hover:bg-white/[0.16] hover:text-[#E9ECEF]"
              aria-label={`Close ${service.title} details`}
            >
              <X size={16} />
            </button>
          </div>

          <div className="my-3 shrink-0 border-t border-white/[0.1]" />

          <div className="min-h-0 flex-1 overflow-y-auto pr-1">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11"
                style={{
                  background: `${service.accent}18`,
                  color: service.accent,
                }}
              >
                <Icon size={21} />
              </span>
              <div className="min-w-0">
                <h3 className="font-playfair text-lg font-semibold leading-tight text-[#E9ECEF] sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-1 font-manrope text-[10px] leading-snug text-[#E9ECEF]/55 sm:text-xs">
                  {service.details.tagline}
                </p>
              </div>
            </div>

            <p className="mt-3 font-manrope text-[11px] leading-relaxed text-[#E9ECEF]/75 sm:text-sm">
              {service.description}
            </p>

            <div className="my-3 border-t border-white/[0.1]" />

            <h4 className="mb-2 font-manrope text-[9px] font-semibold uppercase tracking-[0.16em] text-[#E9ECEF]/45 sm:text-[10px]">
              Key Focus Areas
            </h4>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              {service.details.capabilities.map((capability) => (
                <div
                  key={capability.title}
                  className="flex min-w-0 items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.035] px-2 py-2 sm:gap-2 sm:px-2.5"
                >
                  <CheckCircle2
                    size={12}
                    className="shrink-0"
                    style={{ color: service.accent }}
                  />
                  <span className="font-manrope text-[9px] leading-snug text-[#E9ECEF]/80 sm:text-[11px]">
                    {capability.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 flex shrink-0 items-center justify-end gap-2 border-t border-white/[0.1] pt-3 sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 font-manrope text-[11px] text-[#E9ECEF]/55 transition-colors hover:text-[#E9ECEF] sm:text-xs"
            >
              Close
            </button>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FB5607] px-3.5 py-2 font-manrope text-[10px] font-bold text-[#15191D] shadow-[0_4px_14px_rgba(0,0,0,0.28)] transition-transform hover:scale-[1.02] sm:gap-2 sm:px-4 sm:text-xs"
            >
              Start a Project
              <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export const Services: React.FC = () => {
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canHover, setCanHover] = useState(false)
  const [detailsIndex, setDetailsIndex] = useState<number | null>(null)

  useEffect(() => {
    const hoverMedia = window.matchMedia('(hover: hover) and (pointer: fine)')
    const updateHoverCapability = () => setCanHover(hoverMedia.matches)
    updateHoverCapability()
    hoverMedia.addEventListener('change', updateHoverCapability)
    return () => hoverMedia.removeEventListener('change', updateHoverCapability)
  }, [])

  useEffect(() => {
    if (reducedMotion || !headerRef.current) return

    const context = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 82%',
            once: true,
          },
        },
      )
    }, sectionRef)

    return () => context.revert()
  }, [reducedMotion])

  useEffect(() => {
    if (detailsIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDetailsIndex(null)
    }
    const handleOutsidePointerDown = (event: PointerEvent) => {
      const selectedCard =
        sectionRef.current?.querySelectorAll('.services-accordion-card')[detailsIndex]
      if (event.target instanceof Node && !selectedCard?.contains(event.target)) {
        setDetailsIndex(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handleOutsidePointerDown, true)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handleOutsidePointerDown, true)
    }
  }, [detailsIndex])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full overflow-hidden bg-[#212529] px-6 py-16 sm:py-20 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div
          ref={headerRef}
          className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-10"
        >
          <div>
            <span className="section-label mb-3 text-[#E9ECEF]/65">
              04 / Our Services
            </span>
            <h2 className="font-playfair text-3xl font-semibold leading-tight tracking-[-0.03em] text-[#E9ECEF] sm:text-4xl lg:text-5xl">
              What We <span className="font-normal italic text-[#FB5607]">Weave.</span>
            </h2>
          </div>
          <p className="max-w-xl font-manrope text-sm leading-relaxed text-[#E9ECEF]/70 sm:text-base md:pb-1">
            From shaping your digital identity to building meaningful connections with your
            audience, we bring every element of your brand together.
          </p>
        </div>

        <div
          className="services-accordion-track"
          role="group"
          aria-label="Explore our services"
          onMouseLeave={() => {
            if (canHover && detailsIndex === null) setActiveIndex(0)
          }}
        >
          {SERVICE_CARDS.map((service, index) => {
            const isActive = index === activeIndex
            const isDetailsOpen = index === detailsIndex
            const Icon = service.icon

            return (
              <motion.article
                key={service.id}
                className="services-accordion-card group"
                data-active={isActive}
                style={{ '--service-accent': service.accent } as React.CSSProperties}
                onMouseEnter={() => {
                  if (canHover && detailsIndex === null) setActiveIndex(index)
                }}
              >
                <motion.img
                  src={service.image}
                  alt=""
                  aria-hidden="true"
                  loading={index < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-[filter] duration-500"
                  style={{ filter: isDetailsOpen ? 'blur(6px)' : 'blur(0px)' }}
                  animate={{
                    scale: isActive ? 1.055 : 1,
                    opacity: isDetailsOpen ? 0.48 : isActive ? 0.92 : 0.68,
                  }}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-colors duration-700"
                  style={{
                    background: isDetailsOpen
                      ? 'rgba(10,12,13,0.68)'
                      : isActive
                      ? 'linear-gradient(180deg, rgba(10,12,13,0.12) 0%, rgba(10,12,13,0.22) 35%, rgba(10,12,13,0.9) 100%)'
                      : 'linear-gradient(180deg, rgba(10,12,13,0.32) 0%, rgba(10,12,13,0.48) 45%, rgba(10,12,13,0.88) 100%)',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-70"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)`,
                  }}
                />

                <button
                  type="button"
                  className="absolute inset-0 z-20 cursor-pointer rounded-[inherit] bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-[#E9ECEF]"
                  aria-label={`View details for ${service.title}`}
                  aria-expanded={isDetailsOpen}
                  aria-controls={isDetailsOpen ? `service-details-${service.id}` : undefined}
                  onFocus={() => {
                    if (detailsIndex === null) setActiveIndex(index)
                  }}
                  onClick={() => {
                    setActiveIndex(index)
                    setDetailsIndex(index)
                  }}
                />

                <span className={`pointer-events-none absolute left-5 top-5 z-30 font-manrope text-xs font-semibold tracking-[0.18em] text-[#E9ECEF]/90 transition-opacity sm:left-6 sm:top-6 ${isDetailsOpen ? 'opacity-0' : 'opacity-100'}`}>
                  {service.num}
                  <span className="ml-2 text-[#E9ECEF]/45">/ 05</span>
                </span>

                <AnimatePresence mode="wait" initial={false}>
                  {isActive && !isDetailsOpen ? (
                    <motion.div
                      key="expanded"
                      initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                      transition={{
                        duration: reducedMotion ? 0.01 : 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="pointer-events-none absolute inset-x-5 bottom-6 z-30 sm:inset-x-7 sm:bottom-8"
                    >
                      <span
                        className="mb-3 block font-manrope text-[10px] font-semibold uppercase tracking-[0.2em]"
                        style={{ color: service.accent }}
                      >
                        {service.details.category}
                      </span>
                      <h3 className="max-w-xl font-playfair text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#E9ECEF] sm:text-3xl lg:text-4xl">
                        {service.title}
                      </h3>
                      <p className="mt-3 max-w-lg font-manrope text-xs leading-relaxed text-[#E9ECEF]/80 sm:text-sm">
                        {service.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => setDetailsIndex(index)}
                        className="pointer-events-auto mt-5 inline-flex items-center gap-2 rounded-full bg-[#FB5607] px-4 py-2 font-manrope text-xs font-bold text-[#15191D] shadow-[0_4px_14px_rgba(0,0,0,0.28)] transition-colors hover:bg-[#E9ECEF] sm:text-sm"
                      >
                        Explore Service
                        <ArrowUpRight size={15} strokeWidth={2} />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
                      className="pointer-events-none absolute bottom-6 left-5 right-4 z-30 sm:bottom-7 sm:left-6"
                    >
                      <h3 className="services-accordion-vertical-title font-playfair text-lg font-medium leading-tight text-[#E9ECEF]">
                        {service.title}
                      </h3>
                    </motion.div>
                  )}
                </AnimatePresence>
                <ServiceDetailsOverlay
                  service={service}
                  isOpen={isDetailsOpen}
                  reducedMotion={reducedMotion}
                  onClose={() => setDetailsIndex(null)}
                />
              </motion.article>
            )
          })}
        </div>
      </div>

    </section>
  )
}
