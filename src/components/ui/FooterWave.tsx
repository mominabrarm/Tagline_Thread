import React, { useEffect, useRef } from 'react'

const FRAME_INTERVAL = 1000 / 30

export const FooterWave: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId: number
    let time = 0
    let lastFrameTime = 0
    let isVisible = false
    let pageVisible = !document.hidden

    const resize = () => {
      if (!canvas) return
      canvas.width = canvas.offsetWidth || window.innerWidth
      canvas.height = 90
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const drawWave = (timestamp: number) => {
      if (!isVisible || !pageVisible) return
      if (timestamp - lastFrameTime < FRAME_INTERVAL) {
        animId = requestAnimationFrame(drawWave)
        return
      }

      const elapsed = lastFrameTime ? timestamp - lastFrameTime : FRAME_INTERVAL
      lastFrameTime = timestamp
      time += elapsed * 0.0015
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cols = Math.floor(canvas.width / 14)
      const rows = 5

      for (let col = 0; col < cols; col++) {
        const x = col * 14 + 7
        const colRatio = cols > 0 ? col / cols : 0

        for (let row = 0; row < rows; row++) {
          // Double sine wave equations for interference effect
          const wave1 = Math.sin(col * 0.22 + time * 1.2 + row * 0.4) * 16
          const wave2 = Math.cos(col * 0.14 - time * 0.9 + row * 0.6) * 12
          const y = 35 + (row - 2) * 10 + wave1 + wave2

          // Interpolate between vibrant neon orange #FF5400 and electric purple #8824FF
          const orangeWeight = 1 - colRatio
          const r = Math.round(255 * orangeWeight + 136 * colRatio)
          const g = Math.round(84 * orangeWeight + 36 * colRatio)
          const b = Math.round(0 * orangeWeight + 255 * colRatio)

          const pulse = Math.sin(col * 0.3 + time * 2 + row) * 0.25 + 0.65
          const alpha = Math.max(0.1, Math.min(0.9, pulse * (1 - Math.abs(row - 2) * 0.18)))

          ctx.beginPath()
          ctx.arc(x, y, 2.2, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`
          ctx.fill()
        }
      }

      animId = requestAnimationFrame(drawWave)
    }

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
      if (isVisible && pageVisible) {
        lastFrameTime = 0
        animId = requestAnimationFrame(drawWave)
      } else {
        cancelAnimationFrame(animId)
      }
    })
    const handleVisibilityChange = () => {
      pageVisible = !document.hidden
      if (pageVisible && isVisible) {
        lastFrameTime = 0
        animId = requestAnimationFrame(drawWave)
      } else {
        cancelAnimationFrame(animId)
      }
    }

    observer.observe(canvas)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      cancelAnimationFrame(animId)
      observer.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className="w-full h-24 overflow-hidden pointer-events-none my-2">
      <canvas ref={canvasRef} className="w-full h-24 block" />
    </div>
  )
}
