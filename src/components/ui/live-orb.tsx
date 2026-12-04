import React, { useEffect, useRef, useState } from 'react'
import {
  createLiveOrb,
  fallbackFaceStyle,
  resolveDark,
  resolveVariant,
  watchTheme,
  type LiveOrbInstance,
  type LiveOrbOptions,
  type LiveOrbTheme,
  type LiveOrbVariant,
} from './live-orb-vanilla'

// Adapted from the 23rd.dev Live Orb registry component.
export type { LiveOrbInstance, LiveOrbOptions, LiveOrbTheme, LiveOrbVariant }

export interface LiveOrbProps extends Omit<LiveOrbOptions, 'onHasGl'> {
  className?: string
  size?: number
}

export const LiveOrb: React.FC<LiveOrbProps> = ({
  className = '',
  size = 280,
  variant,
  color,
  eyeColor,
  colors,
  interactive = true,
  blink = true,
  theme = 'auto',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const instanceRef = useRef<LiveOrbInstance | null>(null)
  const [hasGl, setHasGl] = useState(false)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const sync = () => setDark(resolveDark(theme))
    sync()
    return watchTheme(sync)
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    instanceRef.current = createLiveOrb(canvas, {
      variant,
      color,
      eyeColor,
      colors,
      interactive,
      blink,
      theme,
      onHasGl: setHasGl,
    })

    return () => {
      instanceRef.current?.destroy()
      instanceRef.current = null
    }
  }, [])

  useEffect(() => {
    instanceRef.current?.setOptions({
      variant,
      color,
      eyeColor,
      colors,
      interactive,
      blink,
      theme,
      onHasGl: setHasGl,
    })
  }, [variant, color, eyeColor, colors, interactive, blink, theme])

  const resolved = resolveVariant(variant, color, eyeColor, colors, dark)

  return (
    <div
      data-slot="live-orb"
      role="img"
      aria-label="Interactive Tagline-Thread orb"
      className={`relative shrink-0 ${className}`.trim()}
      style={{ width: size, height: size }}
    >
      {!hasGl && (
        <div
          aria-hidden="true"
          className="absolute inset-[2%] overflow-hidden rounded-full"
          style={fallbackFaceStyle(resolved)}
        >
          <span
            className="absolute rounded-full"
            style={{
              backgroundColor: resolved.eye,
              width: '13%',
              height: '28%',
              left: '31%',
              top: '34%',
            }}
          />
          <span
            className="absolute rounded-full"
            style={{
              backgroundColor: resolved.eye,
              width: '13%',
              height: '28%',
              left: '56%',
              top: '34%',
            }}
          />
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      />
    </div>
  )
}
