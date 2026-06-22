import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import CodBanner from '../components/CodBanner';
import ProductCard from '../components/ProductCard';
import ReviewCarousel from '../components/ReviewCarousel';
import { products } from '../data/products';
import { storeReviews } from '../data/reviews';

const featured = products.slice(0, 4);

const categories = [
  { id: 'shoes', label: 'Shoes', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80' },
  { id: 'briefcase', label: 'Briefcases', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80' },
  { id: 'belt', label: 'Belts', image: 'https://images.unsplash.com/photo-1624222247344-550fb60583fd?w=400&q=80' },
  { id: 'watch', label: 'Watches', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
  { id: 'wallet', label: 'Wallets', image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80' },
  { id: 'keychain', label: 'Keychains', image: 'https://images.unsplash.com/photo-1606107557195-0a29c4c3b528?w=400&q=80' },
];

export default function Home() {
  return (
    <>
      <section className="relative bg-luxury-black overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490575666225-647b172fb245?w=1600&q=80"
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/80 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.3em] uppercase text-burgundy mb-6">Luxury Men's Accessories</p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white leading-tight">
              Refined Style
              <span className="block text-silver mt-2">For the Modern Man</span>
            </h1>
            <p className="mt-8 text-silver max-w-lg leading-relaxed text-lg">
              Discover Arafat LLC's curated collection of premium leather accessories —
              crafted with uncompromising attention to detail.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2 bg-burgundy text-white px-10 py-4 text-sm tracking-widest uppercase hover:bg-burgundy-dark transition-colors font-medium"
              >
                Shop Collection
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-10 py-4 text-sm tracking-widest uppercase hover:border-white transition-colors"
              >
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CodBanner />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-burgundy mb-3">Collections</p>
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-black">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.id}`}
                className="group text-center"
              >
                <div className="aspect-square overflow-hidden mb-4 border border-silver/30 group-hover:border-burgundy transition-colors">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="text-xs tracking-[0.2em] uppercase text-luxury-black group-hover:text-burgundy transition-colors">
                  {cat.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white border-t border-silver/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-burgundy mb-3">Curated For You</p>
            <h2 className="font-serif text-3xl md:text-4xl text-luxury-black">Featured Products</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-16">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-sm tracking-widest uppercase text-burgundy hover:text-burgundy-dark transition-colors"
            >
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <ReviewCarousel reviews={storeReviews} title="What Our Customers Say" />
      </section>

      <section className="py-20 md:py-28 bg-white border-t border-silver/20">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-luxury-black mb-4">Join the Arafat Circle</h2>
          <p className="text-silver mb-10">
            Be the first to discover new collections, exclusive offers, and style insights.
          </p>
          <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-5 py-4 border border-silver/40 text-luxury-black placeholder:text-silver focus:outline-none focus:border-burgundy"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-burgundy text-white text-sm tracking-widest uppercase hover:bg-burgundy-dark transition-colors font-medium"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}