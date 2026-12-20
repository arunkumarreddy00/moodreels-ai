// Inline SVG icon set. Stroke icons inherit currentColor.
// Used everywhere instead of emoji so every platform draws the same shape.
const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const paths = {
  bookmark: <path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z" />,
  search: <><circle cx="10" cy="10" r="6.8" /><path d="m15 15 6 6" /></>,
  close: <path d="M6 6l12 12M6 18 18 6" />,
  next: <path d="m9 5 7 7-7 7" />,
  prev: <path d="m15 5-7 7 7 7" />,
  share: <path d="M12 15V3m-5 5 5-5 5 5M5 12v8h14v-8" />,
  history: <><path d="M3 11a9 9 0 1 1 2 7M3 5v6h6" /><path d="M12 7v5l3 2" /></>,
  /* navigation */
  home: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5z" />
    </>
  ),
  spark: <path d="M12 3v4m0 10v4M3 12h4m10 0h4M6.2 6.2l2.8 2.8m6 6 2.8 2.8m0-11.6-2.8 2.8m-6 6-2.8 2.8" />,
  heart: <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20z" />,
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  play: <path d="M8 5.5v13l10.5-6.5z" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  shield: <path d="M12 3l7 3v6c0 4.2-2.9 7.6-7 9-4.1-1.4-7-4.8-7-9V6z" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18" />
    </>
  ),
  arrow: <path d="M5 12h13m-5-5 5 5-5 5" />,
  lock: (
    <>
      <rect x="4.5" y="10" width="15" height="10" rx="2.5" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8.5h2.6L8 6h8l1.4 2.5H20a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13" r="3.2" />
    </>
  ),
  download: <path d="M12 4v10m-4-4 4 4 4-4M5 19h14" />,
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),

  /* categories */
  smile: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 14.2c.8 1.2 2 1.9 3.5 1.9s2.7-.7 3.5-1.9" />
      <path d="M9 9.6h.01M15 9.6h.01" strokeWidth="2.4" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M7.5 4.5v15M16.5 4.5v15M3 12h18" />
    </>
  ),
  flame: <path d="M12 3c3 3.6 5.5 5.7 5.5 9.2A5.5 5.5 0 0 1 12 18a5.5 5.5 0 0 1-5.5-5.8C6.5 8.7 9 6.6 12 3z" />,
  book: (
    <>
      <path d="M4.5 5.5A2 2 0 0 1 6.5 4H19v14.5H6.5a2 2 0 0 0-2 2z" />
      <path d="M4.5 5.5v15" />
    </>
  ),
  bulb: (
    <>
      <path d="M9 17.5a5.5 5.5 0 1 1 6 0v2H9z" />
      <path d="M9.8 21h4.4M12 3v1.5" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V6l9-2v12" />
      <circle cx="6.8" cy="18" r="2.4" />
      <circle cx="15.8" cy="16" r="2.4" />
    </>
  ),
  clapper: (
    <>
      <rect x="3" y="9" width="18" height="11" rx="2" />
      <path d="m4 9 1.6-4.4 6 1.4-1.6 4.4M14 10.4 15.6 6l4.4 1.2 1 2" />
    </>
  ),
  cpu: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" opacity=".35" />
      <path d="M12 1.8v2M12 20.2v2M1.8 12h2M20.2 12h2" />
    </>
  ),
  gamepad: (
    <>
      <path d="M7 8h10a4 4 0 0 1 3.9 4.9l-.8 4A2.6 2.6 0 0 1 15.7 18l-1.4-1.6h-4.6L8.3 18a2.6 2.6 0 0 1-4.4-1.1l-.8-4A4 4 0 0 1 7 8z" />
      <path d="M8.5 12v2M7.5 13h2M15.6 12.4h.01M17.2 14h.01" />
    </>
  ),
  moon: <path d="M20 14.5A8.2 8.2 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />,

  /* mood faces */
  "face-smile": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14.4c.9 1.4 2.2 2.1 4 2.1s3.1-.7 4-2.1" />
      <path d="M9 9.4h.01M15 9.4h.01" strokeWidth="2.4" />
    </>
  ),
  "face-neutral": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.6 15h6.8" />
      <path d="M9 9.4h.01M15 9.4h.01" strokeWidth="2.4" />
    </>
  ),
  "face-surprised": (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="15.6" rx="2.1" ry="2.6" />
      <path d="M9 8.8h.01M15 8.8h.01" strokeWidth="2.4" />
    </>
  ),
  "face-tired": (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.8 13.6h6.4" />
      <path d="M8.6 9.4h2M13.4 9.4h2" />
    </>
  ),

  /* product features */
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </>
  ),
  smartphone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.6" />
      <path d="M10.5 18.6h3" />
    </>
  ),
  brain: (
    <>
      <path d="M9.5 4.5a3 3 0 0 0-3 3 3 3 0 0 0-1.5 5.6A3 3 0 0 0 7 18.4a3 3 0 0 0 5-1.4V7a3 3 0 0 0-2.5-2.5z" />
      <path d="M14.5 4.5a3 3 0 0 1 3 3 3 3 0 0 1 1.5 5.6A3 3 0 0 1 17 18.4a3 3 0 0 1-5-1.4" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <circle cx="8.5" cy="10" r="1.8" />
      <path d="m4 18 5-4.5 4 3.5 3-2.5 4 3.5" />
    </>
  ),
  zap: <path d="M13.5 3 6 13.5h4.5L10 21l7.5-10.5H13z" />,
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.6-1.6-1.9-1.6-3.3 0-1.1.9-1.8 2-1.8H17a4 4 0 0 0 4-4C21 5.6 16.9 3 12 3z" />
      <path d="M7.5 10.5h.01M11 7.5h.01M15.5 8.5h.01" strokeWidth="2.2" />
    </>
  ),
  scale: (
    <>
      <path d="M12 4v16M7 20h10M4 8h16" />
      <path d="M4 8 2 14h4zM20 8l-2 6h4z" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7.5" ry="3" />
      <path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
    </>
  ),
  feather: (
    <>
      <path d="M19 5c-3-3-8-1.5-10 2.5S7 17 7 17s6.5.5 9.5-3S22 8 19 5z" />
      <path d="m5 20 7-7M9 16h4M12 13v4" />
    </>
  ),
  wifi: (
    <>
      <path d="M3.5 9.5a13 13 0 0 1 17 0M6.5 13a9 9 0 0 1 11 0M9.5 16.3a4.5 4.5 0 0 1 5 0" />
      <path d="M12 20h.01" strokeWidth="2.4" />
    </>
  ),
  battery: (
    <>
      <rect x="2.5" y="8" width="16" height="9" rx="2.4" />
      <path d="M21 11.5v2.5" strokeWidth="2.4" />
      <path d="M5.5 10.8h6.5v4.4H5.5z" fill="currentColor" stroke="none" />
    </>
  ),
  alert: (
    <>
      <path d="M12 4 2.8 20h18.4z" />
      <path d="M12 9.5v4.5M12 17h.01" strokeWidth="2.2" />
    </>
  ),
  scan: (
    <>
      <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
      <path d="M4 12h16" />
    </>
  ),
};

export default function Icon({ name, size = 20, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...base} {...rest}>
      {paths[name] || paths.spark}
    </svg>
  );
}
