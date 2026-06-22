import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PageHero from '../components/PageHero';

const faqs = [
  {
    question: 'What type of leather do you use?',
    answer: 'We use only full-grain vegetable-tanned leather sourced from premium tanneries in Italy and the United States. This ensures durability, a rich patina over time, and the highest quality finish.',
  },
  {
    question: 'How do I care for my leather accessories?',
    answer: 'We recommend conditioning your leather goods every 3–6 months with a quality leather conditioner. Keep items away from direct heat and moisture. Store in the provided dust bag when not in use. Avoid overexposure to sunlight to preserve the leather\'s natural color.',
  },
  {
    question: 'Do you offer free shipping?',
    answer: 'Yes! We offer complimentary standard shipping on all US orders over $150. Orders under $150 are subject to a flat rate shipping fee of $7.99. Express and overnight options are also available at checkout.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy on all unused items in original packaging. Opened leather goods may be exchanged for store credit. Please visit our Returns page for full details and instructions.',
  },
  {
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 5–7 business days. Express shipping (2–3 business days) and overnight shipping are available for an additional fee. Orders are processed within 1–2 business days.',
  },
  {
    question: 'Can I get my wallet or keychain monogrammed?',
    answer: 'Yes! Our Monogram Leather Key Fob and select wallet styles offer complimentary debossed monogramming. Add your initials at checkout in the order notes, or contact us before placing your order.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover) via Stripe, PayPal, and Apple Pay. All transactions are encrypted and secure.',
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Currently, we ship to all 50 US states including Alaska and Hawaii. International shipping is not available at this time, but we are working to expand our reach in the future.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Once your order ships, you\'ll receive an email with a tracking number. You can track your package on the carrier\'s website. For questions, contact us at hello@arafatllc.shop.',
  },
  {
    question: 'Are your products covered by a warranty?',
    answer: 'All Arafat LLC products come with a one-year craftsmanship warranty against defects in materials and workmanship. This does not cover normal wear and tear or damage from misuse.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about Arafat LLC"
      />

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="bg-luxury-black border border-burgundy/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-serif text-white pr-4">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`text-burgundy shrink-0 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-5">
                    <p className="text-white/70 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-luxury-black/60 mb-2">Still have questions?</p>
            <a href="/contact" className="text-burgundy hover:text-burgundy-dark transition-colors text-sm tracking-widest uppercase font-medium">
              Contact Us →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}