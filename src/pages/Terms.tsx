import PageHero from '../components/PageHero';

export default function Terms() {
  return (
    <>
      <PageHero title="Terms of Service" subtitle="Last updated: June 2026" />

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-luxury-black/70 leading-relaxed">
          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Agreement to Terms</h2>
            <p>
              By accessing or using the Arafat LLC website (arafatllc.shop), you agree to be bound by these
              Terms of Service. If you do not agree, please do not use our services.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Products & Pricing</h2>
            <p>
              All products are subject to availability. We reserve the right to limit quantities,
              discontinue products, and correct pricing errors. Prices are listed in US dollars
              and do not include applicable sales tax, which will be calculated at checkout.
              Product prices range from $89 to $599.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Orders & Payment</h2>
            <p>
              Placing an order constitutes an offer to purchase. We reserve the right to refuse
              or cancel any order. Payment must be received before orders are processed.
              We accept major credit cards (via Stripe), PayPal, and Apple Pay for US customers.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Intellectual Property</h2>
            <p>
              All content on this website, including text, images, logos, and product descriptions,
              is the property of Arafat LLC and protected by copyright and trademark laws.
              Unauthorized use is prohibited.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Limitation of Liability</h2>
            <p>
              Arafat LLC shall not be liable for any indirect, incidental, or consequential
              damages arising from the use of our products or website. Our total liability shall
              not exceed the amount paid for the product in question.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Governing Law</h2>
            <p>
              These terms are governed by the laws of the State of Wyoming. Any disputes shall
              be resolved in the courts of Laramie County, Wyoming.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Contact</h2>
            <p>
              Questions about these terms? Contact us at legal@arafatllc.shop.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}