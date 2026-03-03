export default function TitleBar() {
  return (
    <header className="vsc-titlebar">
      <div className="vsc-window-controls" aria-hidden="true">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
      </div>
      <div className="vsc-title">Faizan AI Developer — Visual Studio Code</div>
      <div className="vsc-command">⌘K</div>
    </header>
  )
}
