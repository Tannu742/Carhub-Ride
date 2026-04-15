function SectionHeader({ eyebrow, title, text, action }) {
  return (
    <div className="d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3 mb-4">
      <div>
        <span className="section-eyebrow">{eyebrow}</span>
        <h2 className="h3 mb-2 mt-2">{title}</h2>
        <p className="text-secondary mb-0">{text}</p>
      </div>
      {action}
    </div>
  );
}

export default SectionHeader;
