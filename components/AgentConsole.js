import { useEffect, useRef, useState } from 'react'
import { QA } from '../lib/site'

const MATCH = [
  [/train|workshop|teach|course|team/, 1],
  [/scale|user|cost|token|metric|number|proof/, 2],
  [/work|job|compan|experience|role|where|client/, 3],
  [/free|avail|project|rate|hire|employ|start/, 4],
]

export default function AgentConsole() {
  const [active, setActive] = useState(0)
  const [label, setLabel] = useState(QA[0].q)
  const [shown, setShown] = useState(null) // null = show the whole answer (server render)
  const timer = useRef(null)
  const live = useRef(null)

  useEffect(() => () => clearInterval(timer.current), [])

  function answer(index, asked) {
    clearInterval(timer.current)
    setActive(index)
    setLabel(asked || QA[index].q)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still) { setShown(null); return }
    const parts = QA[index].html.split(/(?<=>)|(?= )/)
    let n = 0
    setShown('')
    timer.current = setInterval(() => {
      n += 1
      setShown(parts.slice(0, n).join(''))
      if (n >= parts.length) { clearInterval(timer.current); setShown(null) }
    }, 10)
  }

  function onSubmit(e) {
    e.preventDefault()
    const field = e.currentTarget.elements.q
    const value = field.value.trim()
    if (!value) return
    field.value = ''
    const key = value.toLowerCase()
    let index = 0
    for (const [re, i] of MATCH) { if (re.test(key)) { index = i; break } }
    answer(index, value)
  }

  const typing = shown !== null

  return (
    <div className="console">
      <div className="screen">
        <div className="turn">
          <h3 className="q"><i aria-hidden="true">&gt;</i><span>{label}</span></h3>
          <p className="trace" dangerouslySetInnerHTML={{ __html: QA[active].trace }} />
          <div
            ref={live}
            className={typing ? 'ans caret' : 'ans'}
            aria-live="polite"
            dangerouslySetInnerHTML={{ __html: typing ? shown : QA[active].html }}
          />
        </div>
        {/* Every answer stays in the markup so the page is complete without JavaScript. */}
        {QA.map((item, i) =>
          i === active ? null : (
            <div className="turn" hidden key={item.id}>
              <h3 className="q"><i aria-hidden="true">&gt;</i><span>{item.q}</span></h3>
              <div className="ans" dangerouslySetInnerHTML={{ __html: item.html }} />
            </div>
          )
        )}
      </div>

      <div className="asks">
        <p className="mono">Ask it</p>
        <div className="asks">
          {QA.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className="ask"
              aria-pressed={i === active}
              onClick={() => answer(i)}
            >
              {item.q}
            </button>
          ))}
        </div>
        <form className="askform" onSubmit={onSubmit}>
          <input name="q" placeholder="Or type your own…" autoComplete="off" aria-label="Ask a question" />
          <button type="submit">Ask</button>
        </form>
        <p className="mono note">Answers come from my own repositories and work history. No invented clients.</p>
      </div>
    </div>
  )
}
