import { Link } from "react-router-dom";
import Icon from "../components/Icons.jsx";

export default function NotFound() {
  return (
    <div className="container notfound">
      <div>
        <div className="notfound__code grad-text">404</div>
        <h1 className="h2" style={{ marginTop: 12 }}>
          This page is not in the feed.
        </h1>
        <p className="lead" style={{ marginTop: 12, marginInline: "auto" }}>
          The link may be old, or the page has not been built yet. These pages exist today.
        </p>
        <div className="row" style={{ justifyContent: "center", marginTop: 24 }}>
          <Link to="/" className="btn btn--primary">
            Home <Icon name="arrow" size={18} />
          </Link>
          <Link to="/explore" className="btn btn--ghost">
            Explore Videos
          </Link>
          <Link to="/contact" className="btn btn--ghost">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
