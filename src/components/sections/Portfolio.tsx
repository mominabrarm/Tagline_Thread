import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, Monitor, Play } from 'lucide-react'
import { CaseStudyModal } from '../ui/CaseStudyModal'
import {
  LaptopMockup,
  SmartphoneMockup,
  StationeryMockup,
} from '../ui/ProjectCard'
import { PROJECTS, type Project } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const PROJECT_MEDIA = {
  'mistwood-resorts': {
    direction: 'Digital experience',
    tags: ['Web design', 'Development', 'Photography'],
    visual: 'website',
  },
  'apex-fitness': {
    direction: 'Social + motion',
    tags: ['Social media', 'Short-form video', 'Campaign'],
    visual: 'video',
  },
  'vexor-tech': {
    direction: 'Brand system',
    tags: ['Brand identity', 'Digital design', 'Creative direction'],
    visual: 'identity',
  },
} as const

const getProjectMedia = (project: Project) =>
  PROJECT_MEDIA[project.id as keyof typeof PROJECT_MEDIA] ?? {
    direction: project.category,
    tags: project.tags.filter((tag) => tag !== 'All Work'),
    visual: 'website' as const,
  }

export const Portfolio: React.FC = () => {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(() => {
    const featuredIndex = PROJECTS.findIndex((project) => project.featured)
    return featuredIndex < 0 ? 0 : featuredIndex
  })
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0]
  const activeMedia = getProjectMedia(activeProject)
  const activeAccent = activeProject.accentColor === 'orange' ? '#FB5607' : '#8338EC'

  useEffect(() => {
    if (reduced || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.portfolio-header-block',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portfolio-header-block',
            start: 'top 85%',
            once: true,
          },
        }
      )

      gsap.fromTo(
        '.portfolio-showcase-shell',
        { opacity: 0, y: 36, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portfolio-showcase-shell',
            start: 'top 82%',
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reduced])

  const selectProject = (index: number) => {
    const nextIndex = (index + PROJECTS.length) % PROJECTS.length
    setActiveIndex(nextIndex)
    thumbnailRefs.current[nextIndex]?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'nearest',
    })
  }

  const handleThumbnailKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % PROJECTS.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + PROJECTS.length) % PROJECTS.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = PROJECTS.length - 1
    else return

    event.preventDefault()
    selectProject(nextIndex)
    thumbnailRefs.current[nextIndex]?.focus()
  }

  const renderProjectPreview = (project: Project) => {
    if (project.id === 'mistwood-resorts') return <LaptopMockup isHovered />
    if (project.id === 'apex-fitness') return <SmartphoneMockup isHovered />
    return <StationeryMockup isHovered />
  }

  const renderThumbnailVisual = (project: Project) => {
    const media = getProjectMedia(project)
    const Icon = media.visual === 'website' ? Monitor : media.visual === 'video' ? Play : Layers
    const accent = project.accentColor === 'orange' ? '#FB5607' : '#8338EC'

    return (
      <div
        aria-hidden="true"
        className="relative h-[4.25rem] w-[6.25rem] shrink-0 overflow-hidden rounded-lg border border-white/10"
        style={{
          background: `radial-gradient(circle at 75% 15%, ${accent}55, transparent 58%), linear-gradient(145deg, #202329, #0d0f12)`,
        }}
      >
        {media.visual === 'website' && (
          <div className="absolute inset-[8px] rounded-sm border border-white/25 bg-[#111318]/90 p-1.5">
            <div className="mb-1 flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-[#FB5607]" />
              <span className="h-px w-5 bg-white/40" />
              <span className="ml-auto h-px w-3 bg-white/20" />
            </div>
            <div className="h-5 rounded-[2px] bg-gradient-to-br from-[#8338EC]/50 via-[#292338] to-[#101114]" />
            <div className="mt-1 flex gap-1">
              <span className="h-1 w-5 rounded-full bg-white/30" />
              <span className="h-1 w-3 rounded-full bg-white/15" />
            </div>
          </div>
        )}
        {media.visual === 'video' && (
          <div className="absolute inset-[8px] flex items-center justify-center overflow-hidden rounded-sm border border-white/20 bg-gradient-to-br from-[#421c1d] via-[#181317] to-[#fb5607]/30">
            <span className="absolute bottom-1 left-1 right-1 h-px bg-white/30" />
            <span className="absolute bottom-1 left-1 h-px w-1/2 bg-[#FB5607]" />
            <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/40 bg-black/40 text-white">
              <Icon size={11} fill="currentColor" />
            </span>
          </div>
        )}
        {media.visual === 'identity' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="absolute h-9 w-7 -translate-x-3 rotate-[-12deg] rounded-sm border border-white/20 bg-[#17151d]/90 shadow-lg" />
            <span className="absolute h-9 w-7 translate-x-2 rotate-[9deg] rounded-sm border border-white/30 bg-[#24212e]/95 shadow-lg" />
            <span className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[#8338EC]/25 text-[#c2a1ff]">
              <Icon size={13} />
            </span>
          </div>
        )}
        <span className="absolute bottom-1 right-1 font-grotesk text-[7px] font-bold tracking-widest text-white/70">
          {String(PROJECTS.indexOf(project) + 1).padStart(2, '0')}
        </span>
      </div>
    )
  }

  return (
    <section
      ref={sectionRef}
      id="our-work"
      aria-label="Selected creative work"
      className="relative w-full overflow-hidden bg-transparent px-4 py-24 sm:px-6 sm:py-32 lg:px-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-56 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-[#8338EC]/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl space-y-10 sm:space-y-12">
        <div className="portfolio-header-block flex flex-col justify-between gap-6 border-b border-[#E9ECEF]/10 pb-7 md:flex-row md:items-end">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="section-label text-[#8338EC]">05 // OUR WORK</span>
              <span className="h-px w-12 bg-gradient-to-r from-[#8338EC] to-transparent" />
            </div>
            <h2 className="heading-section text-[#E9ECEF]">
              Ideas we&apos;ve woven
              <br />
              into{' '}
              <span className="font-normal italic text-[#FB5607]">
                real impact.
              </span>
            </h2>
            <p className="text-body max-w-2xl text-[#E9ECEF]/70">
              Digital experiences, brand worlds and moving images—made to bring
              ambitious ideas to life.
            </p>
          </div>

          <a
            href="#contact"
            className="btn-text inline-flex w-fit items-center gap-2 rounded-full border border-[#E9ECEF]/15 bg-[#181B1F]/60 px-6 py-3 font-semibold text-[#E9ECEF] transition-all duration-300 hover:border-[#FB5607]/50 hover:bg-[#181B1F] hover:text-[#FB5607]"
          >
            <span>Start a project</span>
            <ArrowUpRight size={15} strokeWidth={2.5} />
          </a>
        </div>

        <div className="portfolio-showcase-shell relative isolate overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0d0f12] shadow-[0_35px_110px_rgba(0,0,0,0.52)] sm:rounded-[2rem]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full blur-[100px] transition-colors duration-700"
            style={{ backgroundColor: `${activeAccent}14` }}
          />

          <div className="relative z-10 p-4 sm:p-6 lg:p-8">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
              <div className="min-w-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeProject.id}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: reduced ? 0 : 0.28, ease: 'easeOut' }}
                  >
                    <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-grotesk text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E9ECEF]/50">
                      <span style={{ color: activeAccent }}>
                        PROJECT {String(activeIndex + 1).padStart(2, '0')}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-white/25" />
                      <span>{activeProject.category}</span>
                    </div>
                    <h3 className="font-playfair text-3xl font-semibold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
                      {activeProject.title}
                    </h3>
                    <p className="mt-2 font-manrope text-sm font-medium text-[#E9ECEF]/70 sm:text-base">
                      {activeProject.subtitle}
                    </p>
                    <p className="mt-3 max-w-2xl font-manrope text-sm leading-relaxed text-[#E9ECEF]/55">
                      {activeProject.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeMedia.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-1 font-grotesk text-[9px] font-medium uppercase tracking-[0.12em] text-[#E9ECEF]/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-row items-center gap-3 lg:flex-col lg:items-end">
                <div className="min-w-0 rounded-xl border border-white/10 bg-black/20 px-4 py-2.5 lg:text-right">
                  <p className="font-grotesk text-[9px] uppercase tracking-[0.18em] text-[#E9ECEF]/45">
                    Featured outcome
                  </p>
                  <div className="mt-1 flex items-baseline gap-2 lg:justify-end">
                    <span className="font-grotesk text-xl font-semibold text-white">
                      {activeProject.metrics[0]?.value}
                    </span>
                    <span className="truncate font-manrope text-[10px] text-[#E9ECEF]/55">
                      {activeProject.metrics[0]?.label}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeProject)}
                  className="btn-text group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FB5607] px-4 py-3 font-bold text-[#101113] transition-all duration-300 hover:scale-[1.02] hover:bg-[#ff7130] hover:shadow-[0_0_24px_rgba(251,86,7,0.3)] sm:px-5"
                >
                  <span>Explore case study</span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </div>

            <div
              id="portfolio-active-panel"
              role="tabpanel"
              aria-labelledby={`work-tab-${activeProject.id}`}
              className="portfolio-preview-stage relative mt-6 flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-[#090b0d] sm:min-h-[380px] lg:mt-8 lg:min-h-[430px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.16]"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(233,236,239,0.32) 0.7px, transparent 0.7px)',
                  backgroundSize: '22px 22px',
                  maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 78%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse at center, black 10%, transparent 78%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-all duration-700"
                style={{
                  background: `radial-gradient(ellipse at 50% 52%, ${activeAccent}25 0%, transparent 62%)`,
                }}
              />
              <div className="absolute left-4 top-4 z-20 font-grotesk text-[8px] font-medium uppercase tracking-[0.2em] text-white/35 sm:left-6 sm:top-6 sm:text-[9px]">
                Selected work / {String(activeIndex + 1).padStart(2, '0')}
              </div>
              <div className="absolute right-4 top-4 z-20 font-grotesk text-[8px] font-medium uppercase tracking-[0.2em] text-white/35 sm:right-6 sm:top-6 sm:text-[9px]">
                {activeMedia.direction}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeProject.id}
                  initial={reduced ? false : { opacity: 0, y: 18, scale: 0.975 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduced ? undefined : { opacity: 0, y: -12, scale: 0.985 }}
                  transition={{
                    duration: reduced ? 0 : 0.48,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative z-10 flex min-h-[300px] w-full items-center justify-center px-5 pb-2 pt-10 sm:min-h-[380px] sm:px-10 lg:min-h-[430px]"
                >
                  {renderProjectPreview(activeProject)}
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 z-20 hidden items-center gap-2 font-grotesk text-[8px] uppercase tracking-[0.18em] text-white/35 sm:flex sm:left-6 sm:bottom-6"
              >
                <span className="h-px w-6 bg-[#FB5607]/70" />
                <span>{activeProject.year} / Tagline-Thread</span>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 z-20 font-grotesk text-[8px] uppercase tracking-[0.18em] text-white/35 sm:bottom-6 sm:right-6"
              >
                {String(activeIndex + 1).padStart(2, '0')} — 0{PROJECTS.length}
              </div>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-grotesk text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E9ECEF]/75">
                    The work archive
                  </p>
                  <p className="mt-1 font-manrope text-xs text-[#E9ECEF]/40">
                    Choose a project to explore its world.
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() => selectProject(activeIndex - 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#E9ECEF]/70 transition-colors hover:border-[#FB5607]/50 hover:text-[#FB5607]"
                  >
                    <ArrowLeft size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() => selectProject(activeIndex + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#E9ECEF]/70 transition-colors hover:border-[#FB5607]/50 hover:text-[#FB5607]"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Featured projects and creative media"
                className="scrollbar-none flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
              >
                {PROJECTS.map((project, index) => {
                  const isActive = index === activeIndex
                  const media = getProjectMedia(project)
                  const accent = project.accentColor === 'orange' ? '#FB5607' : '#8338EC'

                  return (
                    <button
                      key={project.id}
                      ref={(element) => {
                        thumbnailRefs.current[index] = element
                      }}
                      id={`work-tab-${project.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="portfolio-active-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectProject(index)}
                      onMouseEnter={() => selectProject(index)}
                      onKeyDown={(event) => handleThumbnailKeyDown(event, index)}
                      className={`group relative flex w-[250px] shrink-0 snap-start items-center gap-3 overflow-hidden rounded-xl border p-3 text-left transition-all duration-300 sm:w-auto sm:min-w-0 sm:flex-1 ${
                        isActive
                          ? 'border-white/20 bg-white/[0.06] shadow-[0_12px_30px_rgba(0,0,0,0.22)]'
                          : 'border-white/[0.08] bg-black/15 hover:border-white/20 hover:bg-white/[0.035]'
                      }`}
                      style={
                        isActive
                          ? { borderColor: `${accent}85` }
                          : undefined
                      }
                    >
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                          style={{
                            backgroundColor: accent,
                            boxShadow: `0 0 12px ${accent}90`,
                          }}
                        />
                      )}
                      {renderThumbnailVisual(project)}
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="truncate font-grotesk text-[8px] font-semibold uppercase tracking-[0.15em] text-[#E9ECEF]/45">
                          {media.direction}
                        </span>
                        <span
                          className={`truncate font-manrope text-xs font-semibold ${
                            isActive ? 'text-white' : 'text-[#E9ECEF]/70'
                          }`}
                        >
                          {project.title}
                        </span>
                        <span className="font-grotesk text-[9px] text-[#E9ECEF]/40">
                          {project.year}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
