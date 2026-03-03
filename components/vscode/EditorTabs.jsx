const tabs = ['about.md', 'services.md', 'projects.ts', 'skills.json']

export default function EditorTabs({ activeTab, onChange }) {
  return (
    <div className="vsc-tabs" role="tablist" aria-label="editor tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          role="tab"
          aria-selected={tab === activeTab}
          className={tab === activeTab ? 'tab active' : 'tab'}
          onClick={() => onChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
