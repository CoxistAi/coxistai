import { useEffect, useState } from 'react'

/**
 * Cycles the highlighted node. Mirrors the captured "on" class hand-off
 * between cards (~1.65s per node), and stays static when the map is off
 * screen or the visitor prefers reduced motion.
 */
export function useActiveNode(count: number, enabled = true, intervalMs = 1650) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!enabled || count <= 1) return
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % count)
    }, intervalMs)

    return () => window.clearInterval(id)
  }, [count, enabled, intervalMs])

  return active
}
