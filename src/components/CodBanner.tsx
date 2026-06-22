import { Banknote, ShieldCheck, Truck } from 'lucide-react';

const highlights = [
  {
    icon: Banknote,
    title: 'Cash on Delivery',
    description: 'Pay when your order arrives',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders over $150',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Checkout',
    description: '30-day hassle-free returns',
  },
];

export default function CodBanner() {
  return (
    <section className="border-y border-silver/30 bg-luxury-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {highlights.map((item) => (
            <div key={item.title} className="flex items-center gap-4 justify-center md:justify-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-burgundy/40">
                <item.icon className="text-burgundy" size={22} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-burgundy font-medium">
                  {item.title}
                </p>
                <p className="text-sm text-silver mt-0.5">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}