import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Shield, Truck, Star, Zap } from 'lucide-react';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';

const CATEGORIES = [
  { name: 'Electronics', emoji: '💻', desc: 'Gadgets & Tech' },
  { name: 'Clothing', emoji: '👕', desc: 'Fashion & Style' },
  { name: 'Books', emoji: '📚', desc: 'Knowledge & Stories' },
  { name: 'Home & Living', emoji: '🏠', desc: 'For Your Space' },
  { name: 'Sports', emoji: '⚽', desc: 'Fitness & Outdoor' },
  { name: 'Beauty', emoji: '✨', desc: 'Skincare & More' },
];

const FEATURES = [
  { icon: Truck, title: 'Free Delivery', desc: 'On orders over $50', color: 'text-primary-400' },
  { icon: Shield, title: 'Secure Checkout', desc: 'Your data is safe', color: 'text-accent-400' },
  { icon: Star, title: 'Top Rated', desc: '4.8★ average rating', color: 'text-amber-400' },
  { icon: Zap, title: 'Fast Processing', desc: 'Orders ship same day', color: 'text-purple-400' },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts({ limit: 8, sort: 'newest' })
      .then((data) => setFeatured(data.products || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-hero-warm">
        {/* Decorative background glows */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sand-300 border border-sand-400 text-primary-700 text-sm font-semibold mb-6">
              <Zap className="w-3.5 h-3.5 text-primary-500" />
              New arrivals every week
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold text-sand-900 leading-tight tracking-tight mb-6">
              Discover
              <span className="gradient-text"> Premium</span>
              <br />Products
            </h1>

            <p className="text-sand-800 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
              Shop thousands of curated products across electronics, fashion, books, and more — designed with elegance and care.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="btn-primary text-base px-8 py-4 flex items-center justify-center gap-2 shadow-terra"
              >
                Shop Now <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/register"
                className="btn-secondary text-base px-8 py-4 flex items-center justify-center gap-2 bg-sand-200 border-sand-400 text-sand-900 hover:bg-sand-300"
              >
                <ShoppingBag className="w-5 h-5" /> Create Account
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-14 pt-8 border-t border-sand-400">
              {[['24+', 'Products'], ['9', 'Categories'], ['4.8★', 'Rating'], ['100%', 'Secure']].map(([val, label]) => (
                <div key={label}>
                  <p className="text-2xl font-display font-bold text-primary-600">{val}</p>
                  <p className="text-sand-700 text-sm font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 border-y border-sand-400 bg-sand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="flex flex-col items-center text-center gap-3 p-5 card bg-sand-200 border-sand-400 hover:border-primary-500/40 transition-all">
                <div className={`w-12 h-12 rounded-2xl bg-sand-300 flex items-center justify-center ${color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sand-900 font-semibold text-sm">{title}</p>
                  <p className="text-sand-700 text-xs mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Shop by Category</h2>
              <p className="text-sand-700 text-sm mt-1">Find exactly what you're looking for</p>
            </div>
            <Link to="/products" className="text-primary-600 hover:text-primary-700 text-sm font-semibold flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map(({ name, emoji, desc }) => (
              <Link
                key={name}
                to={`/products?category=${encodeURIComponent(name)}`}
                className="card bg-sand-200 border-sand-400 p-5 text-center hover:border-primary-500/50 hover:-translate-y-0.5 hover:shadow-sand-md transition-all duration-200 group cursor-pointer"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{emoji}</div>
                <p className="text-sand-900 text-sm font-semibold">{name}</p>
                <p className="text-sand-700 text-xs mt-0.5">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-sand-100 border-t border-sand-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="section-title">Featured Products</h2>
              <p className="text-sand-700 text-sm mt-1">Handpicked just for you</p>
            </div>
            <Link to="/products" className="text-primary-600 hover:text-primary-700 text-sm font-semibold flex items-center gap-1">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : featured.map((p) => <ProductCard key={p._id} product={p} />)
            }
          </div>

          <div className="text-center mt-10">
            <Link to="/products" className="btn-primary px-8 py-3 inline-flex items-center gap-2">
              Browse All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary-600 to-primary-900 p-10 text-center">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-0 w-56 h-56 bg-accent-500 rounded-full blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">Ready to start shopping?</h2>
              <p className="text-primary-200 text-lg mb-8">Join thousands of happy customers today.</p>
              <Link to="/register" className="inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-8 py-4 rounded-xl hover:bg-primary-50 transition-all">
                Get Started Free <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
