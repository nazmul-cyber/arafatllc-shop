import PageHero from '../components/PageHero';

export default function Shipping() {
  return (
    <>
      <PageHero title="Shipping Information" subtitle="Fast, reliable delivery across the United States" />

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-luxury-black p-6 md:p-8 shadow-sm mb-8 border border-burgundy/10">
            <h2 className="font-serif text-xl text-white mb-4">Free Shipping</h2>
            <p className="text-white/70 leading-relaxed">
              Enjoy complimentary standard shipping on all US orders over $150. Orders under $150
              are subject to a flat rate shipping fee of $7.99.
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-xl text-luxury-black mb-3">Shipping Methods</h2>
              <ul className="space-y-3 text-luxury-black/70">
                <li className="flex justify-between border-b border-burgundy/10 pb-3">
                  <span><strong className="text-luxury-black">Standard Shipping</strong> — 5–7 business days</span>
                  <span className="text-burgundy">$7.99 (Free over $150)</span>
                </li>
                <li className="flex justify-between border-b border-burgundy/10 pb-3">
                  <span><strong className="text-luxury-black">Express Shipping</strong> — 2–3 business days</span>
                  <span className="text-burgundy">$14.99</span>
                </li>
                <li className="flex justify-between border-b border-burgundy/10 pb-3">
                  <span><strong className="text-luxury-black">Overnight Shipping</strong> — Next business day</span>
                  <span className="text-burgundy">$29.99</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-xl text-luxury-black mb-3">Processing Time</h2>
              <p className="text-luxury-black/70 leading-relaxed">
                Orders are processed within 1–2 business days. Leather goods are inspected and
                carefully packaged before shipping. You will receive a confirmation email with
                tracking information once your order ships.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl text-luxury-black mb-3">US Shipping Only</h2>
              <p className="text-luxury-black/70 leading-relaxed">
                We currently ship to all 50 US states, including Alaska and Hawaii.
                We do not ship to PO Boxes for express or overnight delivery.
                International shipping is not available at this time.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl text-luxury-black mb-3">Order Tracking</h2>
              <p className="text-luxury-black/70 leading-relaxed">
                Once your order ships, you'll receive an email with a tracking number.
                You can track your package on the carrier's website. If you have questions
                about your shipment, please contact us at hello@arafatllc.shop.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}