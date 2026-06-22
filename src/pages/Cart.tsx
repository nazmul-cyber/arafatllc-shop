import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import PageHero from '../components/PageHero';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();
  const shipping = subtotal >= 150 ? 0 : 7.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (items.length === 0) {
    return (
      <>
        <PageHero title="Your Cart" />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <ShoppingBag className="mx-auto text-silver mb-6" size={48} strokeWidth={1} />
          <h2 className="font-serif text-2xl text-luxury-black mb-4">Your cart is empty</h2>
          <p className="text-silver mb-8">Discover our luxury collection crafted for the modern gentleman.</p>
          <Link
            to="/shop"
            className="inline-block px-8 py-4 bg-burgundy text-white text-sm tracking-widest uppercase hover:bg-burgundy-dark transition-colors font-medium"
          >
            Continue Shopping
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero title="Your Cart" subtitle={`${items.length} item${items.length !== 1 ? 's' : ''} in your bag`} />

      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-4 md:gap-6 border border-silver/30 p-4 md:p-6"
                >
                  <Link to={`/product/${product.id}`} className="shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="w-24 h-24 md:w-32 md:h-32 object-cover border border-silver/20"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <Link to={`/product/${product.id}`}>
                        <h3 className="font-serif text-lg text-luxury-black hover:text-burgundy transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-burgundy mt-1 font-medium">${product.price.toFixed(2)}</p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-silver/40">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="p-2 hover:bg-silver/10 transition-colors text-luxury-black"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center text-sm text-luxury-black">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="p-2 hover:bg-silver/10 transition-colors text-luxury-black"
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id)}
                        className="text-silver hover:text-red-500 transition-colors p-2"
                        aria-label="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="hidden sm:block text-right">
                    <p className="font-medium text-luxury-black">
                      ${(product.price * quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="border border-silver/30 p-6 md:p-8 sticky top-28">
                <h2 className="font-serif text-xl text-luxury-black mb-6">Order Summary</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-silver">Subtotal</span>
                    <span className="text-luxury-black">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-silver">Shipping</span>
                    <span className="text-luxury-black">
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {subtotal < 150 && (
                    <p className="text-xs text-burgundy">
                      Add ${(150 - subtotal).toFixed(2)} more for free shipping
                    </p>
                  )}
                  <div className="flex justify-between">
                    <span className="text-silver">Estimated Tax</span>
                    <span className="text-luxury-black">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-silver/20 pt-3 flex justify-between font-medium">
                    <span className="text-luxury-black">Total</span>
                    <span className="text-luxury-black text-lg">${total.toFixed(2)}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  className="block w-full mt-8 py-4 bg-burgundy text-white text-center text-sm tracking-widest uppercase hover:bg-burgundy-dark transition-colors font-medium"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to="/shop"
                  className="block w-full mt-3 py-4 border border-silver/40 text-luxury-black text-center text-sm tracking-widest uppercase hover:border-burgundy hover:text-burgundy transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}