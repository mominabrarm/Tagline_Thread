import React, { lazy, Suspense, useEffect, useState } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HeroAndPhilosophy } from './components/sections/HeroAndPhilosophy'
import { OurApproach } from './components/sections/OurApproach'
import { Services } from './components/sections/Services'
import { Portfolio } from './components/sections/Portfolio'
import { WhyTaglineThread } from './components/sections/WhyTaglineThread'
import { Contact } from './components/sections/Contact'
import { WhatsAppButton } from './components/ui/WhatsAppButton'

const TopologyField = lazy(() => import('./components/ui/topology-field'))

const App: React.FC = () => {
  const [topologyVisible, setTopologyVisible] = useState(false)
  const [topologyMounted, setTopologyMounted] = useState(false)

  useEffect(() => {
    const philosophySection = document.getElementById('about')
    if (!philosophySection) return

    let isVisible = false
    let isMounted = false
    let updateFrame = 0
    const updateVisibility = () => {
      if (updateFrame) return

      updateFrame = window.requestAnimationFrame(() => {
        updateFrame = 0
        const shouldBeVisible =
          philosophySection.getBoundingClientRect().top < window.innerHeight
        if (shouldBeVisible && !isMounted) {
          isMounted = true
          setTopologyMounted(true)
        }
        if (shouldBeVisible === isVisible) return

        isVisible = shouldBeVisible
        setTopologyVisible(shouldBeVisible)
      })
    }

    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)

    return () => {
      window.cancelAnimationFrame(updateFrame)
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
    }
  }, [])

  return (
    <div className="relative isolate min-h-screen">
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
          topologyVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {topologyMounted && (
          <Suspense fallback={null}>
            <TopologyField
              mode="dark"
              hue={0}
              saturation={0.85}
              brightness={0.75}
              className="h-full w-full"
            />
          </Suspense>
        )}
      </div>

      <div className="relative z-10">
        {/* Floating Navigation Dock */}
        <Navbar />

        <main id="main-content">
          {/* Skip-to-main for accessibility */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-brand-orange focus:text-[#0C0E10] focus:font-bold"
          >
            Skip to main content
          </a>

          {/* 01 & 02 // HERO & PHILOSOPHY */}
          <HeroAndPhilosophy />

          {/* 03 // OUR APPROACH */}
          <OurApproach />

          {/* 04 // OUR SERVICES */}
          <Services />

          {/* 05 // OUR WORK */}
          <Portfolio />

          {/* 06 // WHY TAGLINE-THREAD */}
          <WhyTaglineThread />

          {/* CONTACT & INQUIRY */}
          <Contact />
        </main>

        {/* 07 // FOOTER */}
        <Footer />

        {/* Floating WhatsApp CTA */}
        <WhatsAppButton />
      </div>
    </div>
  )
}

export default App
