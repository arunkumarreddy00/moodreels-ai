import Reveal from "./Reveal.jsx";

export default function SectionHead({ eyebrow, title, lead, align = "left", action }) {
  return (
    <Reveal className={`section-head ${align === "center" ? "center" : ""}`}>
      <div style={align === "center" ? { marginInline: "auto" } : undefined}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className="h2">{title}</h2>
        {lead && <p className="lead" style={{ marginTop: 14 }}>{lead}</p>}
      </div>
      {action}
    </Reveal>
  );
}
