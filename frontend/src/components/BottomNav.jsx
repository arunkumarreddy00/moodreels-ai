import { Link, useLocation } from "react-router-dom";
import Icon from "./Icons.jsx";
import { BOTTOM_NAV } from "../config.js";

// Mirrors the five tabs of the mobile app.
// Tabs that are not built yet carry a "soon" marker and open the roadmap section.
export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottomnav" aria-label="App sections">
      {BOTTOM_NAV.map((item) => {
        const [path, hash = ""] = item.to.split("#");
        const active =
          (location.pathname.replace(/\/$/, "") || "/") === path && (hash ? location.hash === `#${hash}` : location.hash === "");
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`bottomnav__item ${active ? "is-active" : ""}`}
            aria-current={active ? "page" : undefined}
            title={item.soon ? `${item.label} — ${item.soon}` : item.label}
          >
            <Icon name={item.icon} size={21} />
            {item.label}
            {item.soon && <span className="bottomnav__soon" aria-hidden="true" />}
            {item.soon && <span className="sr-only">({item.soon})</span>}
          </Link>
        );
      })}
    </nav>
  );
}
