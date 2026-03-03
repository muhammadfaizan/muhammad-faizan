import { useState } from 'react'
import TitleBar from './TitleBar'
import ActivityBar from './ActivityBar'
import ExplorerPanel from './ExplorerPanel'
import EditorTabs from './EditorTabs'
import EditorContent from './EditorContent'
import AssistantPanel from './AssistantPanel'
import BottomPanel from './BottomPanel'

export default function VSCodeShell({ skills }) {
  const [activeTab, setActiveTab] = useState('about.md')

  return (
    <div className="vsc-shell">
      <TitleBar />

      <div className="vsc-workspace">
        <ActivityBar />
        <ExplorerPanel />

        <main className="vsc-editor-region">
          <EditorTabs activeTab={activeTab} onChange={setActiveTab} />
          <div className="vsc-editor-scroll">
            <EditorContent activeTab={activeTab} skills={skills} />
          </div>
        </main>

        <AssistantPanel skills={skills} />
      </div>

      <BottomPanel />
    </div>
  )
}
