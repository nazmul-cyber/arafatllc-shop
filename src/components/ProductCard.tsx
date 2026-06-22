import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, ImageIcon } from 'lucide-react';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80';
import type { Product } from '../types';
import { categoryLabels } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [imgSrc, setImgSrc] = useState(product.image || FALLBACK_IMG);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="group bg-white overflow-hidden border border-silver/30 hover:border-burgundy/40 transition-colors">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-100">
        {imgFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-silver">
            <ImageIcon className="h-10 w-10" />
            <span className="text-xs font-medium">Product image</span>
          </div>
        ) : (
          <img
            src={imgSrc}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={() => {
              if (imgSrc !== FALLBACK_IMG) setImgSrc(FALLBACK_IMG);
              else setImgFailed(true);
            }}
          />
        )}
      </Link>

      <div className="p-5 md:p-6">
        <p className="text-[10px] tracking-[0.2em] uppercase text-burgundy mb-2">
          {categoryLabels[product.category]}
        </p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-lg text-luxury-black hover:text-burgundy transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-4">
          <span className="text-luxury-black font-medium">${product.price.toFixed(2)}</span>
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(product); }}
            className="flex items-center gap-1 text-xs tracking-wider uppercase text-burgundy hover:text-burgundy-dark transition-colors"
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus size={14} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}