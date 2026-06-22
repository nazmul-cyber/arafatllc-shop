import { useState, type FormEvent } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import PageHero from '../components/PageHero';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you. Our team is here to help."
      />

      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-2xl text-luxury-black mb-6">Get in Touch</h2>
              <p className="text-luxury-black/70 mb-8 leading-relaxed">
                Have a question about our leather accessories, your order, or need sizing advice?
                Fill out the form and we'll respond within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Mail className="text-burgundy shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-sm font-medium text-luxury-black">Email</p>
                    <p className="text-luxury-black/60">hello@arafatllc.shop</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-burgundy shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-sm font-medium text-luxury-black">Phone</p>
                    <p className="text-luxury-black/60">1-800-ARAFAT (Mon–Fri, 9am–6pm MT)</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="text-burgundy shrink-0 mt-1" size={20} />
                  <div>
                    <p className="text-sm font-medium text-luxury-black">Headquarters</p>
                    <p className="text-luxury-black/60">Arafat LLC, Cheyenne, Wyoming, USA</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-luxury-black p-6 md:p-8 shadow-sm border border-burgundy/10">
              {submitted ? (
                <div className="text-center py-12">
                  <Send className="mx-auto text-burgundy mb-4" size={40} />
                  <h3 className="font-serif text-xl text-white mb-2">Message Sent!</h3>
                  <p className="text-white/60">Thank you for reaching out. We'll be in touch soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs tracking-wider uppercase text-white/60 mb-2">Name</label>
                    <input
                      required
                      className="w-full px-4 py-3 border border-burgundy/20 bg-white/5 text-white focus:border-burgundy focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase text-white/60 mb-2">Email</label>
                    <input
                      required
                      type="email"
                      className="w-full px-4 py-3 border border-burgundy/20 bg-white/5 text-white focus:border-burgundy focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase text-white/60 mb-2">Subject</label>
                    <select className="w-full px-4 py-3 border border-burgundy/20 bg-white/5 text-white focus:border-burgundy focus:outline-none">
                      <option>General Inquiry</option>
                      <option>Order Support</option>
                      <option>Product Question</option>
                      <option>Returns & Exchanges</option>
                      <option>Wholesale</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase text-white/60 mb-2">Message</label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-burgundy/20 bg-white/5 text-white focus:border-burgundy focus:outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-burgundy text-white text-sm tracking-widest uppercase hover:bg-burgundy-dark transition-colors font-medium"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}