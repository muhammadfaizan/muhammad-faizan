import Link from 'next/link'
import { PERSON } from '../lib/site'

export default function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <div className="navrow mono">
        <Link className="mark dither" href="/" aria-label="Home" />
        <Link href="/services/ai-agent-development">Agents</Link>
        <Link href="/services/corporate-ai-training">Training</Link>
        <Link href="/work">Work</Link>
        <Link href="/book">Book</Link>
        <Link href="/#hire">Hire me<span className="dot" aria-hidden="true" /></Link>
        <a href={PERSON.github}>GitHub</a>
      </div>
      <div className="ticker mono" aria-hidden="true">
        <div>
          {[0, 1].map((n) => (
            <span key={n} className="tickrow">
              Open to projects · Employment · AI training for teams · Karachi, remote ·{' '}
            </span>
          ))}
        </div>
      </div>
    </nav>
  )
}
