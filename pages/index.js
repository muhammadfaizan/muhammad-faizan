import Head from 'next/head'
import Link from 'next/link'
import Nav from '../components/Nav'
import AgentConsole from '../components/AgentConsole'
import ScanTerminal from '../components/ScanTerminal'
import HeroSplit from '../components/HeroSplit'
import VisitorCount from '../components/VisitorCount'
import { SITE_URL, PERSON, QA, BOOK } from '../lib/site'

const TITLE = 'Muhammad Faizan — Agentic AI Developer | AI Agents & MCP Servers'
const DESCRIPTION =
  'Senior agentic AI developer in Karachi building AI agents, MCP servers and LLM integrations in TypeScript. Available for projects, employment and corporate AI training.'

export default function Home({ site }) {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': `${site}/#person`,
      name: PERSON.name,
      jobTitle: PERSON.role,
      description: DESCRIPTION,
      url: site,
      image: `${site}/og.png`,
      email: `mailto:${PERSON.email}`,
      sameAs: [PERSON.github, PERSON.linkedin],
      address: {
        '@type': 'PostalAddress',
        addressLocality: PERSON.locality,
        addressCountry: PERSON.country,
      },
      knowsAbout: [
        'AI agents', 'Model Context Protocol', 'MCP servers', 'Large language models',
        'Retrieval augmented generation', 'TypeScript', 'Node.js', 'NestJS', 'React',
        'Next.js', 'GraphQL', 'gRPC', 'Google Vertex AI', 'OpenAI API', 'Software architecture',
      ],
      makesOffer: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI agent and MCP server development', serviceType: 'Software development' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate AI training', serviceType: 'Training' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Full-stack web and cloud development', serviceType: 'Software development' } },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      url: site,
      name: `${PERSON.name} — ${PERSON.role}`,
      description: DESCRIPTION,
      inLanguage: 'en',
      publisher: { '@id': `${site}/#person` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${site}/#faq`,
      mainEntity: QA.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.text },
      })),
    },
  ]

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={`${site}/`} />
        <meta name="author" content={PERSON.name} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
        <meta name="theme-color" content="#f1eee7" />

        <meta property="og:type" content="profile" />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${site}/`} />
        <meta property="og:site_name" content={PERSON.name} />
        <meta property="og:locale" content="en_US" />
        <meta property="og:image" content={`${site}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${PERSON.name}, ${PERSON.role}`} />
        <meta property="profile:first_name" content="Muhammad" />
        <meta property="profile:last_name" content="Faizan" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={`${site}/og.png`} />

        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>

      <Nav />

      <header className="hero">
        <HeroSplit />
        <div className="hero-in">
          <p className="eyebrow mono">
            <span>{PERSON.name}</span><span aria-hidden="true">/</span>
            <span>{PERSON.role}</span><span aria-hidden="true">/</span>
            <span>Est. 2014</span>
          </p>
          <h1>Agents that do the work, not the demo.</h1>
          <p className="lede">
            I build AI agents and MCP servers, and wire them into the systems a business
            already runs. Ten years of shipping software behind every one of them.
          </p>
        </div>
        <p className="scrollcue mono"><b aria-hidden="true" /> Scroll to ask me anything</p>
        <p className="stamp mono" aria-hidden="true">01 — Available<br />Dec 2026</p>
      </header>

      <main>
        <section className="dark" id="agent" aria-labelledby="agent-h">
          <div className="shead">
            <h2 id="agent-h">Don&apos;t read a CV. Interrogate it.</h2>
            <span className="mono">02 / The agent</span>
          </div>
          <AgentConsole />
        </section>

        <section id="work" aria-labelledby="work-h">
          <div className="shead">
            <h2 id="work-h">The work is public. Go read it.</h2>
            <span className="mono">03 / Repositories</span>
          </div>
          <div className="repo">
            <div>
              <h3>Supply-Chain Sandbox</h3>
              <p>
                Before you trust a new version of a dependency, this screens it. Known
                vulnerabilities, malware heuristics, and a locked-down container with no network
                where the package is installed and watched. It returns pass, warn or block, and
                ships as a GitHub Action.
              </p>
              <p className="tags mono">Python · Docker · OSV-Scanner · GuardDog · GitHub Actions</p>
              <a className="btn" href={`${PERSON.github}/supply-chain-sandbox`}>Read the code</a>
            </div>
            <ScanTerminal />
          </div>

          <div className="more">
            <article>
              <h3><a href={`${PERSON.github}/ai-tinkerer-hackathon-2026`}>In-Tune</a></h3>
              <p>
                An Android habit coach that notices a long app session and sends one considerate
                nudge toward your own goals. On-device tracking, a decision pipeline behind it,
                no location data.
              </p>
              <p className="tags mono">Kotlin · Compose · Node · OpenRouter</p>
            </article>
            <article>
              <h3><a href={`${PERSON.github}/fde-learning-path`}>FDE learning path</a></h3>
              <p>
                Python basics to a tested, containerised RAG API that cites its sources and
                refuses when it has no evidence. One commit per lesson, so the git log reads
                like a curriculum.
              </p>
              <p className="tags mono">Python · FastAPI · RAG · Docker · CI</p>
            </article>
          </div>
          <p className="tags mono"><Link href="/work">All projects and experience →</Link></p>
        </section>

        <section className="dark" aria-labelledby="record-h">
          <div className="shead">
            <h2 id="record-h">Numbers I can stand behind.</h2>
            <span className="mono">04 / Record</span>
          </div>
          <dl className="nums">
            <div><dt>1.5M</dt><dd>Daily users on an app I created.</dd></div>
            <div><dt>80%</dt><dd>Lower image and file hosting costs, after moving them to a GDPR-compliant system on Google Cloud Storage.</dd></div>
            <div><dt>25%</dt><dd>Fewer tokens per agent run, with better output from cheaper models.</dd></div>
          </dl>
        </section>

        <section aria-labelledby="book-h">
          <div className="shead">
            <h2 id="book-h">I also wrote a book.</h2>
            <span className="mono">{BOOK.series}</span>
          </div>
          <div className="repo">
            <img className="cover" src={BOOK.cover} width="1000" height="1304" alt={`Cover of ${BOOK.title}`} loading="lazy" />
            <div>
              <h3>{BOOK.title}</h3>
              <p>{BOOK.subtitle}. Water in three days, shelter in hours, food in weeks, people in months: ordered by how fast each one kills you.</p>
              <p className="tags mono">Paperback · Rs. 5,000 in Pakistan, $14.99 elsewhere · Order by WhatsApp or phone</p>
              <Link className="btn" href="/book">About the book</Link>
            </div>
          </div>
        </section>

        <section id="hire" aria-labelledby="hire-h">
          <div className="shead">
            <h2 id="hire-h">Three ways to put me to work.</h2>
            <span className="mono">05 / Engagements</span>
          </div>
          <div className="hire">
            <article className="card">
              <p className="mono">Project</p>
              <h3>Build it with me</h3>
              <p>AI agents, MCP servers, LLM integrations, and the web and cloud applications around them.</p>
              <p><Link href="/services/ai-agent-development">Agent and MCP development</Link></p>
              <a href={`mailto:${PERSON.email}?subject=Project`}>Start a project →</a>
            </article>
            <article className="card">
              <p className="mono">Full time</p>
              <h3>Hire me outright</h3>
              <p>Open to senior agentic AI and full-stack roles, remote or hybrid. A decade of shipping, most of it in TypeScript.</p>
              <a href={`mailto:${PERSON.email}?subject=Role`}>Talk about a role →</a>
            </article>
            <article className="card">
              <p className="mono">Training</p>
              <h3>Teach my team</h3>
              <p>Corporate training on building with agents, MCP and LLMs: what works, where it fails, and how to ship it. Plus Four Colours at Work, a three-hour team workshop.</p>
              <p><Link href="/services/corporate-ai-training">What the training covers</Link></p>
              <a href={`mailto:${PERSON.email}?subject=Training`}>Book training →</a>
            </article>
          </div>
        </section>
      </main>

      <footer className="dark foot" aria-labelledby="contact-h">
        <div className="shead">
          <h2 id="contact-h">Tell me what it needs to connect to.</h2>
          <span className="mono">06 / Contact</span>
        </div>
        <a className="mailto" href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
        <div className="footrow mono">
          <span>{PERSON.name} · Karachi, Pakistan</span>
          <VisitorCount />
          <span>
            <a href={PERSON.github}>GitHub</a> · <a href={PERSON.linkedin}>LinkedIn</a>
          </span>
        </div>
      </footer>
    </>
  )
}

export async function getStaticProps() {
  return { props: { site: SITE_URL } }
}
