import { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer style={{ background: '#0f1a0f', borderTop: '1px solid var(--border-color)' }}>
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--accent)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2C7.5 2 4 5.5 4 10c0 3.5 2 6.5 5 8v2h6v-2c3-1.5 5-4.5 5-8 0-4.5-3.5-8-8-8z"/>
                </svg>
              </div>
              <span className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                Plant<span style={{ color: 'var(--accent)' }}>Vision</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
              Bringing nature&apos;s best into your home. Handpicked plants with care guides for every green thumb.
            </p>
            {/* Socials */}
            <div className="flex gap-3">
              {['facebook', 'twitter', 'instagram', 'youtube'].map((social) => (
                <a key={social} href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm transition-all hover:scale-110"
                  style={{ background: 'var(--secondary)', color: 'var(--text-secondary)' }}
                  aria-label={social}>
                  {social === 'facebook' && 'f'}
                  {social === 'twitter' && 'x'}
                  {social === 'instagram' && '◎'}
                  {social === 'youtube' && '▶'}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wide uppercase" style={{ color: 'var(--text-primary)' }}>Quick Links</h4>
            <ul className="space-y-2.5">
              {['Home', 'About Us', 'Plant Shop', 'Blogs', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm transition-colors hover:text-orange-400" style={{ color: 'var(--text-muted)' }}>{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* For Every Garden */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wide uppercase" style={{ color: 'var(--text-primary)' }}>For Every Garden</h4>
            <ul className="space-y-2.5">
              {['Indoor Plants', 'Outdoor Plants', 'Succulents', 'Air Purifiers', 'Rare Plants'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm transition-colors hover:text-orange-400" style={{ color: 'var(--text-muted)' }}>{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold mb-4 text-sm tracking-wide uppercase" style={{ color: 'var(--text-primary)' }}>Newsletter</h4>
            <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>Get plant care tips and exclusive deals.</p>

            {subscribed ? (
              <div className="p-3 rounded-lg text-sm text-center" style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', color: '#22c55e' }}>
                ✓ Subscribed! Thanks.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg text-sm outline-none focus:ring-1"
                  style={{
                    background: 'var(--secondary)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-primary)',
                    focusRingColor: 'var(--accent)',
                  }}
                  required
                />
                <button type="submit" className="btn-primary text-sm w-full">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--border-color)' }}>
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © 2025 PlantVision. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Use', 'Cookie Policy'].map((l) => (
              <a key={l} href="#" className="text-xs transition-colors hover:text-orange-400" style={{ color: 'var(--text-muted)' }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
