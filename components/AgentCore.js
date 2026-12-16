import { useEffect, useRef, useState } from 'react'

const TOOLS = [
  { name: 'OpenAI', note: 'LLM apps and agents, including OpenAI Agents compatibility.' },
  { name: 'Gemini', note: 'Google Gemini and Vertex AI integrations.' },
  { name: 'Azure OpenAI', note: 'GPT models deployed through Azure.' },
  { name: 'HubSpot', note: 'CRM data connected to product workflows.' },
  { name: 'Zapier', note: 'Automations that link apps without manual steps.' },
  { name: 'Zoom', note: 'Meeting integrations with Zoom and GoTo Meeting.' },
  { name: 'OAuth', note: 'Sign-in with Microsoft and Google.' },
  { name: 'Marketplace', note: 'Facebook Marketplace integration.' },
  { name: 'NestJS', note: 'Typed Node.js services behind the agents.' },
]

export default function AgentCore() {
  const canvasRef = useRef(null)
  const labelRefs = useRef([])
  const [active, setActive] = useState(null)
  const activeRef = useRef(null)
  activeRef.current = active

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame, w, h, angle = 0.4, last = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (still) draw(0)
    }

    function draw(time) {
      const dt = Math.min(time - last, 50)
      last = time
      if (!still && activeRef.current === null) angle += dt * 0.00012
      const cx = w / 2, cy = h / 2
      const radius = Math.min(w * 0.41, h * 0.46)
      ctx.clearRect(0, 0, w, h)

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.7)
      glow.addColorStop(0, 'rgba(139,108,255,0.55)')
      glow.addColorStop(1, 'rgba(139,108,255,0)')
      ctx.fillStyle = glow
      ctx.fillRect(0, 0, w, h)

      // orbit rings
      ctx.strokeStyle = 'rgba(160,180,255,0.16)'
      ctx.lineWidth = 1
      for (const s of [1, 0.66]) {
        ctx.beginPath()
        ctx.ellipse(cx, cy, radius * s, radius * s * 0.75, 0, 0, Math.PI * 2)
        ctx.stroke()
      }

      TOOLS.forEach((tool, i) => {
        const a = angle + (i / TOOLS.length) * Math.PI * 2
        const depth = (Math.sin(a) + 1) / 2
        const x = cx + Math.cos(a) * radius
        const y = cy + Math.sin(a) * radius * 0.75 + Math.sin(a * 3) * radius * 0.12
        const on = activeRef.current === i

        ctx.strokeStyle = on ? '#4fe3ff' : `rgba(139,160,255,${0.15 + depth * 0.3})`
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(x, y)
        ctx.stroke()

        // a request travels out, the response travels back
        if (!still) {
          const t = (time * 0.00035 + i * 0.29) % 2
          const p = t < 1 ? t : 2 - t
          ctx.fillStyle = t < 1 ? '#4fe3ff' : '#ffb547'
          ctx.beginPath()
          ctx.arc(cx + (x - cx) * p, cy + (y - cy) * p, 2.4, 0, Math.PI * 2)
          ctx.fill()
        }

        const el = labelRefs.current[i]
        if (el) {
          el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${0.82 + depth * 0.22})`
          el.style.opacity = on ? 1 : 0.55 + depth * 0.45
          el.style.zIndex = Math.round(depth * 10) + 2
        }
      })

      ctx.fillStyle = '#e8eeff'
      ctx.beginPath()
      ctx.arc(cx, cy, 30, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#070b2e'
      ctx.font = '600 14px "Unbounded Variable", sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('MCP', cx, cy + 1)

      if (!still) frame = requestAnimationFrame(draw)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()
    if (!still) frame = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="core" onMouseLeave={() => setActive(null)}>
      <canvas ref={canvasRef} aria-hidden="true" />
      {TOOLS.map((tool, i) => (
        <button
          key={tool.name}
          ref={(el) => (labelRefs.current[i] = el)}
          type="button"
          className="node"
          aria-pressed={active === i}
          onMouseEnter={() => setActive(i)}
          onFocus={() => setActive(i)}
          onBlur={() => setActive(null)}
          onClick={() => setActive(i)}
        >
          {tool.name}
        </button>
      ))}
      <p className="core-note" aria-live="polite">
        {active === null ? 'Pick a connection to see what I have built with it.' : TOOLS[active].note}
      </p>
    </div>
  )
}
