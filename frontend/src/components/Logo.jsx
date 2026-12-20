import { Link } from "react-router-dom";

export default function Logo({ to = "/", compact = false }) {
  return (
    <Link to={to} className="brand" aria-label="MOODREELS AI home">
      <span className="brand__mark" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <defs>
            <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#a855f7" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path
            d="M5 18V6l7 6 7-6v12"
            stroke="url(#brandGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {compact ? (
        <span>Moodreels</span>
      ) : (
        <span>
          MOODREELS<span className="brand__ai">AI</span>
        </span>
      )}
    </Link>
  );
}
