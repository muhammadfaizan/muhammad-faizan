import { useEffect, useRef } from 'react'

/* The dark panel widens as you scroll, sweeping across the headline,
   which is white with difference blending, so each letter inverts as it passes. */
export default function HeroSplit() {
  const panel = useRef(null)

  useEffect(() => {
    const el = panel.current
    if (!el) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let ticking = false
    const sweep = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        ticking = false
        if (still || window.innerWidth <= 900) { el.style.width = ''; return }
        const p = Math.min(window.scrollY / Math.max(window.innerHeight * 0.85, 1), 1)
        el.style.width = `${42 + p * 58}%`
      })
    }
    addEventListener('scroll', sweep, { passive: true })
    addEventListener('resize', sweep)
    sweep()
    return () => { removeEventListener('scroll', sweep); removeEventListener('resize', sweep) }
  }, [])

  return <div className="curtain" ref={panel} aria-hidden="true" />
}
