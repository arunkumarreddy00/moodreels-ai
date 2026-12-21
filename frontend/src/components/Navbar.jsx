import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import Icon from "./Icons.jsx";
import Logo from "./Logo.jsx";
import { NAV_LINKS } from "../config.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu when the route changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <div className="brand-stack"><Logo /><span className="tagline">Navvukoo mawaa</span></div>

        <nav className="navbar__links" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) => `navbar__link ${isActive ? "is-active" : ""}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <Link to="/explore?search=1" aria-label="Search videos" className="circle"><Icon name="search" /></Link>
          <Link to="/profile" aria-label="My profile" className="circle avatar"><Icon name="user" /></Link>
          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="menu" id="mobile-menu">
          <nav aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) => `menu__link ${isActive ? "is-active" : ""}`}
              >
                {link.label}
                <span aria-hidden="true">→</span>
              </NavLink>
            ))}
            <NavLink to="/how-it-works" className="menu__link">How it works</NavLink>
            <NavLink to="/contact" className="menu__link">Contact</NavLink>
            <NavLink to="/privacy" className="menu__link">
              Privacy Policy
              <span aria-hidden="true">→</span>
            </NavLink>
          </nav>
          <Link to="/welcome" className="btn btn--primary btn--block menu__cta">
            Choose languages
          </Link>
        </div>
      )}
    </header>
  );
}
