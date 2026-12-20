// First-load brand screen. Shown once per browser session (see Layout).
export default function Splash() {
  return (
    <div className="splash" role="status" aria-live="polite">
      <div className="splash__inner">
        <div className="splash__ring" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
            <defs>
              <linearGradient id="splashGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#a855f7" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
            <path
              d="M5 18V6l7 6 7-6v12"
              stroke="url(#splashGrad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="splash__title">MOODREELS AI</div>
        <div className="splash__tag">Your Face. Your Language. Your Entertainment.</div>
        <div className="splash__bar">
          <span />
        </div>
      </div>
    </div>
  );
}
