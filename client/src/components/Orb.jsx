export default function Orb() {
  return <div className="orb-canvas hero-code-stage" aria-label="Animated developer workspace visualization" role="img">
    <div className="code-stage-grid" />
    <div className="code-window">
      <div className="code-window-bar"><span /><span /><span /><b>portfolio.jsx</b></div>
      <div className="code-lines">
        <div><i>01</i><span><em>const</em> developer = {'{'}</span></div>
        <div><i>02</i><span>&nbsp;&nbsp;name: <strong>'Abhinav'</strong>,</span></div>
        <div><i>03</i><span>&nbsp;&nbsp;focus: <strong>'digital experiences'</strong>,</span></div>
        <div><i>04</i><span>&nbsp;&nbsp;motion: <b>true</b></span></div>
        <div><i>05</i><span>{'};'}</span></div>
      </div>
      <div className="code-progress"><span /></div>
    </div>
    <div className="stage-orbit stage-orbit-a"><span /></div>
    <div className="stage-orbit stage-orbit-b"><span /></div>
    <div className="stage-monogram"><span>A</span><b>C</b></div>
    <div className="stage-stat stage-stat-left"><span>BUILD</span><strong>01</strong></div>
    <div className="stage-stat stage-stat-right"><span>STATUS</span><strong>LIVE</strong></div>
  </div>;
}
