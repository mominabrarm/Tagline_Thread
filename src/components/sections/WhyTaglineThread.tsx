import React, { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const ElectricLogo = lazy(() => import('../ElectricLogo'))

export const WhyTaglineThread: React.FC = () => {
  const reduced = useReducedMotion()
  const [logoReady, setLogoReady] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || reduced) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setLogoReady(true)
        observer.disconnect()
      },
      { rootMargin: '250px' },
    )
    observer.observe(stage)

    return () => observer.disconnect()
  }, [reduced])

  useEffect(() => {
    if (reduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        )
      }

      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { opacity: 0, scale: 0.96 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stageRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full py-20 sm:py-28 px-6 lg:px-12 xl:px-16 bg-transparent overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto">
        {/* ── Side-by-Side Responsive Grid: Text Left, Electric Logo Right ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          
          {/* Left Column: Narrative Content & Value Highlights */}
          <div ref={headerRef} className="lg:col-span-5 space-y-6">
            {/* Top Label */}
            <div className="inline-flex items-center gap-3">
              <span className="section-label text-[#8824FF]">
                05 / WHY TAGLINE-THREAD
              </span>
              <div className="w-12 h-px bg-gradient-to-r from-[#8824FF] to-transparent" />
            </div>

            {/* Headline */}
            <h2 className="heading-section text-[#E9ECEF]">
              Built Different
              <br />
              for{' '}
              <span className="text-[#FF5400] neon-text-orange italic font-normal" style={{ fontStyle: 'italic' }}>
                Bold Brands.
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-body text-[#E9ECEF]/75">
              We're not a traditional agency. We're a tight-knit creative studio that blends
              strategy, design and technology into work that actually works.
            </p>

            {/* Key Value Differentiators */}
            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF5400] mt-1.5 flex-shrink-0 shadow-[0_0_6px_#FF5400]" />
                <p className="font-manrope text-xs text-[#E9ECEF]/80 leading-normal">
                  <strong className="text-[#E9ECEF] font-semibold">Direct Collaboration:</strong> You partner directly with the designers and engineers building your brand.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#8824FF] mt-1.5 flex-shrink-0 shadow-[0_0_6px_#8824FF]" />
                <p className="font-manrope text-xs text-[#E9ECEF]/80 leading-normal">
                  <strong className="text-[#E9ECEF] font-semibold">Unified Studio:</strong> Brand identity, creative strategy, and custom web systems engineered together.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF5400] mt-1.5 flex-shrink-0 shadow-[0_0_6px_#FF5400]" />
                <p className="font-manrope text-xs text-[#E9ECEF]/80 leading-normal">
                  <strong className="text-[#E9ECEF] font-semibold">Built to Evolve:</strong> High-performance architectures crafted to scale with commercial momentum.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <a
                href="#contact"
                className="btn-text inline-flex items-center gap-2 px-7 py-3 rounded-full text-[#0C0E10] bg-[#FF5400] shadow-[0_0_25px_rgba(255,84,0,0.5)] hover:shadow-[0_0_40px_rgba(255,84,0,0.75)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 font-semibold"
              >
                <span>Let's Build Together</span>
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </a>
            </div>
          </div>

          {/* Right Column: Electric Tagline-Thread logo */}
          <div className="lg:col-span-7">
            <div
              ref={stageRef}
              className="relative flex h-[320px] w-full items-center justify-center overflow-hidden sm:h-[400px] lg:h-[510px]"
            >
              {reduced ? (
                <img
                  src="/logo.png"
                  alt="Tagline-Thread Media"
                  className="h-full w-full object-contain mix-blend-screen"
                />
              ) : logoReady ? (
                <div
                  role="img"
                  aria-label="Tagline-Thread Media logo with interactive electrical effects"
                  className="h-full w-full"
                >
                  <Suspense fallback={null}>
                    <ElectricLogo
                      src="/logo.svg"
                      color="#E9D5FF"
                      glowColor="#8338EC"
                      scale={0.7}
                      intensity={0.7}
                      glow={0.5}
                      thickness={1.35}
                      strands={3}
                      bend={0.4}
                      crackle={3}
                      arcs={4.5}
                      flicker={1.18}
                      speed={1.2}
                      cursorIntensity={0.55}
                      interactive
                    />
                  </Suspense>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
