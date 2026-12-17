import { useEffect, useRef, useState } from 'react'

const STORE_KEY = 'visitor-no'

function remembered() {
  try {
    const n = Number(sessionStorage.getItem(STORE_KEY))
    return Number.isFinite(n) && n > 0 ? n : null
  } catch {
    return null
  }
}

/* Counts one visit per browser session, so a refresh doesn't inflate the number.
   Renders nothing at all if the counting service can't be reached. */
export default function VisitorCount() {
  const [total, setTotal] = useState(null)
  const [shown, setShown] = useState(0)
  const frame = useRef(null)

  useEffect(() => {
    let live = true
    const seen = remembered()
    if (seen) { setTotal(seen); return }

    fetch('/api/visits')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const value = data ? Number(data.value) : NaN
        // Number(null) is 0, which would read as "visitor No. 0" — require a real count.
        if (!live || !Number.isFinite(value) || value <= 0) return
        try { sessionStorage.setItem(STORE_KEY, String(value)) } catch {}
        setTotal(value)
      })
      .catch(() => {})

    return () => { live = false }
  }, [])

  useEffect(() => {
    if (total === null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(total)
      return
    }
    const started = performance.now()
    const tick = (now) => {
      const p = Math.min((now - started) / 900, 1)
      setShown(Math.round(total * (1 - Math.pow(1 - p, 4))))
      if (p < 1) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [total])

  if (total === null) return null

  return (
    <span className="visits">
      You are visitor <b>No.&nbsp;{shown.toLocaleString('en-US')}</b>
    </span>
  )
}
