import { useEffect, useRef, useState } from 'react'

const LINES = [
  ['$ npm run scan', ''],
  ['reading  requirements.txt, package-lock.json', 'muted'],
  ['checking 42 packages against advisories', 'muted'],
  ['sandbox  install, no network, read-only root', 'muted'],
  ['', ''],
  ['lodash 4.17.15 — 5 known vulnerabilities', 'bad'],
  ['requests 2.19.0 — 10 known vulnerabilities', 'bad'],
  ['crypto-helper 1.0.3 — read ~/.aws, opened socket', 'bad'],
  ['41 packages clean', 'ok'],
]

export default function ScanTerminal() {
  const box = useRef(null)
  const [count, setCount] = useState(LINES.length)

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !box.current) return
    let timer
    setCount(0)
    const run = (n) => {
      setCount(n)
      if (n >= LINES.length) return
      timer = setTimeout(() => run(n + 1), LINES[n][0] ? 420 : 160)
    }
    const io = new IntersectionObserver((entries, obs) => {
      if (entries.some((e) => e.isIntersecting)) { obs.disconnect(); run(1) }
    }, { threshold: 0.35 })
    io.observe(box.current)
    return () => { io.disconnect(); clearTimeout(timer) }
  }, [])

  return (
    <figure className="term" ref={box}>
      <div className="bar" aria-hidden="true"><i /><i /><i /></div>
      <figcaption className="sr-only">
        A run of the dependency scanner. It flags three risky packages and returns a verdict of block.
      </figcaption>
      <div className="l">
        {LINES.slice(0, count).map((line, i) => (
          <div className={line[1]} key={i}>{line[0] || ' '}</div>
        ))}
      </div>
      {count >= LINES.length && (
        <div className="verdict">
          <span className="mono">Verdict</span>
          <span className="mono bad">Block — do not install</span>
        </div>
      )}
    </figure>
  )
}
