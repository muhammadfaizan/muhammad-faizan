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

export const ORDER = {
  phone: '+49 178 2089927',
  tel: '+491782089927',
  whatsapp: 'https://wa.me/491782089927',
}

export const BOOK = {
  title: 'Building Your Survival Fortress in a Year',
  subtitle: 'A month-by-month workbook for water, food, shelter and community',
  series: 'The Survival Fortress Series',
  isbn: '9798155977698',
  pages: 156,
  cover: '/book-cover.jpg',
  og: '/book-og.jpg',
  price: '14.99',
  priceLabel: '$14.99 per copy',
  pricePK: '5000',
  priceLabelPK: 'Rs. 5,000 per copy in Pakistan',
  description:
    'A month-by-month workbook for a family with limited money and difficult land: water, shelter, food and community, ordered by how fast each one kills you. Book 1 of The Survival Fortress Series by Muhammad Faizan.',
  intro: [
    'The grid is not coming back on. The shops are not restocking. You have one year.',
    'Most survival books sell you a fantasy: a bunker, a rifle, a year of freeze-dried buckets. This one does not. It assumes you have a family, limited money, difficult land, and twelve months, and it tells you what to build first, what to build next, and what will kill you if you get the order wrong.',
    'Water in three days. Shelter in hours. Food in weeks. People in months. Everything in this book is ordered by how fast it kills you, not by how much you enjoy the work.',
  ],
  workbook:
    'Every system has a cost sheet with the prices left blank, because the author does not know what a tank costs where you live and will not pretend to. Every chapter names what you can source locally instead of buying factory-made. There are worksheets, trackers, a twelve-month calendar and blank pages for your own notes.',
  facts: 'Thirty-three photographs · Six working diagrams · One year',
  inside: [
    'A month-by-month plan from bare land to a working holding, with seven gates to pass',
    'How to buy land: what to check, what to walk away from, and the questions that cost you everything if you skip them',
    'Water: two sources, four treatment steps, and the arithmetic for a family of five',
    'Shelter, power, sanitation and perimeter, built crude and proven through a season',
    'Food in the right order: calorie crops first, then low-water crops, then fruit you can dry and eat all year',
    'Preparing hard ground: compaction, salt, thin soil and slope, and what to do with each',
    'Feeding five, honestly: 3.5 to 4.5 million calories a year, and where they come from',
    'Building a community of twelve households, the skills two adults can never cover alone, and how to run a school',
    'A medical kit list, field basics, and the discipline of wild-plant identification',
    'Failure drills for when it goes wrong',
  ],
}
