import type React from 'react'

export interface NeonGlyphsProps {
  colors?: string[]
  characters?: string
  fontFamily?: string
  cellSize?: number
  depth?: number
  tilt?: number
  turn?: number
  rotation?: number
  perspective?: number
  sway?: number
  speed?: number
  density?: number
  trails?: number
  glow?: number
  flicker?: number
  scramble?: number
  brightness?: number
  fade?: number
  aberration?: number
  variation?: number
  opacity?: number
  intro?: boolean
  mouseInteraction?: boolean
  burstOnClick?: boolean
  lightMode?: boolean
  paused?: boolean
  dpr?: number
  className?: string
}

declare const NeonGlyphs: React.FC<NeonGlyphsProps>

export default NeonGlyphs
