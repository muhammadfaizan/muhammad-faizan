function AboutView() {
  return (
    <article className="editor-doc">
      <h1>Faizan — AI Developer</h1>
      <p>
        I’m a Senior Full Stack Developer with 10+ years in software delivery, currently focused on AI agents,
        MCP servers, and production-ready web platforms.
      </p>

      <p>
        I adapt fast, learn fast, and ship fast. My approach blends architecture thinking, practical implementation,
        and polished UX so teams can move from idea to launch without friction.
      </p>

      <h2>Career Highlights</h2>
      <ul>
        <li>Built products used at scale, including an app with ~1.5M daily users.</li>
        <li>Reduced hosting and file costs by 80% with a GDPR-compliant cloud file architecture.</li>
        <li>Implemented voice-enabled AI assistants and MCP-compliant integration servers.</li>
        <li>Supported startups from concept to scale; helped multiple teams stay operational and growing.</li>
      </ul>

      <h2>What I Do</h2>
      <ul>
        <li>Design and build AI-powered web apps using modern JS/TS stacks.</li>
        <li>Implement agent systems, MCP servers, and LLM integrations.</li>
        <li>Lead full-stack delivery from architecture to deployment and monitoring.</li>
        <li>Ship responsive products with strong performance, accessibility, and UX.</li>
      </ul>

      <h2>Stack</h2>
      <p>
        Next.js, React, TypeScript, Node.js, GraphQL, gRPC, cloud functions, MCP, API integrations,
        and deployment pipelines across GitHub Pages / Vercel / Netlify / cloud environments.
      </p>
    </article>
  )
}

function ServicesView() {
  return (
    <article className="editor-doc">
      <h1>services.md</h1>
      <h2>Services I Offer</h2>
      <ul>
        <li><strong>AI Agents & MCP Servers:</strong> build interoperable AI systems and tool integrations aligned with MCP standards.</li>
        <li><strong>Web App Development:</strong> production-grade apps with React/Next.js and robust backend integrations.</li>
        <li><strong>Application Architecture:</strong> scalable service design, data modeling, and maintainable code structures.</li>
        <li><strong>Automation & Integrations:</strong> workflow automation, API orchestration, and platform integrations.</li>
        <li><strong>Fluid UI/UX:</strong> smooth animations, clear interaction patterns, and conversion-focused interfaces.</li>
        <li><strong>Deployment & Ops:</strong> GitHub Pages/static hosting, Vercel/Netlify releases, CI/CD, and reliability checks.</li>
      </ul>

      <h2>Delivery Focus</h2>
      <p>
        Clear communication, ownership mindset, and practical execution from first commit to production launch.
      </p>
    </article>
  )
}

function ProjectsView() {
  const projects = [
    {
      title: 'Voice-Enabled AI Assistant',
      impact: 'Automated routine customer asks and improved support throughput.',
      stack: 'Next.js, LLM APIs, speech interfaces, MCP integration',
    },
    {
      title: 'GDPR File Management Platform',
      impact: 'Reduced hosting and file costs by around 80% with compliant cloud storage.',
      stack: 'Node.js, cloud storage, security scans, workflow automation',
    },
    {
      title: 'High-Scale Product Engineering',
      impact: 'Contributed to products serving around 1.5M daily users.',
      stack: 'Frontend architecture, performance engineering, cross-team delivery',
    },
  ]

  return (
    <article className="editor-doc">
      <h1>projects.ts</h1>
      <p>Selected project highlights written in plain language.</p>

      {projects.map((project) => (
        <section key={project.title} className="project-item">
          <h2>{project.title}</h2>
          <p><span className="token-yellow">Impact:</span> {project.impact}</p>
          <p><span className="token-blue">Stack:</span> {project.stack}</p>
        </section>
      ))}
    </article>
  )
}

function SkillsView({ skills }) {
  const grouped = skills.reduce((acc, item) => {
    const key = item.category || 'general'
    if (!acc[key]) acc[key] = []
    acc[key].push(item)
    return acc
  }, {})

  return (
    <article className="editor-doc">
      <h1>skills.json</h1>
      <p>Core skills and capabilities, organized for quick reading.</p>

      {Object.entries(grouped).map(([category, items]) => (
        <section key={category} className="project-item">
          <h2>{category.toUpperCase()}</h2>
          <ul>
            {items.map((skill) => (
              <li key={skill.name}>
                <span className="token-blue">{skill.name}</span>
                {skill.level ? <span className="token-red"> — {skill.level}</span> : null}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  )
}

export default function EditorContent({ activeTab, skills }) {
  if (activeTab === 'services.md') return <ServicesView />
  if (activeTab === 'projects.ts') return <ProjectsView />
  if (activeTab === 'skills.json') return <SkillsView skills={skills} />
  return <AboutView />
}
