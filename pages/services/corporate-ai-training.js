import Page from '../../components/Page'
import { SITE_URL, PERSON } from '../../lib/site'

const DESCRIPTION =
  'Corporate AI training on agents, MCP and LLMs: what works, where it fails and how to ship it. Plus Four Colours at Work, a three-hour team workshop. Based in Karachi.'

export default function Training({ site }) {
  return (
    <Page
      site={site}
      path="/services/corporate-ai-training"
      title="Corporate AI Training in Karachi & Remote | Muhammad Faizan"
      description={DESCRIPTION}
      crumb="Corporate AI training"
      heading="Corporate AI training for teams."
      lede="Practical training on building with AI agents, MCP and LLMs, from someone who builds them. Based in Karachi, working remotely with teams elsewhere."
      schema={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Corporate AI training',
        serviceType: 'Training',
        description: DESCRIPTION,
        provider: { '@type': 'Person', '@id': `${site}/#person`, name: PERSON.name },
      }}
    >
      <section aria-labelledby="cover-h">
        <div className="shead"><h2 id="cover-h">What your team learns.</h2><span className="mono">Curriculum</span></div>
        <div className="hire">
          <article className="card"><h3>What it is good at</h3><p>Where agents, MCP and LLMs earn their place in real work.</p></article>
          <article className="card"><h3>Where it fails</h3><p>The limits and failure modes to expect before you depend on it.</p></article>
          <article className="card"><h3>How to ship it</h3><p>Putting one into production without it embarrassing you.</p></article>
        </div>
      </section>
      <section className="dark" aria-labelledby="four-h">
        <div className="shead"><h2 id="four-h">Four Colours at Work.</h2><span className="mono">Team workshop</span></div>
        <p className="lede dlede">A three-hour team workshop. Each person gets a private report, and leadership gets one for the organisation.</p>
      </section>
    </Page>
  )
}

export async function getStaticProps() {
  return { props: { site: SITE_URL } }
}
