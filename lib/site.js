// One source of truth for absolute URLs used in canonical tags, Open Graph and the sitemap.
// Defaults to the live production site. To move to a custom domain, set
// NEXT_PUBLIC_SITE_URL in the Vercel dashboard — it overrides this.
const DEFAULT_SITE = 'https://intro-muhammad-faizan.vercel.app'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE).replace(/\/$/, '')

export const PERSON = {
  name: 'Muhammad Faizan',
  role: 'Agentic AI Developer',
  email: 'muhammad.faizan01@live.com',
  github: 'https://github.com/muhammadfaizan',
  linkedin: 'https://www.linkedin.com/in/mfaizan1/',
  locality: 'Karachi',
  country: 'PK',
}

export const QA = [
  {
    id: 'shipped',
    q: 'What have you actually shipped?',
    trace: 'read_repos("muhammadfaizan") → <em>3 results</em>',
    text:
      'Supply-Chain Sandbox screens a dependency update before you trust it, and blocks the install if the package reaches for the network or your credentials. In-Tune is an Android habit coach with a decision pipeline that decides when staying quiet is the better answer. FDE learning path ends in a RAG API that cites its sources and refuses when the evidence is thin. All three are public on GitHub.',
    html: `<p><strong>Supply-Chain Sandbox</strong> screens a dependency update before you trust it, and blocks the install if the package reaches for the network or your credentials.</p>
<p><strong>In-Tune</strong> is an Android habit coach with a decision pipeline that decides when staying quiet is the better answer.</p>
<p><strong>FDE learning path</strong> ends in a RAG API that cites its sources and refuses when the evidence is thin. <a href="https://github.com/muhammadfaizan">All three are public.</a></p>`,
  },
  {
    id: 'training',
    q: 'Can you train my team?',
    trace: 'load("engagements") → <em>training</em>',
    text:
      'Yes. I run corporate training on building with AI agents, MCP and LLMs: what they are good at, where they fail, and how to put one into production without it embarrassing you. I also run Four Colours at Work, a three-hour team workshop. Each person gets a private report and leadership gets one for the organisation.',
    html: `<p>Yes. Corporate training on building with AI agents, MCP and LLMs: what they are good at, where they fail, and how to put one in production without it embarrassing you.</p>
<p>I also run <strong>Four Colours at Work</strong>, a three-hour team workshop. Each person gets a private report, leadership gets one for the organisation.</p>`,
  },
  {
    id: 'scale',
    q: 'Prove the scale.',
    trace: 'verify("metrics") → <em>4 confirmed</em>',
    text:
      '1.5 million daily users on an app I created. 80% lower file and image hosting costs after a GDPR-compliant rebuild on Google Cloud Storage. 25% fewer tokens per agent run through agent configuration and skills. Two startups I helped build are still trading.',
    html: `<ul>
<li><strong>1.5M daily users</strong> on an app I created.</li>
<li><strong>80% lower</strong> file and image hosting costs after a GDPR-compliant rebuild on Google Cloud Storage.</li>
<li><strong>25% fewer tokens</strong> per agent run, through agent configuration and skills.</li>
<li><strong>Two startups</strong> I helped build are still trading.</li></ul>`,
  },
  {
    id: 'history',
    q: 'Where have you worked?',
    trace: 'read("history") → <em>5 roles, 2018–now</em>',
    text:
      'Self-employed now, building voice-enabled agents, MCP servers and Gemini on Vertex AI with the OpenAI Agents library. Before that: Bliq (Cloud Functions, gRPC, AI for customer support), ACTANO (secure file transfer, real-time notifications, a Teams app with single sign-on), TIMIFY (Node and GraphQL with HubSpot, Zapier, Zoom and GoTo Meeting integrations) and Daraz as lead frontend engineer.',
    html: `<ul>
<li><strong>Now, self-employed.</strong> Voice-enabled agents, MCP servers, Gemini on Vertex AI with the OpenAI Agents library.</li>
<li><strong>Bliq.</strong> Cloud Functions, database design, gRPC, AI for customer support.</li>
<li><strong>ACTANO.</strong> Secure file transfer, real-time notifications, a Teams app with single sign-on.</li>
<li><strong>TIMIFY.</strong> Node and GraphQL, plus HubSpot, Zapier, Zoom and GoTo Meeting integrations.</li>
<li><strong>Daraz.</strong> Lead frontend engineer, fixing things under heavy live traffic.</li></ul>`,
  },
  {
    id: 'available',
    q: 'Are you free right now?',
    trace: 'check("availability") → <em>open</em>',
    text:
      'Open to all three: a project, a senior role, or training your team. Based in Karachi, working remotely with European teams for years. Email muhammad.faizan01@live.com.',
    html: `<p>Open to all three: a project, a senior role, or training your team. Based in Karachi, working remote with European teams for years.</p>
<p>Tell me what it has to connect to and what should happen when it works — <a href="mailto:muhammad.faizan01@live.com">muhammad.faizan01@live.com</a></p>`,
  },
]

// Public visit counter. Abacus is a free, keyless counting service; the request is
// proxied through /api/visits so it never leaves the visitor's browser and the key
// stays out of the client bundle. If the service is unreachable, the counter is
// simply not rendered.
export const COUNTER = {
  endpoint: process.env.COUNTER_ENDPOINT || 'https://abacus.jasoncameron.dev/hit',
  namespace: 'intro-muhammad-faizan.vercel.app',
  key: 'visits',
}
