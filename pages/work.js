import Page from '../components/Page'
import { SITE_URL, PERSON, QA } from '../lib/site'

const DESCRIPTION =
  'Public projects and track record of Muhammad Faizan: a dependency security sandbox, an Android AI habit coach, a RAG API, and work history since 2018.'

const PROJECTS = [
  {
    name: 'Supply-Chain Sandbox', repo: 'supply-chain-sandbox', tags: 'Python · Docker · OSV-Scanner · GuardDog · GitHub Actions',
    text: 'Screens a new dependency version before you trust it: known vulnerabilities, malware heuristics, and a locked-down container with no network where the package is installed and watched. Returns pass, warn or block.',
  },
  {
    name: 'In-Tune', repo: 'ai-tinkerer-hackathon-2026', tags: 'Kotlin · Compose · Node · OpenRouter',
    text: 'An Android habit coach that notices a long app session and sends one considerate nudge toward your own goals. On-device tracking, a decision pipeline behind it, no location data.',
  },
  {
    name: 'FDE learning path', repo: 'fde-learning-path', tags: 'Python · FastAPI · RAG · Docker · CI',
    text: 'Python basics to a tested, containerised RAG API that cites its sources and refuses when it has no evidence. One commit per lesson.',
  },
]

export default function Work({ site }) {
  const history = QA.find((item) => item.id === 'history').html
  return (
    <Page
      site={site}
      path="/work"
      title="Projects & Experience: AI Agents, RAG, Security | Muhammad Faizan"
      description={DESCRIPTION}
      crumb="Work"
      heading="Projects and experience."
      lede="Public code you can read, and the record behind it."
    >
      <section aria-labelledby="proj-h">
        <div className="shead"><h2 id="proj-h">Public projects.</h2><span className="mono">Repositories</span></div>
        <div className="hire">
          {PROJECTS.map((p) => (
            <article className="card" key={p.repo}>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <p className="tags mono">{p.tags}</p>
              <a href={`${PERSON.github}/${p.repo}`}>Read the code →</a>
            </article>
          ))}
        </div>
      </section>
      <section className="dark" aria-labelledby="hist-h">
        <div className="shead"><h2 id="hist-h">Where I have worked.</h2><span className="mono">History</span></div>
        <div className="ans history" dangerouslySetInnerHTML={{ __html: history }} />
      </section>
    </Page>
  )
}

export async function getStaticProps() {
  return { props: { site: SITE_URL } }
}
