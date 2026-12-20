// Language chip. Hides the native name when it is the same word (English).
export default function LanguageChip({ lang, pressed, onClick, large = false }) {
  return (
    <button
      type="button"
      className={`chip ${large ? "chip--lg" : ""}`.trim()}
      aria-pressed={pressed}
      onClick={onClick}
      lang={lang.code}
    >
      {lang.name}
      {lang.native !== lang.name && <span className="chip__native">{lang.native}</span>}
    </button>
  );
}
