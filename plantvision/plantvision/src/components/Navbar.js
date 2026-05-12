import { useState } from 'react';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = ['Home', 'About', 'Plants', 'Blogs', 'Contact'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50" style={{ background: 'rgba(22,34,22,0.92)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(42,62,42,0.5)' }}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--accent)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C7.5 2 4 5.5 4 10c0 3.5 2 6.5 5 8v2h6v-2c3-1.5 5-4.5 5-8 0-4.5-3.5-8-8-8zm0 2c3.3 0 6 2.7 6 6 0 2.6-1.6 4.8-4 5.8V18h-4v-2.2C7.6 14.8 6 12.6 6 10c0-3.3 2.7-6 6-6z"/>
              </svg>
            </div>
            <span className="font-display text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Plant<span style={{ color: 'var(--accent)' }}>Vision</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <a key={link} href="#" className={`nav-link ${i === 0 ? 'active' : ''}`}>
                {link}
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="hidden md:flex items-center gap-4">
            {/* Search */}
            <button className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:bg-white/10" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            {/* Cart */}
            <button className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:bg-white/10 relative" aria-label="Cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs flex items-center justify-center font-bold" style={{ background: 'var(--accent)', fontSize: '10px' }}>3</span>
            </button>
            {/* User */}
            <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--secondary)' }} aria-label="User">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </button>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'w-5 rotate-45 translate-y-2' : 'w-6'}`} style={{ color: 'var(--text-primary)' }}></span>
            <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0 w-0' : 'w-5'}`} style={{ background: 'var(--text-primary)' }}></span>
            <span className={`block h-0.5 bg-current transition-all duration-300 ${mobileOpen ? 'w-5 -rotate-45 -translate-y-2' : 'w-4'}`} style={{ background: 'var(--text-primary)' }}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mobile-menu-enter pb-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
            <div className="flex flex-col gap-1 pt-4">
              {navLinks.map((link, i) => (
                <a
                  key={link}
                  href="#"
                  className="px-4 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-white/5"
                  style={{ color: i === 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                  onClick={() => setMobileOpen(false)}
                >
                  {link}
                </a>
              ))}
              <div className="flex items-center gap-3 px-4 pt-3 mt-2 border-t" style={{ borderColor: 'var(--border-color)' }}>
                <button className="btn-outline text-sm flex-1">Search</button>
                <button className="btn-primary text-sm flex-1">My Cart (3)</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
