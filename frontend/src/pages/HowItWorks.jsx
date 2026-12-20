import { Link } from "react-router-dom";
import Icon from "../components/Icons.jsx";

export default function HowItWorks({ features = false }) {
  const sections = [
    ["globe", "Pick your languages", "Choose one or more languages and topics in Profile. Your picks appear first. Use the Explore filters when you want only one language or category.", "/welcome", "Choose languages"],
    ["spark", "Find a mood", "Choose Upbeat, Easygoing, Curious or Wind down. Pick a mood or allow a one-frame scan to start a matching reel. Playback starts muted. Use Auto-next to control the queue.", "/mood", "Choose a mood"],
    ["compass", "Explore the catalogue", "Search titles, topics and creators. Open a video and use the arrows to move through your results. If a player is blocked, open the original source.", "/explore", "Explore videos"],
    ["heart", "Like a video", "Tap the heart to add a video to Liked and give similar topics a boost. Tap again to undo. These likes are local to MoodReels.", "/favourites?list=likes", "See likes"],
    ["bookmark", "Keep your favourites", "Use the bookmark to save a video separately from your likes. Favourites and history stay in this browser, even after a reload.", "/favourites", "See saved videos"],
    ["history", "Revisit your history", "History starts when a video plays. Recent videos move down the feed so you can find something new. Clear any list in Profile.", "/favourites?list=history", "Open history"],
  ];
  return <div className="container hub">
    <div className="hub-head"><h1>{features ? "What you can do" : "How MoodReels works"}</h1></div>
    <div className="feature-grid">
      {sections.map(([icon, title, text, to, label]) =>
        <article key={title} className="glass card" id={icon === "bookmark" ? "favourites" : icon}>
          <div className="card__icon"><Icon name={icon} size={23}/></div>
          <h2 className="card__title">{title}</h2><p className="card__body">{text}</p>
          <Link to={to} className="link-arrow" style={{marginTop: 16}}>{label} <Icon name="arrow" size={16}/></Link>
        </article>)}
    </div>
  </div>;
}
