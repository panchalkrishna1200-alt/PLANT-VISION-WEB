import Button from './Button';

const HeroBanner = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'var(--surface)' }}>
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(45,74,45,1), transparent)' }}></div>
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-15"
          style={{ background: 'radial-gradient(circle, rgba(255,107,53,0.4), transparent)' }}></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="container-custom w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center pt-16">
          {/* Left Content */}
          <div>
            <div className="badge mb-5">🌿 Nature's Finest</div>
            <h1 className="section-title text-4xl sm:text-5xl xl:text-6xl font-bold leading-tight mb-5">
              Earth&apos;s Exhale<br />
              <span style={{ color: 'var(--accent)' }}>Your Home</span>
              <br />
              <span style={{ color: 'var(--text-secondary)', fontWeight: '400', fontSize: '0.8em' }}>Deserves More Green</span>
            </h1>
            <p className="text-base leading-relaxed mb-8 max-w-md" style={{ color: 'var(--text-secondary)' }}>
              Transform your living space with our hand-picked collection of rare and beautiful plants. Each plant comes with expert care guidance.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Button variant="primary" className="px-8">
                Shop Now
              </Button>
              <Button variant="outline" className="px-8">
                Explore Plants
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: '500+', label: 'Plant Species' },
                { value: '10K+', label: 'Happy Customers' },
                { value: '4.9★', label: 'Average Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{stat.value}</p>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Hero visual */}
          <div className="relative flex items-center justify-center">
            {/* Glowing circle */}
            <div className="absolute w-80 h-80 rounded-full blur-2xl opacity-30" style={{ background: 'radial-gradient(circle, rgba(45,74,45,0.8), transparent)' }}></div>

            {/* Main large plant */}
            <div className="relative z-10 text-center">
              <div className="text-9xl float-anim select-none">🌿</div>

              {/* Floating cards */}
              <div className="absolute -left-8 top-4 px-4 py-2.5 rounded-xl text-sm font-medium float-anim-delay"
                style={{ background: 'var(--card-dark)', border: '1px solid var(--border-color)', whiteSpace: 'nowrap' }}>
                <div className="flex items-center gap-2">
                  <span className="text-lg">🪴</span>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>Trending Now</p>
                    <p className="text-xs" style={{ color: 'var(--accent)' }}>Rs. 299+</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-6 bottom-8 px-4 py-2.5 rounded-xl text-sm font-medium"
                style={{ background: 'var(--card-dark)', border: '1px solid var(--border-color)', animation: 'float 5s ease-in-out 1s infinite', whiteSpace: 'nowrap' }}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-xs">✓</div>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>In Stock</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>500+ Varieties</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary plants */}
            <div className="absolute left-8 bottom-8 text-5xl float-anim-delay select-none opacity-70">🌺</div>
            <div className="absolute right-12 top-8 text-4xl select-none opacity-60" style={{ animation: 'float 7s ease-in-out 3s infinite' }}>🌵</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
