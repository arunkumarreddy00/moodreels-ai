import { Component } from "react";
import Icon from "./Icons.jsx";

/**
 * Catches a render error in one page instead of a blank screen.
 * Shows a plain message and a way out. No error details are sent anywhere.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    // Keep the detail in the console for developers. Nothing is uploaded.
    console.error("Page render failed:", error, info?.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="container notfound" role="alert">
        <div>
          <div className="notfound__code grad-text">Oops</div>
          <h1 className="h2" style={{ marginTop: 12 }}>
            This page stopped working.
          </h1>
          <p className="lead" style={{ marginTop: 12, marginInline: "auto" }}>
            Something failed while drawing the page. Your saved languages and categories are
            safe. Reload to try again.
          </p>
          <div className="row" style={{ justifyContent: "center", marginTop: 24 }}>
            <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>
              Reload the page <Icon name="arrow" size={18} />
            </button>
            <a className="btn btn--ghost" href={import.meta.env.BASE_URL}>
              Go to home
            </a>
          </div>
        </div>
      </div>
    );
  }
}
