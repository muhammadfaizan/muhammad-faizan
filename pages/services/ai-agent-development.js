import Page from '../../components/Page'
import { SITE_URL, PERSON } from '../../lib/site'

const DESCRIPTION =
  'AI agent and MCP server development in TypeScript: voice-enabled agents, LLM integrations with OpenAI and Gemini on Vertex AI, and the web and cloud systems around them.'

export default function AgentDevelopment({ site }) {
  return (
    <Page
      site={site}
      path="/services/ai-agent-development"
      title="AI Agent & MCP Server Development | Muhammad Faizan"
      description={DESCRIPTION}
      crumb="AI agent development"
      heading="AI agent and MCP server development."
      lede="I build agents that connect to the systems a business already runs, backed by ten years of shipping software."
      schema={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'AI agent and MCP server development',
        description: DESCRIPTION,
        provider: { '@type': 'Person', '@id': `${site}/#person`, name: PERSON.name },
      }}
    >
      <section aria-labelledby="build-h">
        <div className="shead"><h2 id="build-h">What I build.</h2><span className="mono">Services</span></div>
        <div className="hire">
          <article className="card"><h3>AI agents</h3><p>Agents, including voice-enabled ones, built with the OpenAI Agents library, OpenAI and Azure OpenAI APIs, and Gemini on Vertex AI.</p></article>
          <article className="card"><h3>MCP servers</h3><p>Model Context Protocol servers that give an agent controlled access to your tools and data.</p></article>
          <article className="card"><h3>Integrations</h3><p>HubSpot, Zapier, Zoom, GoTo Meeting, Google and Microsoft sign-in, and Facebook Marketplace, wired in with Node.js, NestJS and Express.</p></article>
        </div>
      </section>
      <section className="dark" aria-labelledby="how-h">
        <div className="shead"><h2 id="how-h">From design to monitoring.</h2><span className="mono">Scope</span></div>
        <div className="hire dsteps">
          <article className="card"><h3>Design</h3><p>What the agent has to connect to, what it may do, and what should happen when it works.</p></article>
          <article className="card"><h3>Build and test</h3><p>TypeScript services, tested before they meet real users.</p></article>
          <article className="card"><h3>Deploy and monitor</h3><p>Put into production and watched there, so failures show up early.</p></article>
        </div>
      </section>
    </Page>
  )
}

export async function getStaticProps() {
  return { props: { site: SITE_URL } }
}
