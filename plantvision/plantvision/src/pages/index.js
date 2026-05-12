import Head from 'next/head';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import SectionTitle from '../components/SectionTitle';
import PlantCard from '../components/PlantCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import Footer from '../components/Footer';


// ── Data ──────────────────────────────────────────────────
const trendingPlants = [
  { name: 'Aglaonema Plant', category: 'Indoor / Air Purifier', price: '299', originalPrice: '399', emoji: '🌿', badge: 'New Arrival', isPopular: false },
  { name: 'Parlour Palm', category: 'Indoor / Low Light', price: '380', originalPrice: '499', emoji: '🌴', badge: null, isPopular: true },
  { name: 'Cactus', category: 'Succulent / Desert', price: '214', originalPrice: null, emoji: '🌵', badge: null, isPopular: false },
];

const topSellingPlants = [
  { name: 'Bamboo Chinese Plant', category: 'Lucky Plant', price: '206', originalPrice: '299', emoji: '🎋', badge: 'Best Seller', isPopular: false },
  { name: 'Sanseveria Plant', category: 'Air Purifier', price: '106', originalPrice: null, emoji: '🌱', badge: null, isPopular: true },
  { name: 'Agave Plant', category: 'Succulent', price: '101', originalPrice: '149', emoji: '🌾', badge: null, isPopular: false },
  { name: 'Monstera Deliciosa', category: 'Tropical', price: '499', originalPrice: '699', emoji: '🍃', badge: 'Hot', isPopular: true },
  { name: 'Peace Lily', category: 'Indoor / Shade', price: '329', originalPrice: '449', emoji: '🌸', badge: null, isPopular: false },
  { name: 'Snake Plant', category: 'Air Purifier', price: '249', originalPrice: '349', emoji: '🪴', badge: 'Popular', isPopular: true },
];

const testimonials = [
  {
    name: 'Riya Desai',
    role: 'Plant Enthusiast',
    review: 'Absolutely love PlantVision! The plants arrived healthy and beautifully packaged. My monstera is thriving!',
    rating: 5,
    avatarColor: '#7c3aed',
    initials: 'RD',
  },
  {
    name: 'Nikhil Sharma',
    role: 'Home Decorator',
    review: 'Best plant store online. Great variety, fast shipping, and the care guides are super helpful for beginners.',
    rating: 5,
    avatarColor: '#0ea5e9',
    initials: 'NS',
  },
  {
    name: 'Carol Harris',
    role: 'Garden Lover',
    review: 'I have ordered 3 times already and every experience has been perfect. Highly recommend the succulent collection!',
    rating: 4,
    avatarColor: '#f97316',
    initials: 'CH',
  },
];

// ── Page ──────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Head>
        <title>PlantVision — Earth&apos;s Exhale</title>
        <meta name="description" content="Transform your living space with hand-picked rare and beautiful plants. Shop indoor, outdoor, succulents and more." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main>
        {/* Hero */}
        <HeroBanner />

        {/* Trending Plants */}
        <section className="section-padding" style={{ background: 'var(--surface)' }}>
          <div className="container-custom">
            <SectionTitle
              badge="Trending"
              title="Our Trendy Plants"
              accentWord="Trendy"
              subtitle="Discover our most popular picks loved by plant parents everywhere."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {trendingPlants.map((plant) => (
                <PlantCard key={plant.name} {...plant} />
              ))}
            </div>
          </div>
        </section>

        {/* Desk Decoration Banner */}
        <section className="relative overflow-hidden py-16" style={{ background: 'var(--card-dark)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10 flex items-center justify-end pr-8">
              <span className="text-9xl">🌿</span>
            </div>
          </div>
          <div className="container-custom relative z-10">
            <div className="max-w-lg">
              <div className="badge mb-3">For Your Desk</div>
              <h2 className="section-title text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                For Your Desks <span style={{ color: 'var(--accent)' }}>Decorations</span>
              </h2>
              <p className="mb-2 text-lg font-bold" style={{ color: 'var(--accent)' }}>Rs. 200+</p>
              <p className="mb-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
                Compact, elegant plants perfect for your workspace. Boost productivity with a touch of nature.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Explore Now</Button>
                <Button variant="outline">View All</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Top Selling Plants */}
        <section className="section-padding" style={{ background: 'var(--primary)' }}>
          <div className="container-custom">
            <SectionTitle
              badge="Best Sellers"
              title="Our Top Selling Plants"
              accentWord="Top Selling"
              subtitle="These plants fly off our shelves — find out why customers can't stop buying them."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {topSellingPlants.map((plant) => (
                <PlantCard key={plant.name} {...plant} />
              ))}
            </div>
            <div className="flex justify-center mt-10">
              <Button variant="outline" className="px-10">Load More Plants</Button>
            </div>
          </div>
        </section>

        {/* Customer Reviews */}
        <section className="section-padding" style={{ background: 'var(--surface)' }}>
          <div className="container-custom">
            <SectionTitle
              badge="Testimonials"
              title="Customer Review"
              accentWord="Review"
              subtitle="See what our happy plant parents are saying about their green companions."
              center
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <TestimonialCard key={t.name} {...t} />
              ))}
            </div>
          </div>
        </section>

        {/* O2 Plants Feature */}
        <section className="section-padding relative overflow-hidden" style={{ background: 'var(--card-dark)', borderTop: '1px solid var(--border-color)' }}>
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl opacity-10"
              style={{ background: 'radial-gradient(circle, rgba(255,107,53,0.6), transparent)' }}></div>
          </div>
          <div className="container-custom relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left */}
              <div>
                <div className="badge mb-4">O₂ Plants</div>
                <h2 className="section-title text-3xl md:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                  Our <span style={{ color: 'var(--accent)' }}>Best O₂</span> Plants
                </h2>
                <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
                  We&apos;ll Name Small And Best O2 Plants Collection for you. These oxygen-producing champions work 24/7 to keep your air clean and fresh.
                </p>
                <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                  Our carefully curated collection includes NASA-recommended air purifiers that remove common household toxins and release pure oxygen round the clock.
                </p>
                <Button variant="primary" className="px-8">Shop O₂ Plants</Button>
              </div>

              {/* Right — Featured card */}
              <div className="flex items-center justify-center">
                <div className="w-full max-w-xs rounded-3xl p-8 text-center relative overflow-hidden"
                  style={{ background: 'var(--secondary)', border: '1px solid rgba(255,107,53,0.2)' }}>
                  <div className="absolute inset-0 opacity-10" style={{ background: 'radial-gradient(circle at top right, rgba(255,107,53,0.5), transparent)' }}></div>
                  <div className="text-7xl mb-4 float-anim select-none relative z-10">🪴</div>
                  <h3 className="font-display font-bold text-xl mb-1 relative z-10" style={{ color: 'var(--text-primary)' }}>Sanseveria Trifasciata</h3>
                  <p className="text-sm mb-3 relative z-10" style={{ color: 'var(--text-muted)' }}>The best O₂ producer</p>
                  <div className="flex justify-center gap-1 mb-4 relative z-10">
                    {[1, 2, 3, 4, 5].map(i => <span key={i} className="star">★</span>)}
                  </div>
                  <p className="font-bold text-xl mb-4 relative z-10" style={{ color: 'var(--accent)' }}>Rs. 399</p>
                  <button className="btn-primary w-full relative z-10">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
