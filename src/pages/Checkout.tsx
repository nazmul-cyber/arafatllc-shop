import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Lock, CheckCircle, CreditCard } from 'lucide-react';
import DigitalPaymentOptions, { type DigitalPaymentId } from '../components/DigitalPaymentOptions';
import PageHero from '../components/PageHero';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import type { ShippingInfo } from '../types';

const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS',
  'KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY',
  'NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY',
];

const emptyShipping: ShippingInfo = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zip: '',
};

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [shipping, setShipping] = useState<ShippingInfo>(emptyShipping);
  const [paymentMethod, setPaymentMethod] = useState<DigitalPaymentId>('card');
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  const shippingCost = subtotal >= 150 ? 0 : 7.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  if (items.length === 0 && !orderComplete) {
    return (
      <>
        <PageHero title="Checkout" />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <p className="text-silver mb-8">Your cart is empty.</p>
          <Link
            to="/shop"
            className="inline-block px-8 py-4 bg-burgundy text-white text-sm tracking-widest uppercase font-medium hover:bg-burgundy-dark transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </>
    );
  }

  if (orderComplete) {
    return (
      <>
        <PageHero title="Order Confirmed" />
        <div className="max-w-lg mx-auto px-4 py-16 text-center">
          <CheckCircle className="mx-auto text-burgundy mb-6" size={56} strokeWidth={1.5} />
          <h2 className="font-serif text-2xl text-luxury-black mb-4">Thank You for Your Order!</h2>
          <p className="text-silver mb-2">Order #{orderId}</p>
          <p className="text-silver mb-8">
            A confirmation email has been sent to {shipping.email}
          </p>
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const id = `AL-${Date.now().toString(36).toUpperCase()}`;
    addOrder({
      id,
      date: new Date().toISOString(),
      items: [...items],
      shipping,
      subtotal,
      shippingCost,
      tax,
      total,
      status: 'pending',
      paymentMethod,
    });
    setOrderId(id);
    clearCart();
    setOrderComplete(true);
  };

  const updateShipping = (field: keyof ShippingInfo, value: string) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <>
      <PageHero title="Checkout" subtitle="Card, Apple Pay, Google Pay & COD — US orders" />

      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div className="border border-silver/30 p-6 md:p-8">
                  <h2 className="font-serif text-xl text-luxury-black mb-6">Shipping Information</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs tracking-wider uppercase text-silver mb-2">First Name</label>
                      <input
                        required
                        value={shipping.firstName}
                        onChange={(e) => updateShipping('firstName', e.target.value)}
                        className="w-full px-4 py-3 border border-silver/40 text-luxury-black focus:border-burgundy focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-wider uppercase text-silver mb-2">Last Name</label>
                      <input
                        required
                        value={shipping.lastName}
                        onChange={(e) => updateShipping('lastName', e.target.value)}
                        className="w-full px-4 py-3 border border-silver/40 text-luxury-black focus:border-burgundy focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs tracking-wider uppercase text-silver mb-2">Email</label>
                      <input
                        required
                        type="email"
                        value={shipping.email}
                        onChange={(e) => updateShipping('email', e.target.value)}
                        className="w-full px-4 py-3 border border-silver/40 text-luxury-black focus:border-burgundy focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs tracking-wider uppercase text-silver mb-2">Phone</label>
                      <input
                        required
                        type="tel"
                        value={shipping.phone}
                        onChange={(e) => updateShipping('phone', e.target.value)}
                        className="w-full px-4 py-3 border border-silver/40 text-luxury-black focus:border-burgundy focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs tracking-wider uppercase text-silver mb-2">Address</label>
                      <input
                        required
                        value={shipping.address}
                        onChange={(e) => updateShipping('address', e.target.value)}
                        className="w-full px-4 py-3 border border-silver/40 text-luxury-black focus:border-burgundy focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-wider uppercase text-silver mb-2">City</label>
                      <input
                        required
                        value={shipping.city}
                        onChange={(e) => updateShipping('city', e.target.value)}
                        className="w-full px-4 py-3 border border-silver/40 text-luxury-black focus:border-burgundy focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-wider uppercase text-silver mb-2">State</label>
                      <select
                        required
                        value={shipping.state}
                        onChange={(e) => updateShipping('state', e.target.value)}
                        className="w-full px-4 py-3 border border-silver/40 text-luxury-black focus:border-burgundy focus:outline-none"
                      >
                        <option value="">Select State</option>
                        {US_STATES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs tracking-wider uppercase text-silver mb-2">ZIP Code</label>
                      <input
                        required
                        pattern="[0-9]{5}"
                        value={shipping.zip}
                        onChange={(e) => updateShipping('zip', e.target.value)}
                        className="w-full px-4 py-3 border border-silver/40 text-luxury-black focus:border-burgundy focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="border border-silver/30 p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <CreditCard className="text-burgundy" size={20} />
                    <h2 className="font-serif text-xl text-luxury-black">Payment</h2>
                    <Lock size={14} className="text-silver ml-auto" />
                  </div>

                  <DigitalPaymentOptions value={paymentMethod} onChange={setPaymentMethod} />
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="border border-silver/30 p-6 md:p-8 sticky top-28">
                  <h2 className="font-serif text-xl text-luxury-black mb-6">Order Summary</h2>
                  <div className="space-y-4 mb-6 max-h-60 overflow-y-auto">
                    {items.map(({ product, quantity }) => (
                      <div key={product.id} className="flex gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover border border-silver/20"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-luxury-black truncate">{product.name}</p>
                          <p className="text-xs text-silver">Qty: {quantity}</p>
                          <p className="text-sm text-burgundy font-medium">${(product.price * quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-3 text-sm border-t border-silver/20 pt-4">
                    <div className="flex justify-between text-silver">
                      <span>Subtotal</span>
                      <span className="text-luxury-black">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-silver">
                      <span>Shipping</span>
                      <span className="text-luxury-black">{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-silver">
                      <span>Tax</span>
                      <span className="text-luxury-black">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-medium text-lg pt-2 border-t border-silver/20 text-luxury-black">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full mt-6 py-4 bg-burgundy text-white text-sm tracking-widest uppercase hover:bg-burgundy-dark transition-colors flex items-center justify-center gap-2 font-medium"
                  >
                    <Lock size={14} />
                    Place Order — ${total.toFixed(2)}
                  </button>
                  <p className="text-[10px] text-silver text-center mt-4">
                    Your order information is secure and encrypted
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}