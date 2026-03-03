export default function AssistantPanel({ skills }) {
  return (
    <aside className="vsc-assistant" aria-label="assistant panel">
      <div className="panel-header">AI ASSISTANT</div>

      <div className="assistant-card">
        <h3>Role</h3>
        <p>Senior Full Stack + AI Developer</p>
      </div>

      <div className="assistant-card">
        <h3>Snapshot</h3>
        <ul>
          <li>10+ years in product engineering</li>
          <li>1.5M daily-user scale experience</li>
          <li>80% infra cost reduction delivered</li>
        </ul>
      </div>

      <div className="assistant-card">
        <h3>Services</h3>
        <ul>
          <li>AI Web Apps</li>
          <li>LLM Integrations</li>
          <li>Automation Workflows</li>
          <li>MCP Server Integrations</li>
          <li>UI/UX + Performance</li>
          <li>GitHub Pages / Vercel Deploys</li>
        </ul>
      </div>

      <div className="assistant-card">
        <h3>Top Skills</h3>
        <div className="skill-pills">
          {skills.slice(0, 8).map((s) => (
            <span key={s.name}>{s.name}</span>
          ))}
        </div>
      </div>
    </aside>
  )
}
