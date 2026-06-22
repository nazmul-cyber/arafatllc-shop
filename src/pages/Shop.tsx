import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';

  const filtered =
    category === 'all'
      ? products
      : products.filter((p) => p.category === category);

  return (
    <>
      <PageHero
        title="Shop"
        subtitle="Explore our complete collection of luxury men's accessories"
      />

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  if (cat.id === 'all') {
                    setSearchParams({});
                  } else {
                    setSearchParams({ category: cat.id });
                  }
                }}
                className={`px-5 py-2.5 text-xs tracking-[0.15em] uppercase transition-colors ${
                  category === cat.id
                    ? 'bg-burgundy text-white font-medium'
                    : 'border border-silver/40 text-luxury-black hover:border-burgundy hover:text-burgundy'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <p className="text-center text-sm text-silver mb-10">
            {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}