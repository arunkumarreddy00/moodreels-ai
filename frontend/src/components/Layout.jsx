import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import BottomNav from "./BottomNav.jsx";
import Aurora from "./Aurora.jsx";
import Splash from "./Splash.jsx";

export default function Layout() {
  const location = useLocation();
  const mainRef = useRef(null);
  const firstRender = useRef(true);
  const [splashDone, setSplashDone] = useState(
    () => sessionStorage.getItem("mr_splash") === "done"
  );

  // Scroll to top on route change, or to the anchor when the URL has one.
  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        // Wait one frame so the page content is mounted.
        requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname, location.hash]);

  // Move keyboard focus into the new page, so the next Tab starts at its content.
  // The first render is skipped: focus should stay where the browser put it.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const main = mainRef.current;
    if (main) main.focus({ preventScroll: true });
  }, [location.pathname]);

  useEffect(() => {
    if (!splashDone) {
      const timer = setTimeout(() => {
        sessionStorage.setItem("mr_splash", "done");
        setSplashDone(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [splashDone]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Aurora />
      {!splashDone && <Splash />}
      <Navbar />
      <main id="main" ref={mainRef} tabIndex={-1} key={location.pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}
