import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Check, ArrowLeft, Star, ImageIcon } from 'lucide-react';
import { getProductById, products, categoryLabels } from '../data/products';
import { getReviewsForProduct } from '../data/reviews';
import ProductCard from '../components/ProductCard';
import ProductSoldBadge from '../components/ProductSoldBadge';
import ReviewCarousel from '../components/ReviewCarousel';
import { useCart } from '../context/CartContext';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || '');
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [imgSrc, setImgSrc] = useState(product?.image || FALLBACK_IMG);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (product) {
      setImgSrc(product.image || FALLBACK_IMG);
      setImgFailed(false);
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl text-luxury-black mb-4">Product Not Found</h1>
        <Link to="/shop" className="text-burgundy hover:underline">Return to Shop</Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const reviews = getReviewsForProduct(product.id);
  const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm text-silver hover:text-burgundy transition-colors mb-10"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          <div className="aspect-square overflow-hidden bg-white border border-silver/30">
            {imgFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-silver">
                <ImageIcon className="h-16 w-16" />
                <span className="text-sm font-medium">Product image unavailable</span>
              </div>
            ) : (
              <img
                src={imgSrc}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover"
                onError={() => {
                  if (imgSrc !== FALLBACK_IMG) setImgSrc(FALLBACK_IMG);
                  else setImgFailed(true);
                }}
              />
            )}
          </div>

          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-burgundy mb-3">
              {categoryLabels[product.category]}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl text-luxury-black">{product.name}</h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < Math.round(avgRating) ? 'fill-burgundy text-burgundy' : 'text-silver/30'}`}
                  />
                ))}
              </div>
              <span className="text-sm text-silver">{avgRating.toFixed(1)} ({reviews.length} reviews)</span>
              <ProductSoldBadge product={product} size="md" />
            </div>

            <p className="text-2xl text-luxury-black mt-5">${product.price.toFixed(2)}</p>
            <div className="w-12 h-px bg-burgundy my-8" />
            <p className="text-silver leading-relaxed">{product.description}</p>

            <div className="mt-10">
              <h3 className="text-xs tracking-widest uppercase text-luxury-black mb-4">Benefits</h3>
              <ul className="space-y-3">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-sm text-silver">
                    <Check size={14} className="text-burgundy shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <h3 className="text-xs tracking-widest uppercase text-luxury-black mb-2">Materials & Craftsmanship</h3>
              <p className="text-sm text-silver">{product.ingredients}</p>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex items-center border border-silver/40">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-silver/10 transition-colors text-luxury-black"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="w-12 text-center text-luxury-black">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-3 hover:bg-silver/10 transition-colors text-luxury-black"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 sm:flex-none px-10 py-4 bg-burgundy text-white text-sm tracking-widest uppercase hover:bg-burgundy-dark transition-colors flex items-center justify-center gap-2 font-medium"
              >
                {added ? (
                  <>
                    <Check size={16} />
                    Added to Cart
                  </>
                ) : (
                  'Add to Cart'
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="mt-4 flex w-full items-center justify-center border-2 border-burgundy bg-white px-10 py-4 text-sm font-medium tracking-widest uppercase text-burgundy transition-colors hover:bg-burgundy/5"
            >
              Proceed to Checkout
            </button>

            <p className="mt-8 text-xs text-silver">
              Cash on Delivery available · Free shipping on orders over $150 · 30-day returns
            </p>
          </div>
        </div>

        <ReviewCarousel
          reviews={reviews}
          title="Customer Reviews"
          totalReviews={reviews.length}
          rating={avgRating}
        />
      </div>

      {related.length > 0 && (
        <section className="py-20 bg-white border-t border-silver/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl text-luxury-black text-center mb-12">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}