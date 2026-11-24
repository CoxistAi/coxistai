'use client'

import React, { useEffect, useRef } from 'react'

export interface PixelGridProps {
  theme?: 'light' | 'dark'
  cellSize?: number
  className?: string
}

interface CellState {
  current: number
  target: number
}

/**
 * Interactive squared-pixel grid background.
 * Hovering illuminates squared pixels with a smooth CoxistAi gradient
 * that gently fades out as the pointer moves.
 */
export function PixelGrid({ theme = 'light', cellSize = 28, className }: PixelGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let cols = 0
    let rows = 0
    let cells: CellState[] = []
    let rafId = 0
    let pointerX = -9999
    let pointerY = -9999

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      cols = Math.ceil(width / cellSize) + 1
      rows = Math.ceil(height / cellSize) + 1
      cells = Array.from({ length: cols * rows }, () => ({ current: 0, target: 0 }))
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pointerX = x
        pointerY = y
      } else {
        pointerX = -9999
        pointerY = -9999
      }
    }

    const onPointerLeave = () => {
      pointerX = -9999
      pointerY = -9999
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      const hoverCol = pointerX >= 0 ? Math.floor(pointerX / cellSize) : -10
      const hoverRow = pointerY >= 0 ? Math.floor(pointerY / cellSize) : -10

      const gridStroke =
        theme === 'dark' ? 'rgba(148, 163, 184, 0.09)' : 'rgba(15, 23, 42, 0.045)'

      let needsNextFrame = false

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const idx = r * cols + c
          const cell = cells[idx]
          if (!cell) continue

          // Squared pixel hover target with soft 1-cell neighbor falloff
          if (!reducedMotion && hoverCol >= 0 && hoverRow >= 0) {
            const dx = Math.abs(c - hoverCol)
            const dy = Math.abs(r - hoverRow)
            if (dx === 0 && dy === 0) {
              cell.target = 1
            } else if (dx <= 1 && dy <= 1) {
              cell.target = Math.max(cell.target, 0.38)
            } else {
              cell.target = 0
            }
          } else {
            cell.target = 0
          }

          // Smooth attack & decay
          if (cell.target > cell.current) {
            cell.current += (cell.target - cell.current) * 0.22
          } else {
            cell.current *= 0.92
            if (cell.current < 0.004) cell.current = 0
          }

          if (cell.current > 0.004 || cell.target > 0) {
            needsNextFrame = true
          }

          const x = c * cellSize
          const y = r * cellSize

          // Draw subtle squared pixel border
          ctx.strokeStyle = gridStroke
          ctx.lineWidth = 1
          ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1)

          // Draw smooth gradient highlight inside hovered squared pixel
          if (cell.current > 0.005) {
            const grad = ctx.createLinearGradient(x, y, x + cellSize, y + cellSize)
            if (theme === 'dark') {
              grad.addColorStop(0, `rgba(0, 99, 225, ${0.42 * cell.current})`)
              grad.addColorStop(0.55, `rgba(59, 130, 246, ${0.32 * cell.current})`)
              grad.addColorStop(1, `rgba(56, 189, 248, ${0.24 * cell.current})`)
            } else {
              grad.addColorStop(0, `rgba(0, 99, 225, ${0.18 * cell.current})`)
              grad.addColorStop(0.55, `rgba(59, 130, 246, ${0.13 * cell.current})`)
              grad.addColorStop(1, `rgba(56, 189, 248, ${0.09 * cell.current})`)
            }

            ctx.fillStyle = grad
            ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2)

            // Crisp inner highlight border on active squared pixel
            ctx.strokeStyle =
              theme === 'dark'
                ? `rgba(96, 165, 250, ${0.45 * cell.current})`
                : `rgba(0, 99, 225, ${0.28 * cell.current})`
            ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1)
          }
        }
      }

      if (needsNextFrame || pointerX >= 0) {
        rafId = requestAnimationFrame(draw)
      } else {
        rafId = 0
      }
    }

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(draw)
      }
    }

    const handleMove = (e: PointerEvent) => {
      onPointerMove(e)
      startLoop()
    }

    resize()
    draw()

    const ro = new ResizeObserver(() => {
      resize()
      draw()
    })
    if (canvas.parentElement) {
      ro.observe(canvas.parentElement)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave)

    return () => {
      ro.disconnect()
      window.removeEventListener('pointermove', handleMove)
      document.removeEventListener('mouseleave', onPointerLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [theme, cellSize])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}
