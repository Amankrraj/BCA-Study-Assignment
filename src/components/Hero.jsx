import Logo from './Logo.jsx';

// Header picture section for the Chat home screen.
export default function Hero({ live, online, isOnline, aiSource, model, canClear, onClear, onOpenSettings, onToggleMode }) {
  let status = 'Offline tutor · built-in BCA notes · add a key for live mode';
  if (!isOnline) status = 'Offline · no internet connection';
  else if (!online) status = 'Offline mode · switch Online to use the live model';
  else if (live) status = `Live model: ${model || 'default'} · falls back to offline tutor`;

  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-art" aria-hidden="true">
        <svg viewBox="0 0 210 160" fill="none">
          <circle className="art-orbit" cx="128" cy="76" r="58" stroke="rgba(140, 180, 255, 0.4)" strokeWidth="1.4" strokeDasharray="4 9" />
          <g className="art-float a1">
            <rect x="24" y="16" width="48" height="48" rx="14" fill="rgba(255, 255, 255, 0.1)" stroke="rgba(255, 255, 255, 0.28)" />
            <text x="48" y="48" textAnchor="middle" fontSize="25" fontWeight="800" fill="#9dbcff">∑</text>
          </g>
          <g className="art-float a2">
            <rect x="126" y="6" width="52" height="52" rx="15" fill="rgba(70, 130, 255, 0.22)" stroke="rgba(160, 195, 255, 0.45)" />
            <text x="152" y="40" textAnchor="middle" fontSize="26" fontWeight="800" fill="#dbe7ff">π</text>
          </g>
          <g className="art-float a3">
            <rect x="38" y="96" width="64" height="42" rx="13" fill="rgba(255, 255, 255, 0.1)" stroke="rgba(255, 255, 255, 0.28)" />
            <text x="70" y="123" textAnchor="middle" fontSize="17" fontWeight="800" fill="#9dbcff">&lt;/&gt;</text>
          </g>
          <g className="art-float a4">
            <rect x="132" y="100" width="48" height="48" rx="14" fill="rgba(255, 255, 255, 0.1)" stroke="rgba(255, 255, 255, 0.28)" />
            <text x="156" y="132" textAnchor="middle" fontSize="22" fontWeight="800" fill="#dbe7ff">A+</text>
          </g>
          <circle className="art-twinkle t1" cx="92" cy="22" r="2.4" fill="#cfe0ff" />
          <circle className="art-twinkle t2" cx="190" cy="74" r="2.8" fill="#cfe0ff" />
          <circle className="art-twinkle t3" cx="12" cy="84" r="2" fill="#9dbcff" />
          <circle className="art-twinkle t2" cx="114" cy="144" r="2" fill="#9dbcff" />
        </svg>
      </div>

      <div className="hero-main">
        <div className="hero-logo">
          <Logo size={44} />
        </div>
        <div className="hero-copy">
          <div className="hero-eyebrow">BCA Study Assignment</div>
          <h1 className="hero-title">Study Assistant</h1>
          <p className="hero-sub">{status}</p>
        </div>
      </div>

      <div className="hero-actions">
        <button
          type="button"
          role="switch"
          aria-checked={online}
          aria-label="Online mode"
          className={'mode-toggle' + (online ? ' on' : '')}
          onClick={onToggleMode}
          disabled={!isOnline}
          title={isOnline ? (online ? 'Switch to offline mode' : 'Switch to online mode') : 'No internet connection'}
        >
          <span className="mode-track"><span className="mode-knob" /></span>
          {online ? 'Online' : 'Offline'}
        </button>
        <button type="button" className="hero-btn" onClick={onOpenSettings}>
          <span className={'hero-btn-dot' + (live ? ' on' : '')} />
          {live ? (aiSource === 'own' ? 'Live model · API key' : 'Free AI · live') : 'Add API key'}
        </button>
        {canClear && (
          <button type="button" className="hero-btn" onClick={onClear}>Clear chat</button>
        )}
      </div>
    </section>
  );
}
