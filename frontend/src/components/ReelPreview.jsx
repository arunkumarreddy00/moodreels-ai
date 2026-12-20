// Static illustration of the future feed. Not live content.
import Icon from "./Icons.jsx";

export default function ReelPreview() {
  return (
    <div className="reelpreview" aria-label="Illustration of the MOODREELS AI vertical video feed">
      <div className="reelpreview__screen">
        <div className="reelpreview__top">
          <span className="reelpreview__tag">For you</span>
          <span style={{ opacity: 0.7 }}>MOODREELS</span>
        </div>

        <div className="reelpreview__side" aria-hidden="true">
          <span className="reelpreview__act">
            <Icon name="heart" size={18} />
          </span>
          <span className="reelpreview__act">
            <Icon name="arrow" size={18} />
          </span>
          <span className="reelpreview__act">
            <Icon name="spark" size={18} />
          </span>
        </div>

        <div className="reelpreview__bottom">
          <div className="reelpreview__title">Feed card layout preview</div>
          <div className="reelpreview__sub">
            <span className="reelpreview__meta">
              <Icon name="globe" size={12} /> Telugu
            </span>
            <span className="reelpreview__meta">
              <Icon name="smile" size={12} /> Comedy
            </span>
            <span>Short</span>
          </div>
          <div className="reelpreview__bar">
            <span />
          </div>
        </div>
      </div>
      <span className="reelpreview__label">Design mockup — no live videos yet</span>
    </div>
  );
}
