import PageHero from '../components/PageHero';

export default function Returns() {
  return (
    <>
      <PageHero title="Returns & Exchanges" subtitle="Your satisfaction is our priority" />

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-burgundy/10 border border-burgundy/30 p-6 md:p-8 mb-8 text-center">
            <h2 className="font-serif text-2xl text-luxury-black mb-2">30-Day Return Policy</h2>
            <p className="text-luxury-black/70">
              Not completely satisfied? Return any unused item within 30 days for a full refund.
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-xl text-luxury-black mb-3">Return Eligibility</h2>
              <ul className="space-y-2 text-luxury-black/70">
                <li>• Items must be unused and in original packaging</li>
                <li>• Returns must be initiated within 30 days of delivery</li>
                <li>• Shoes must be unworn with original shoe trees included</li>
                <li>• Opened leather goods may be exchanged for store credit</li>
                <li>• Monogrammed items are final sale unless defective</li>
                <li>• Sale items are final sale unless defective</li>
              </ul>
            </div>

            <div>
              <h2 className="font-serif text-xl text-luxury-black mb-3">How to Return</h2>
              <ol className="space-y-3 text-luxury-black/70 list-decimal list-inside">
                <li>Email hello@arafatllc.shop with your order number and reason for return</li>
                <li>We'll send you a prepaid return shipping label within 24 hours</li>
                <li>Pack items securely in original packaging with dust bags</li>
                <li>Drop off at any USPS location</li>
                <li>Refunds are processed within 5–7 business days of receiving your return</li>
              </ol>
            </div>

            <div>
              <h2 className="font-serif text-xl text-luxury-black mb-3">Exchanges</h2>
              <p className="text-luxury-black/70 leading-relaxed">
                Need a different size or style? We're happy to exchange your item for something
                else in our collection. Contact our customer service team and we'll arrange an
                exchange at no additional shipping cost.
              </p>
            </div>

            <div>
              <h2 className="font-serif text-xl text-luxury-black mb-3">Damaged or Defective Items</h2>
              <p className="text-luxury-black/70 leading-relaxed">
                If you receive a damaged or defective product, please contact us within 48 hours
                of delivery with photos. We'll send a replacement immediately at no charge,
                backed by our craftsmanship warranty.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}