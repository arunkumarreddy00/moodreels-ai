import { Routes, Route } from "react-router-dom";
import { PreferencesProvider } from "./context/PreferencesContext.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { MoodProvider } from "./context/MoodContext.jsx";
import StudioProvider from "./context/StudioContext.jsx";
import { onThisComputer } from "./lib/studio.js";
import Owner from "./pages/Owner.jsx";
import Mood from "./pages/Mood.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import Features from "./pages/Features.jsx";
import Explore from "./pages/Explore.jsx";
import Download from "./pages/Download.jsx";
import About from "./pages/About.jsx";
import Privacy from "./pages/Privacy.jsx";
import Contact from "./pages/Contact.jsx";
import Welcome from "./pages/Welcome.jsx";
import Profile from "./pages/Profile.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <PreferencesProvider>
      <MoodProvider>
        <StudioProvider>
        <ErrorBoundary>
          <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/features" element={<Features />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/favourites" element={<Explore library />} />
          <Route path="/admin" element={onThisComputer ? <Owner /> : <NotFound />} />
          <Route path="/mood" element={<Mood />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/download" element={<Download />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
          </Routes>
        </ErrorBoundary>
        </StudioProvider>
      </MoodProvider>
    </PreferencesProvider>
  );
}
