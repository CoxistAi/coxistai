import { useEffect, useRef } from 'react'

const DURATION = 620
const CYCLE = 2600
const STAGGER = 180
const EASING = 'cubic-bezier(0.45, 0, 0.25, 1)'

/**
 * Replays the captured WAAPI wire pulse: a 64px dash travels along each
 * connector while fading in at 15% and out at 80% of its 620ms run.
 */
export function useWirePulse(enabled: boolean) {
  const ref = useRef<SVGSVGElement | null>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg || !enabled) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const paths = Array.from(svg.querySelectorAll<SVGPathElement>('path[data-pulse]'))
    if (paths.length === 0) return

    const animations: Animation[] = []

    const pulse = (path: SVGPathElement) => {
      const length = path.getTotalLength()
      if (!Number.isFinite(length) || length <= 0) return

      const dash = Math.min(64, length * 0.4)
      path.style.strokeDasharray = `${dash} ${length}`

      const animation = path.animate(
        [
          { strokeDashoffset: `${dash}`, opacity: 0 },
          { strokeDashoffset: `${dash * 0.7}`, opacity: 1, offset: 0.15 },
          { strokeDashoffset: `${-(length - dash)}`, opacity: 1, offset: 0.8 },
          { strokeDashoffset: `${-(length + dash)}`, opacity: 0 },
        ],
        { duration: DURATION, easing: EASING },
      )

      animations.push(animation)
      animation.finished
        .then(() => {
          const index = animations.indexOf(animation)
          if (index >= 0) animations.splice(index, 1)
        })
        .catch(() => {
          /* cancelled on unmount */
        })
    }

    const timeouts = paths.map((path, index) =>
      window.setTimeout(() => pulse(path), 400 + index * STAGGER),
    )
    const intervals = paths.map((path, index) =>
      window.setInterval(() => pulse(path), CYCLE + index * STAGGER),
    )

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id))
      intervals.forEach((id) => window.clearInterval(id))
      animations.forEach((animation) => animation.cancel())
    }
  }, [enabled])

  return ref
}
