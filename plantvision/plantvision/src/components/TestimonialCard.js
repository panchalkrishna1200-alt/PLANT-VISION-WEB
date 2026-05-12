const TestimonialCard = ({ name, role, review, rating, avatarColor, initials }) => {
  return (
    <div className="testimonial-card">
      {/* Stars */}
      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="star" style={{ color: i < rating ? 'var(--accent-yellow)' : 'rgba(168,196,168,0.3)' }}>★</span>
        ))}
      </div>

      {/* Review text */}
      <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
        &ldquo;{review}&rdquo;
      </p>

      {/* Reviewer */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
          style={{ background: avatarColor }}>
          {initials}
        </div>
        <div>
          <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{name}</p>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{role}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
