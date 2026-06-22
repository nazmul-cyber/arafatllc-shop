import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-luxury-black text-silver mt-auto border-t border-silver/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <h3 className="font-serif text-2xl tracking-[0.15em] text-white mb-2">ARAFAT</h3>
            <p className="text-[10px] tracking-[0.3em] text-burgundy uppercase mb-6">LLC</p>
            <p className="text-sm text-silver leading-relaxed">
              Luxury men's leather accessories crafted with precision. Wyoming, USA.
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white mb-5">Shop</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/shop" className="hover:text-burgundy transition-colors">All Products</Link></li>
              <li><Link to="/shop?category=shoes" className="hover:text-burgundy transition-colors">Shoes</Link></li>
              <li><Link to="/shop?category=briefcase" className="hover:text-burgundy transition-colors">Briefcases</Link></li>
              <li><Link to="/shop?category=wallet" className="hover:text-burgundy transition-colors">Wallets</Link></li>
              <li><Link to="/shop?category=watch" className="hover:text-burgundy transition-colors">Watches</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white mb-5">Support</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/contact" className="hover:text-burgundy transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-burgundy transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-burgundy transition-colors">Shipping</Link></li>
              <li><Link to="/returns" className="hover:text-burgundy transition-colors">Returns</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-white mb-5">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/privacy" className="hover:text-burgundy transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-burgundy transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-silver/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-silver/60">
          <p>&copy; {new Date().getFullYear()} Arafat LLC. All rights reserved.</p>
          <p>Cash on Delivery available · Free shipping on orders over $150</p>
        </div>
      </div>
    </footer>
  );
}