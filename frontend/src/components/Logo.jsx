import { Link } from "react-router-dom";

export default function Logo({ to = "/" }) {
  return (
    <Link to={to} className="brand" aria-label="MoodReels AI home">
      <svg aria-hidden="true" width="35" height="35" viewBox="0 0 36 36" fill="none">
        <path fill="#b6a3ff" d="M3 9a6 6 0 0 1 9-5l20 11c3 1.6 3 5.4 0 7L12 33a6 6 0 0 1-9-5Z"/>
        <path d="M10 24V13l6 7 5-7v11" stroke="#100e1c" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>
      </svg>
      <span>MoodReels<span className="brand__ai">AI</span></span>
    </Link>
  );
}
