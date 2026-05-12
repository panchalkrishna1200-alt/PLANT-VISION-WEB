const SectionTitle = ({ badge, title, accentWord, subtitle, center = false }) => {
  const renderTitle = () => {
    if (!accentWord) return title;
    const parts = title.split(accentWord);
    if (parts.length < 2) return title;
    return (
      <>
        {parts[0]}
        <span className="section-title-accent">{accentWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      {badge && <div className="badge mb-3">{badge}</div>}
      <h2 className="section-title text-3xl md:text-4xl font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed max-w-xl" style={{ color: 'var(--text-secondary)' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
