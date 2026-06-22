import PageHero from '../components/PageHero';

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" subtitle="Last updated: June 2026" />

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-luxury-black/70 leading-relaxed">
          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Information We Collect</h2>
            <p>
              When you visit Arafat LLC (arafatllc.shop), we collect information you provide directly,
              such as your name, email address, shipping address, and payment information when you
              make a purchase. We also collect browsing data through cookies to improve your shopping experience.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">How We Use Your Information</h2>
            <p className="mb-3">We use the information we collect to:</p>
            <ul className="space-y-2">
              <li>• Process and fulfill your orders</li>
              <li>• Send order confirmations and shipping updates</li>
              <li>• Respond to your inquiries and provide customer support</li>
              <li>• Send marketing communications (with your consent)</li>
              <li>• Improve our website and product offerings</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Information Sharing</h2>
            <p>
              We do not sell your personal information. We share data only with trusted service
              providers who assist in operating our website, processing payments (Stripe, PayPal),
              and delivering orders. All partners are bound by confidentiality agreements.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your personal information.
              Payment data is encrypted using SSL technology and processed through PCI-compliant
              payment processors including Stripe and PayPal.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your personal data at any time
              by contacting hello@arafatllc.shop. Wyoming and US residents have additional rights
              under applicable privacy laws.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-luxury-black mb-3">Contact Us</h2>
            <p>
              For privacy-related questions, contact us at privacy@arafatllc.shop or
              Arafat LLC, Cheyenne, Wyoming, USA.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}