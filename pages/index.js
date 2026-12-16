import Head from 'next/head'
import AgentCore from '../components/AgentCore'

const GITHUB = 'https://github.com/muhammadfaizan'
const LINKEDIN = 'https://www.linkedin.com/in/mfaizan1/'
const EMAIL = 'muhammad.faizan01@live.com'

const PROJECTS = [
  {
    name: 'In-Tune',
    repo: 'ai-tinkerer-hackathon-2026',
    text: 'An Android habit coach that notices long app sessions and sends a considerate nudge toward your own goals. Built for the AI Tinkerers Hackathon 2026.',
    stack: 'Kotlin, Jetpack Compose, Node.js, Express, OpenRouter, Exa',
  },
  {
    name: 'FDE learning path',
    repo: 'fde-learning-path',
    text: 'A commit-by-commit course that goes from Python basics to a tested, containerised RAG API that cites its sources and refuses when it has no evidence.',
    stack: 'Python, FastAPI, RAG, Docker, CI',
  },
]

const OFFERS = [
  ['Projects', 'AI agents, MCP servers, LLM integrations, and custom web and cloud applications.', 'Discuss a project'],
  ['Employment', 'Open to senior agentic AI and full-stack roles.', 'Discuss a role'],
  ['AI training', 'Corporate training for teams on building with AI agents, MCP and LLMs. I also run Four Colours at Work, a three-hour team workshop.', 'Book training'],
]

const EXPERIENCE = [
  ['May 2024 to now', 'Senior full-stack developer, self-employed', 'Voice-enabled agents, MCP servers and Gemini on Vertex AI. Agent configuration and skills that cut token usage by 25%.'],
  ['2023 to 2024', 'Senior full-stack developer, Bliq', 'Cloud Functions, database design, gRPC services and an AI project for customer support.'],
  ['2022 to 2023', 'Senior full-stack developer, ACTANO', 'Secure file transfer, real-time notifications, and a Microsoft Teams app with single sign-on.'],
  ['2019 to 2022', 'Full-stack developer, TIMIFY', 'Node.js and GraphQL, plus HubSpot, Zapier, Zoom and GoTo Meeting integrations and a phone booking bot.'],
  ['2018 to 2019', 'Lead frontend engineer, Daraz', 'AMP compliance, mobile app redirection and fixes under high live traffic.'],
]

const RECORD = [
  ['1.5M', 'daily users on an app I created.'],
  ['80%', 'lower hosting and file costs after moving to a GDPR-compliant cloud file architecture.'],
  ['10+', 'years shipping software, from architecture through deployment and monitoring.'],
]

const STACK = [
  ['AI and agents', 'AI agents, MCP servers, LLM apps, RAG, prompt engineering, voice assistants'],
  ['Backend', 'TypeScript, Node.js, NestJS, Express, GraphQL, gRPC, REST'],
  ['Frontend', 'React, Next.js, UI systems, performance, accessibility'],
  ['Delivery', 'System design, cloud functions, GitHub Actions, Vercel, testing, monitoring'],
]

export default function Home() {
  const title = 'Muhammad Faizan | Senior agentic AI developer and trainer'
  const description = 'Senior agentic AI developer. Available for projects, employment and AI training.'
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta name="theme-color" content="#070b2e" />
        <link rel="icon" href="/icon.svg" />
      </Head>

      <div className="floor" aria-hidden="true" />

      <header className="bar">
        <a className="name" href="#top">Muhammad Faizan</a>
        <nav>
          <a href="#hire">Hire me</a>
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div>
            <h1>I build AI agents and wire them into the systems you already run.</h1>
            <p>
              Senior agentic AI developer with a decade in software. I build agents and MCP servers,
              train teams to use AI, and I am available for projects and employment.
            </p>
            <div className="actions">
              <a className="button primary" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="button" href={GITHUB}>See my GitHub</a>
            </div>
          </div>
          <AgentCore />
        </section>

        <section id="hire">
          <h2>How we can work together</h2>
          <div className="offers">
            {OFFERS.map(([name, text, action]) => (
              <article key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(action)}`}>{action}</a>
              </article>
            ))}
          </div>
        </section>

        <section id="work">
          <h2>Work you can inspect</h2>
          <article className="feature">
            <div>
              <h3>Supply-Chain Sandbox</h3>
              <p>
                Screens a dependency update before you trust it. It checks Python, npm, RubyGems and Go
                projects for known vulnerabilities and malicious patterns, installs Python packages in a
                locked-down container, and returns pass, warn or block.
              </p>
              <p className="meta">Python, Docker, OSV-Scanner, GuardDog, GitHub Actions</p>
              <a className="button" href={`${GITHUB}/supply-chain-sandbox`}>Read the code</a>
            </div>
            <figure>
              <img src="/demo-scan.gif" alt="Terminal recording: the clean package passes and the simulated malicious package is blocked" loading="lazy" />
              <figcaption>A real run of the scanner against a clean and a simulated malicious package.</figcaption>
            </figure>
          </article>

          <div className="projects">
            {PROJECTS.map((p) => (
              <article key={p.repo}>
                <h3><a href={`${GITHUB}/${p.repo}`}>{p.name}</a></h3>
                <p>{p.text}</p>
                <p className="meta">{p.stack}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>Track record</h2>
          <dl className="record">
            {RECORD.map(([figure, text]) => (
              <div key={figure}>
                <dt>{figure}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2>Experience</h2>
          <dl className="stack">
            {EXPERIENCE.map(([when, role, text]) => (
              <div key={when}>
                <dt>{when}</dt>
                <dd><strong>{role}</strong><br />{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="stack">
          <h2>Stack</h2>
          <dl className="stack">
            {STACK.map(([group, items]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="contact">
          <h2>Need a developer or an AI trainer?</h2>
          <p>Tell me about the project, the role or the team you want trained.</p>
          <div className="actions">
            <a className="button primary" href={`mailto:${EMAIL}`}>Email me</a>
            <a className="button" href={LINKEDIN}>Connect on LinkedIn</a>
          </div>
        </section>
      </main>
    </>
  )
}
