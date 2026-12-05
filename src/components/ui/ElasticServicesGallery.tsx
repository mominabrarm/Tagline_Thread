import React, { useRef } from 'react'
import { ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export interface ElasticGalleryItem {
  id: string
  num: string
  title: string
  category: string
  tagline: string
  description: string
  accent: string
  icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>
  capabilities?: { title: string; desc: string }[]
  metrics?: { label: string; value: string }
  image: string
  fallbackBg?: string
}

export interface ElasticServicesGalleryProps {
  items: ElasticGalleryItem[]
  activeIndex: number
  onActiveChange: (index: number, item: ElasticGalleryItem) => void
  onSelectService: (item: ElasticGalleryItem) => void
  className?: string
}

export const ElasticServicesGallery: React.FC<ElasticServicesGalleryProps> = ({
  items,
  activeIndex,
  onActiveChange,
  onSelectService,
  className = '',
}) => {
  const reduced = useReducedMotion()
  const galleryRef = useRef<HTMLDivElement>(null)

  // Keyboard navigation for desktop tablist
  const handleKeyDown = (e: React.KeyboardEvent, index: number, item: ElasticGalleryItem) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault()
      const nextIndex = (index + 1) % items.length
      onActiveChange(nextIndex, items[nextIndex])
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault()
      const prevIndex = (index - 1 + items.length) % items.length
      onActiveChange(prevIndex, items[prevIndex])
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (index === activeIndex) {
        onSelectService(item)
      } else {
        onActiveChange(index, item)
      }
    } else if (e.key === 'Home') {
      e.preventDefault()
      onActiveChange(0, items[0])
    } else if (e.key === 'End') {
      e.preventDefault()
      onActiveChange(items.length - 1, items[items.length - 1])
    }
  }

  return (
    <div className={`w-full ${className}`}>
      {/* ─── DESKTOP & TABLET: HORIZONTAL ELASTIC GALLERY (md and up) ─── */}
      <div
        ref={galleryRef}
        role="tablist"
        aria-label="Tagline-Thread Services Elastic Gallery"
        className="relative w-full h-[520px] sm:h-[560px] lg:h-[600px] xl:h-[620px] hidden md:flex items-stretch gap-2.5 lg:gap-3.5 select-none"
      >
        {items.map((item, index) => {
          const isActive = activeIndex === index
          const Icon = item.icon

          return (
            <div
              key={item.id}
              role="tab"
              id={`service-tab-${item.id}`}
              aria-controls={`service-panel-${item.id}`}
              aria-selected={isActive}
              tabIndex={0}
              onMouseEnter={() => {
                if (!isActive) onActiveChange(index, item)
              }}
              onClick={() => {
                if (!isActive) {
                  onActiveChange(index, item)
                } else {
                  onSelectService(item)
                }
              }}
              onKeyDown={(e) => handleKeyDown(e, index, item)}
              className={`group relative rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5400] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B] ${
                isActive
                  ? 'border border-opacity-60 shadow-2xl'
                  : 'border border-white/[0.08] hover:border-white/[0.22] hover:shadow-[0_0_20px_rgba(255,84,0,0.12)]'
              }`}
              style={{
                // Elastic flex proportions: 4.6 for active, 0.85 for collapsed
                flex: isActive ? 4.6 : 0.85,
                minWidth: '76px',
                transition: reduced
                  ? 'none'
                  : 'flex 700ms cubic-bezier(0.25, 1, 0.5, 1), transform 500ms ease, box-shadow 500ms ease, border-color 500ms ease',
                borderColor: isActive ? `${item.accent}99` : undefined,
                boxShadow: isActive
                  ? `0 0 45px -5px ${item.accent}35, 0 24px 60px rgba(0,0,0,0.75)`
                  : undefined,
              }}
            >
              {/* ── Background Imagery & Gradients ── */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Fallback gradient background */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      item.fallbackBg ||
                      (item.accent === '#8824FF' || item.accent === '#8338EC'
                        ? 'radial-gradient(ellipse at 70% 30%, rgba(136,36,255,0.28) 0%, rgba(8,9,11,0.96) 80%)'
                        : 'radial-gradient(ellipse at 70% 30%, rgba(255,84,0,0.25) 0%, rgba(8,9,11,0.96) 80%)'),
                  }}
                />

                {/* Full-bleed photography/artwork */}
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none ${
                      reduced
                        ? ''
                        : 'transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]'
                    } ${
                      isActive
                        ? 'scale-105 opacity-90'
                        : 'scale-100 opacity-25 grayscale-[30%] group-hover:opacity-45 group-hover:scale-102'
                    }`}
                    onError={(e) => {
                      ;(e.currentTarget as HTMLElement).style.display = 'none'
                    }}
                  />
                )}

                {/* Inactive dark overlay */}
                <div
                  className={`absolute inset-0 bg-[#08090B]/65 transition-opacity duration-500 ${
                    isActive ? 'opacity-0' : 'opacity-100 group-hover:bg-[#08090B]/45'
                  }`}
                />

                {/* Active panel cinematic dark vignette & gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/70 to-transparent transition-opacity duration-700 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Subtle top accent rim highlight on active */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                    boxShadow: `0 0 14px ${item.accent}`,
                  }}
                />
              </div>

              {/* ── ACTIVE PANEL CONTENT (minimal, elegant, editorial) ── */}
              <div
                id={`service-panel-${item.id}`}
                className={`absolute inset-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between pointer-events-none ${
                  reduced
                    ? ''
                    : 'transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]'
                } ${
                  isActive
                    ? 'opacity-100 translate-y-0 delay-100'
                    : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
              >
                {/* Top Row: Category Glass Badge & Floating 3D Vector Icon */}
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/[0.12] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: item.accent }}
                    />
                    <span className="font-grotesk text-xs uppercase tracking-widest text-[#E9ECEF] font-semibold">
                      {item.num} / {item.category}
                    </span>
                  </div>

                  {/* Floating 3D Vector Icon */}
                  <div
                    className="w-13 h-13 lg:w-15 lg:h-15 rounded-2xl flex items-center justify-center p-2 bg-black/40 backdrop-blur-md border border-white/[0.08]"
                    style={{
                      boxShadow: `0 0 25px -5px ${item.accent}40`,
                    }}
                  >
                    <Icon size={46} />
                  </div>
                </div>

                {/* Bottom Block: Service Title, Short Description, Contextual CTA */}
                <div className="space-y-4 max-w-xl pointer-events-auto">
                  <div>
                    <h3 className="font-playfair text-2xl sm:text-3xl lg:text-4xl xl:text-[2.6rem] font-semibold text-[#E9ECEF] leading-[1.14] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="font-manrope text-xs sm:text-sm text-[#E9ECEF]/75 leading-relaxed mt-2.5 max-w-lg">
                      {item.description}
                    </p>
                  </div>

                  {/* Contextual CTA */}
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        onSelectService(item)
                      }}
                      className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full font-manrope text-xs sm:text-sm font-semibold transition-all duration-300 shadow-lg group/btn"
                      style={{
                        backgroundColor: item.accent,
                        color: '#08090B',
                        boxShadow: `0 0 25px ${item.accent}50`,
                      }}
                    >
                      <span>Explore Capabilities</span>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={2.5}
                        className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      />
                    </button>

                    <a
                      href="#contact"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full font-manrope text-xs text-[#E9ECEF]/70 hover:text-white hover:bg-white/[0.06] transition-colors"
                    >
                      <span>Start a Project</span>
                      <ChevronRight size={13} />
                    </a>
                  </div>
                </div>
              </div>

              {/* ── INACTIVE PANELS: VERTICAL TITLE, NUMBER & ICON ── */}
              <div
                className={`absolute inset-0 p-4 sm:p-5 flex flex-col justify-between items-center pointer-events-none ${
                  reduced
                    ? ''
                    : 'transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]'
                } ${
                  isActive
                    ? 'opacity-0 scale-95'
                    : 'opacity-100 scale-100 delay-100'
                }`}
              >
                {/* Top: Service Number */}
                <span className="font-grotesk text-xs sm:text-sm font-bold tracking-wider text-[#8E959E] group-hover:text-white transition-colors">
                  {item.num}
                </span>

                {/* Center: Vertically oriented service title */}
                <div className="flex-1 flex items-center justify-center my-4 overflow-hidden">
                  <span
                    className="font-manrope text-xs lg:text-[13px] font-semibold tracking-[0.2em] uppercase text-[#8E959E] group-hover:text-[#E9ECEF] transition-colors duration-300 select-none whitespace-nowrap"
                    style={{
                      writingMode: 'vertical-rl',
                      transform: 'rotate(180deg)',
                    }}
                  >
                    {item.title}
                  </span>
                </div>

                {/* Bottom: Subtle 3D Icon glyph */}
                <div className="opacity-45 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center w-8 h-8">
                  <Icon size={26} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ─── MOBILE: TOUCH-FRIENDLY SEGMENTED ACCORDION GALLERY (< md) ─── */}
      <div className="flex flex-col gap-2.5 w-full md:hidden">
        {items.map((item, index) => {
          const isActive = activeIndex === index
          const Icon = item.icon

          if (isActive) {
            return (
              <div
                key={item.id}
                id={`mobile-panel-${item.id}`}
                className="relative rounded-2xl overflow-hidden p-5 sm:p-6 flex flex-col justify-between min-h-[390px] border shadow-2xl transition-all duration-500"
                style={{
                  borderColor: `${item.accent}90`,
                  boxShadow: `0 0 35px -5px ${item.accent}30, 0 20px 40px rgba(0,0,0,0.8)`,
                }}
              >
                {/* Background Artwork */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        item.fallbackBg ||
                        (item.accent === '#8824FF' || item.accent === '#8338EC'
                          ? 'radial-gradient(ellipse at 70% 30%, rgba(136,36,255,0.3) 0%, rgba(8,9,11,0.98) 80%)'
                          : 'radial-gradient(ellipse at 70% 30%, rgba(255,84,0,0.28) 0%, rgba(8,9,11,0.98) 80%)'),
                    }}
                  />
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-85"
                      onError={(e) => {
                        ;(e.currentTarget as HTMLElement).style.display = 'none'
                      }}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/75 to-[#08090B]/30" />
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                      boxShadow: `0 0 12px ${item.accent}`,
                    }}
                  />
                </div>

                {/* Top Badge & 3D Icon */}
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] backdrop-blur-md border border-white/[0.12]">
                    <span
                      className="w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ backgroundColor: item.accent }}
                    />
                    <span className="font-grotesk text-[11px] uppercase tracking-wider text-[#E9ECEF] font-semibold">
                      {item.num} / {item.category}
                    </span>
                  </div>

                  <div className="w-11 h-11 rounded-xl flex items-center justify-center p-1.5 bg-black/40 backdrop-blur-md border border-white/[0.08]">
                    <Icon size={36} />
                  </div>
                </div>

                {/* Bottom Content & CTAs */}
                <div className="relative z-10 space-y-3.5 pt-8">
                  <div>
                    <h3 className="font-playfair text-2xl font-semibold text-[#E9ECEF] leading-tight">
                      {item.title}
                    </h3>
                    <p className="font-manrope text-xs text-[#E9ECEF]/75 leading-relaxed mt-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectService(item)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-manrope text-xs font-semibold shadow-md active:scale-95 transition-transform"
                      style={{
                        backgroundColor: item.accent,
                        color: '#08090B',
                        boxShadow: `0 0 20px ${item.accent}45`,
                      }}
                    >
                      <span>Explore Capabilities</span>
                      <ArrowUpRight size={14} strokeWidth={2.4} />
                    </button>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full font-manrope text-xs text-[#E9ECEF]/70 hover:text-white bg-white/[0.04] border border-white/[0.08]"
                    >
                      <span>Start a Project</span>
                      <ChevronRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            )
          }

          // Inactive mobile pill bar
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onActiveChange(index, item)}
              className="w-full h-14 sm:h-15 rounded-2xl flex items-center justify-between px-4 sm:px-5 bg-[#121518]/85 hover:bg-[#181C21] active:bg-[#1C2026] border border-white/[0.08] hover:border-white/[0.18] transition-all text-left group"
            >
              <div className="flex items-center gap-3">
                <span className="font-grotesk text-xs tracking-wider text-[#8E959E] font-bold group-hover:text-white transition-colors">
                  {item.num}
                </span>
                <span className="font-manrope text-xs sm:text-sm font-medium text-[#EAECEE] group-hover:text-white transition-colors">
                  {item.title}
                </span>
              </div>

              <div className="flex items-center gap-2.5 opacity-60 group-hover:opacity-100 transition-opacity">
                <div className="w-6 h-6 flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <ChevronDown size={14} className="text-[#8E959E]" />
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
