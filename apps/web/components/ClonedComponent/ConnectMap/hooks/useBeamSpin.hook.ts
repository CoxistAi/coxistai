import { useEffect, useRef } from 'react'

const DURATION = 1960
const STEPS = 59

/**
 * Rotates the hub's conic highlight in 59 discrete steps every 1.96s,
 * matching the captured `beam-spin` keyframes without needing a CSS file.
 */
export function useBeamSpin<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const animation = element.animate(
      [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }],
      { duration: DURATION, iterations: Infinity, easing: `steps(${STEPS})` },
    )

    return () => animation.cancel()
  }, [])

  return ref
}
