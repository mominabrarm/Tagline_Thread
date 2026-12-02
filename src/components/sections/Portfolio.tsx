import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, ArrowUpRight, Monitor, Play } from 'lucide-react'
import {
  PROJECTS,
  media as portfolioMedia,
  type Project,
  type ProjectMedia,
} from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const cloudinaryCloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME?.trim()

const getCloudinaryUrl = (
  media: ProjectMedia,
  transformations: string,
) => {
  if (!cloudinaryCloudName) return null

  const publicId = media.publicId
    .split('/')
    .map(encodeURIComponent)
    .join('/')
  return `https://res.cloudinary.com/${encodeURIComponent(cloudinaryCloudName)}/${media.type}/upload/${transformations}/${publicId}`
}

type PortfolioCarouselItem =
  | { type: 'project'; id: string; project: Project }
  | { type: 'media'; id: string; media: ProjectMedia }

type PortfolioFilter = 'all' | 'posts' | 'videos' | 'websites'

const portfolioFilters: { value: PortfolioFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'posts', label: 'Posts' },
  { value: 'videos', label: 'Videos' },
  { value: 'websites', label: 'Websites' },
]

const portfolioItems: PortfolioCarouselItem[] = [
  ...PROJECTS.map((project) => ({
    type: 'project' as const,
    id: `project-${project.id}`,
    project,
  })),
  ...(cloudinaryCloudName
    ? portfolioMedia.map((media, index) => ({
        type: 'media' as const,
        id: `media-${index}`,
        media,
      }))
    : []),
]

const matchesPortfolioFilter = (
  item: PortfolioCarouselItem,
  filter: PortfolioFilter,
) => {
  if (filter === 'all') return true
  if (filter === 'websites') return item.type === 'project'
  if (item.type !== 'media') return false
  return filter === 'videos'
    ? item.media.type === 'video'
    : item.media.type === 'image'
}

export const Portfolio: React.FC = () => {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all')

  const visibleItems = portfolioItems.filter((item) =>
    matchesPortfolioFilter(item, activeFilter),
  )
  const activeItem =
    visibleItems[activeIndex] ?? visibleItems[0] ?? portfolioItems[0]
  const activeProject = activeItem.type === 'project' ? activeItem.project : null
  const activeMedia = activeItem.type === 'media' ? activeItem.media : null
  const activeAccent =
    activeProject?.accentColor === 'purple' ? '#8338EC' : '#FB5607'
  const activeMediaUrl = activeMedia
    ? getCloudinaryUrl(
        activeMedia,
        activeMedia.type === 'image'
          ? 'f_auto,q_auto,w_1600'
          : 'f_auto,q_auto,w_1280',
      )
    : null
  const activeMediaPoster =
    activeMedia?.type === 'video'
      ? getCloudinaryUrl(activeMedia, 'so_0,f_jpg,q_auto,w_1280')?.concat('.jpg')
      : undefined
  const activeMediaLabel = activeMedia
    ? activeMedia.alt || `Portfolio ${activeMedia.type}`
    : ''
  const activeDescription = activeProject?.description ?? activeMedia?.desc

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

  const selectItem = (index: number) => {
    const nextIndex = (index + visibleItems.length) % visibleItems.length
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

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % visibleItems.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + visibleItems.length) % visibleItems.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = visibleItems.length - 1
    else return

    event.preventDefault()
    selectItem(nextIndex)
    thumbnailRefs.current[nextIndex]?.focus()
  }

  const renderThumbnailVisual = (project: Project) => {
    const accent = project.accentColor === 'orange' ? '#FB5607' : '#8338EC'

    return (
      <div
        aria-hidden="true"
        className="relative h-[4.25rem] w-[6.25rem] shrink-0 overflow-hidden rounded-lg border border-white/10"
        style={{
          background: `radial-gradient(circle at 75% 15%, ${accent}55, transparent 58%), linear-gradient(145deg, #202329, #0d0f12)`,
        }}
      >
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
          <span className="absolute right-2 top-2 rounded-full bg-[#8338EC] px-1.5 py-0.5 font-grotesk text-[5px] font-bold uppercase tracking-wider text-white">
            Live
          </span>
          <Monitor className="absolute bottom-1.5 right-1.5 text-white/60" size={9} />
        </div>
        <span className="absolute bottom-1 right-1 font-grotesk text-[7px] font-bold tracking-widest text-white/70">
          {String(PROJECTS.indexOf(project) + 1).padStart(2, '0')}
        </span>
      </div>
    )
  }

  const renderMediaThumbnail = (media: ProjectMedia) => {
    const thumbnailUrl =
      media.type === 'image'
        ? getCloudinaryUrl(media, 'f_auto,q_auto,w_320,h_180,c_fill')
        : getCloudinaryUrl(media, 'so_0,f_jpg,q_auto,w_320,h_180,c_fill')?.concat('.jpg')

    return (
      <div
        aria-hidden="true"
        className="relative h-[4.25rem] w-[6.25rem] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#111318]"
      >
        {thumbnailUrl && (
          <img
            src={thumbnailUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        )}
        {media.type === 'video' && (
          <span className="absolute inset-0 flex items-center justify-center bg-black/25">
            <Play size={16} fill="white" className="text-white" />
          </span>
        )}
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
                    key={activeItem.id}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: reduced ? 0 : 0.28, ease: 'easeOut' }}
                  >
                    <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-grotesk text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E9ECEF]/50">
                      <span style={{ color: activeAccent }}>
                        {activeProject
                          ? `PROJECT ${String(PROJECTS.indexOf(activeProject) + 1).padStart(2, '0')}`
                          : activeMedia?.type}
                      </span>
                      <span className="h-1 w-1 rounded-full bg-white/25" />
                      <span>{activeProject?.category ?? 'Tagline-Thread Media'}</span>
                    </div>
                    <h3 className="font-playfair text-3xl font-semibold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
                      {activeProject?.title ??
                        activeMediaLabel}
                    </h3>
                    <p className="mt-2 font-manrope text-sm font-medium text-[#E9ECEF]/70 sm:text-base">
                      {activeProject?.subtitle ??
                        (activeMedia?.type === 'video' ? 'Selected video' : 'Selected photo')}
                    </p>
                    {activeDescription && (
                      <p className="mt-3 max-w-2xl font-manrope text-sm leading-relaxed text-[#E9ECEF]/55">
                        {activeDescription}
                      </p>
                    )}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {(activeProject?.tags ?? [
                        activeMedia?.type === 'video' ? 'Video' : 'Photo',
                      ]).map((tag) => (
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

              {activeProject && (
                <div className="flex flex-row items-center gap-3 lg:flex-col lg:items-end">
                  <div className="min-w-0 rounded-xl border border-white/10 bg-black/20 px-4 py-2.5 lg:text-right">
                    <p className="font-grotesk text-[9px] uppercase tracking-[0.18em] text-[#E9ECEF]/45">
                      Interactive preview
                    </p>
                    <div className="mt-1 flex items-baseline gap-2 lg:justify-end">
                      <span className="font-grotesk text-xl font-semibold text-white">
                        LIVE
                      </span>
                      <span className="truncate font-manrope text-[10px] text-[#E9ECEF]/55">
                        Explore the website
                      </span>
                    </div>
                  </div>
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-text group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#FB5607] px-4 py-3 font-bold text-[#101113] transition-all duration-300 hover:scale-[1.02] hover:bg-[#ff7130] hover:shadow-[0_0_24px_rgba(251,86,7,0.3)] sm:px-5"
                  >
                    <span>Open full site</span>
                    <ArrowUpRight
                      size={15}
                      strokeWidth={2.5}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              )}
            </div>

            <div
              id="portfolio-active-panel"
              role="tabpanel"
              aria-labelledby={`work-tab-${activeItem.id}`}
              className="portfolio-preview-stage relative mt-6 flex min-h-[60vh] items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-[#090b0d] sm:min-h-[560px] lg:mt-8 lg:min-h-[620px]"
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
              <div className="pointer-events-none absolute left-4 top-4 z-20 font-grotesk text-[8px] font-medium uppercase tracking-[0.2em] text-white/35 sm:left-6 sm:top-6 sm:text-[9px]">
                Selected item / {String(activeIndex + 1).padStart(2, '0')}
              </div>
              <div className="pointer-events-none absolute right-4 top-4 z-20 font-grotesk text-[8px] font-medium uppercase tracking-[0.2em] text-white/35 sm:right-6 sm:top-6 sm:text-[9px]">
                {activeProject?.category ?? activeMedia?.type}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {activeProject ? (
                  <motion.div
                    key={activeItem.id}
                    initial={reduced ? false : { opacity: 0, y: 18, scale: 0.975 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0, y: -12, scale: 0.985 }}
                    transition={{
                      duration: reduced ? 0 : 0.48,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative z-10 flex min-h-[60vh] w-full items-center justify-center sm:min-h-[560px] lg:min-h-[620px]"
                  >
                    <iframe
                      src={activeProject.liveUrl}
                      title={`${activeProject.title} interactive website preview`}
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="absolute inset-0 h-full w-full border-0 bg-white"
                    />
                  </motion.div>
                ) : activeMedia && activeMediaUrl ? (
                  <motion.div
                    key={activeItem.id}
                    initial={reduced ? false : { opacity: 0, y: 18, scale: 0.975 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduced ? undefined : { opacity: 0, y: -12, scale: 0.985 }}
                    transition={{
                      duration: reduced ? 0 : 0.48,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative z-10 flex min-h-[60vh] w-full items-center justify-center p-8 sm:min-h-[560px] lg:min-h-[620px]"
                  >
                    {activeMedia.type === 'image' ? (
                      <img
                        src={activeMediaUrl}
                        alt={activeMediaLabel}
                        decoding="async"
                        className="max-h-[55vh] max-w-full rounded-lg object-contain sm:max-h-[500px] lg:max-h-[560px]"
                      />
                    ) : (
                      <video
                        src={activeMediaUrl}
                        poster={activeMediaPoster}
                        aria-label={activeMediaLabel}
                        controls
                        playsInline
                        preload="metadata"
                        className="max-h-[55vh] max-w-full rounded-lg bg-black object-contain sm:max-h-[500px] lg:max-h-[560px]"
                      />
                    )}
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 z-20 hidden items-center gap-2 font-grotesk text-[8px] uppercase tracking-[0.18em] text-white/35 sm:flex sm:left-6 sm:bottom-6"
              >
                <span className="h-px w-6 bg-[#FB5607]/70" />
                <span>{activeProject?.year ?? 'Media'} / Tagline-Thread</span>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 z-20 font-grotesk text-[8px] uppercase tracking-[0.18em] text-white/35 sm:bottom-6 sm:right-6"
              >
                {String(activeIndex + 1).padStart(2, '0')} — {String(visibleItems.length).padStart(2, '0')}
              </div>
            </div>

            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-grotesk text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E9ECEF]/75">
                    The work archive
                  </p>
                  <p className="mt-1 font-manrope text-xs text-[#E9ECEF]/40">
                    Choose a project, photo or video to explore.
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous work item"
                    onClick={() => selectItem(activeIndex - 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#E9ECEF]/70 transition-colors hover:border-[#FB5607]/50 hover:text-[#FB5607]"
                  >
                    <ArrowLeft size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next work item"
                    onClick={() => selectItem(activeIndex + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#E9ECEF]/70 transition-colors hover:border-[#FB5607]/50 hover:text-[#FB5607]"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>

              <div
                role="group"
                aria-label="Filter portfolio items"
                className="mb-3 flex flex-wrap gap-2"
              >
                {portfolioFilters.map((filter) => {
                  const hasItems = portfolioItems.some((item) =>
                    matchesPortfolioFilter(item, filter.value),
                  )
                  if (!hasItems) return null

                  const isActive = filter.value === activeFilter
                  return (
                    <button
                      key={filter.value}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setActiveFilter(filter.value)
                        setActiveIndex(0)
                      }}
                      className={`rounded-full border px-3 py-1.5 font-grotesk text-[9px] font-semibold uppercase tracking-[0.15em] transition-colors ${
                        isActive
                          ? 'border-[#FB5607]/50 bg-[#FB5607]/10 text-[#FB5607]'
                          : 'border-white/10 bg-white/[0.03] text-[#E9ECEF]/55 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {filter.label}
                    </button>
                  )
                })}
              </div>

              <div
                role="tablist"
                aria-label="Projects, photos and videos"
                className="portfolio-carousel-track flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
              >
                {visibleItems.map((item, index) => {
                  const isActive = index === activeIndex
                  const project = item.type === 'project' ? item.project : null
                  const media = item.type === 'media' ? item.media : null
                  const accent =
                    project?.accentColor === 'purple' ? '#8338EC' : '#FB5607'
                  const title =
                    project?.title ??
                    (media?.alt || `Portfolio ${media?.type ?? 'media'}`)
                  const category =
                    project?.category ??
                    `Cloudinary ${media?.type === 'video' ? 'video' : 'photo'}`

                  return (
                    <button
                      key={item.id}
                      ref={(element) => {
                        thumbnailRefs.current[index] = element
                      }}
                      id={`work-tab-${item.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="portfolio-active-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectItem(index)}
                      onMouseEnter={() => selectItem(index)}
                      onKeyDown={(event) => handleThumbnailKeyDown(event, index)}
                      className={`group relative flex w-[250px] shrink-0 snap-start items-center gap-3 overflow-hidden rounded-xl border p-3 text-left transition-all duration-300 ${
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
                      {project
                        ? renderThumbnailVisual(project)
                        : media && renderMediaThumbnail(media)}
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="truncate font-grotesk text-[8px] font-semibold uppercase tracking-[0.15em] text-[#E9ECEF]/45">
                          {category}
                        </span>
                        <span
                          className={`truncate font-manrope text-xs font-semibold ${
                            isActive ? 'text-white' : 'text-[#E9ECEF]/70'
                          }`}
                        >
                          {title}
                        </span>
                        <span className="font-grotesk text-[9px] text-[#E9ECEF]/40">
                          {project?.year ?? media?.type}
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

    </section>
  )
}
