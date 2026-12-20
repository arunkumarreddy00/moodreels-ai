import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import SectionHead from "../components/SectionHead.jsx";
import Icon from "../components/Icons.jsx";
import { FEATURES } from "../data/content.js";

const statusClass = (status) =>
  status === "Built on the website" ? "pill--live" : status.startsWith("Phase") ? "pill--soon" : "";

export default function Features() {
  return (
    <>
      <div className="pagehead">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Features</span>
            <h1 className="h1" style={{ marginTop: 16 }}>
              Built for Indian <span className="grad-text">languages</span> first.
            </h1>
            <p className="lead">
              Every card shows its build status. Green means it is live on this website. Amber
              means it ships in the phase named on the card. Nothing here pretends to work
              already.
            </p>
          </Reveal>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="feature-grid">
            {FEATURES.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 80} className="glass card card--hover feature">
                <div className="card__icon" aria-hidden="true">
                  <Icon name={item.icon} size={22} />
                </div>
                <h3 className="card__title">{item.title}</h3>
                <p className="card__body">{item.body}</p>
                <div className="feature__status">
                  <span className={`pill ${statusClass(item.status)}`}>{item.status}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Platform rules */}
      <section className="section">
        <div className="container split">
          <Reveal>
            <span className="eyebrow">Platform rules</span>
            <h2 className="h2">We play by the API terms, even when it is slower.</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Shortcuts break accounts and hurt creators. These limits are part of the design,
              not a footnote.
            </p>
          </Reveal>
          <Reveal delay={120} className="glass card">
            <ul className="checklist">
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                YouTube videos play in the official embeddable player. No downloading.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Search filters on <code>videoEmbeddable=true</code> so a result is always
                playable.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                Instagram media only from the official API or permitted embeds, for eligible
                public professional accounts.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                No scraping, no private accounts, no re-uploads of creator content.
              </li>
              <li>
                <span className="checklist__icon" aria-hidden="true">
                  ✓
                </span>
                When direct Reels playback is not allowed, we open the original Reel in
                Instagram.
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Performance */}
      <section className="section section--tight">
        <div className="container">
          <SectionHead
            eyebrow="Performance"
            title="Fast on a low-end phone and a weak network"
            lead="Targets for the mobile build in Phase 6 and 7. The website is measured in Phase 8."
          />
          <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {[
              { icon: "database", title: "Cached searches", body: "Repeated language and category pairs are served from cache for a short window, so the API quota lasts." },
              { icon: "feather", title: "Small payloads", body: "The feed asks for only the fields it draws: id, title, channel, thumbnail, duration." },
              { icon: "wifi", title: "Slow network mode", body: "Lower thumbnail quality and a visible loading state instead of an endless spinner." },
              { icon: "battery", title: "No hidden work", body: "The camera stops after one estimate. No background video preloading." },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 70} className="glass glass--soft card card--hover">
                <div className="card__icon" aria-hidden="true">
                  <Icon name={item.icon} size={22} />
                </div>
                <h3 className="card__title">{item.title}</h3>
                <p className="card__body">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal className="cta-band">
            <h2>Ten categories. Eight languages. One feed.</h2>
            <p className="lead" style={{ marginInline: "auto" }}>
              Build your own mix on the home page and see the exact search request it creates.
            </p>
            <div className="row">
              <Link to="/#planner" className="btn btn--primary">
                Open the planner <Icon name="arrow" size={18} />
              </Link>
              <Link to="/download" className="btn btn--ghost">
                Android status
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
