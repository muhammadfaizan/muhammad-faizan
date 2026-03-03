export default function BottomPanel() {
  return (
    <section className="vsc-bottom" aria-label="terminal panel">
      <div className="bottom-tabs">
        <span className="active">TERMINAL</span>
        <span>PROBLEMS</span>
        <span>OUTPUT</span>
        <span>DEBUG CONSOLE</span>
      </div>
      <div className="terminal-lines">
        <div><span className="prompt">faizan@macbook</span>:~/personal-site-next$ npm run dev</div>
        <div>{'> next dev'}</div>
        <div>ready - started server on 0.0.0.0:3000, url: http://localhost:3000</div>
        <div>event - compiled client and server successfully in 462 ms</div>
      </div>
    </section>
  )
}
