import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { APP_VERSION, CONTACT_EMAIL } from "../config.js";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Logo />
            <p className="muted" style={{ marginTop: 14, fontSize: "0.9rem", maxWidth: "34ch" }}>
              Your Face. Your Language. Your Entertainment. Recommendations built from your
              language, your categories and an on-device expression estimate.
            </p>
            <p className="pill" style={{ marginTop: 18 }}>
              <span className="dot" style={{ color: "var(--green)" }} />
              Watch in your browser
            </p>
          </div>

          <div>
            <h2 className="footer__title">Product</h2>
            <ul className="footer__list">
              <li>
                <Link to="/features">Features</Link>
              </li>
              <li>
                <Link to="/how-it-works">How It Works</Link>
              </li>
              <li>
                <Link to="/explore">Explore Videos</Link>
              </li>
              <li>
                <Link to="/favourites">Favourites</Link>
              </li>
              <li>
                <Link to="/profile">Profile and settings</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer__title">Company</h2>
            <ul className="footer__list">
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer__title">Privacy first</h2>
            <p className="dim" style={{ fontSize: "0.86rem" }}>
              Camera is optional. Expression analysis runs on your device. No face image or
              video is stored or uploaded.
            </p>
            <p className="dim" style={{ fontSize: "0.86rem", marginTop: 10 }}>
              Telugu roast intros use synthetic voices. Creator clips play separately.{" "}
              <a href={import.meta.env.BASE_URL + "roasts/CREDITS.txt"}>Voice credits</a>
            </p>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} MOODREELS AI · v{APP_VERSION}
          </span>
          <span>Expression labels are visual estimates, not emotional truth.</span>
        </div>
      </div>
    </footer>
  );
}
