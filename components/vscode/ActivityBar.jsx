const icons = ['🗂', '🔎', '⑂', '▶', '🧩']

export default function ActivityBar() {
  return (
    <aside className="vsc-activity" aria-label="activity bar">
      {icons.map((icon, idx) => (
        <button key={icon} className={idx === 0 ? 'active' : ''} title="activity item" type="button">
          {icon}
        </button>
      ))}
      <div className="spacer" />
      <button title="profile" type="button">⚙</button>
    </aside>
  )
}
