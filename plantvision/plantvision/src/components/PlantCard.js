import { useState } from 'react';
import Button from './Button';

const PlantCard = ({ name, category, price, originalPrice, emoji, badge, isPopular }) => {
  const [inCart, setInCart] = useState(false);

  return (
    <div className="plant-card rounded-2xl overflow-hidden group" style={{ background: 'var(--card-dark)', border: '1px solid var(--border-color)' }}>
      {/* Image Area */}
      <div className="relative h-44 plant-img-bg flex items-center justify-center overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 60% 40%, rgba(255,107,53,0.3), transparent 70%)' }}></div>

        {/* Badge */}
        {badge && (
          <span className="absolute top-3 left-3 badge z-10" style={{ fontSize: '10px' }}>{badge}</span>
        )}
        {isPopular && (
          <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-xs font-semibold z-10"
            style={{ background: 'rgba(245,200,66,0.2)', color: 'var(--accent-yellow)', border: '1px solid rgba(245,200,66,0.4)' }}>
            Popular
          </span>
        )}

        {/* Plant Emoji / Image */}
        <div className="text-6xl float-anim group-hover:scale-110 transition-transform duration-500 select-none">
          {emoji}
        </div>

        {/* Quick add button */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => setInCart(!inCart)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white transition-all"
            style={{ background: inCart ? '#22c55e' : 'var(--accent)' }}
            aria-label="Add to cart"
          >
            {inCart ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{category}</p>
        <h3 className="font-semibold text-base mb-2 leading-tight" style={{ color: 'var(--text-primary)' }}>{name}</h3>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-base" style={{ color: 'var(--accent)' }}>Rs. {price}</span>
            {originalPrice && (
              <span className="text-xs line-through" style={{ color: 'var(--text-muted)' }}>Rs. {originalPrice}</span>
            )}
          </div>
          <button
            onClick={() => setInCart(!inCart)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: inCart ? 'rgba(34,197,94,0.15)' : 'rgba(255,107,53,0.12)',
              color: inCart ? '#22c55e' : 'var(--accent)',
              border: `1px solid ${inCart ? 'rgba(34,197,94,0.3)' : 'rgba(255,107,53,0.3)'}`,
            }}
          >
            {inCart ? '✓ Added' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
