import PageHero from '../components/PageHero';

export default function About() {
  return (
    <>
      <PageHero
        title="Our Story"
        subtitle="Where heritage craftsmanship meets modern luxury"
      />

      <section className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3] overflow-hidden rounded-sm shadow-lg border border-burgundy/20">
              <img
                src="https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80"
                alt="Arafat LLC leather craftsmanship"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-luxury-black mb-6">
                Born in Wyoming, Built for the World
              </h2>
              <p className="text-luxury-black/70 leading-relaxed mb-4">
                Arafat LLC was founded with a singular vision: to create men's leather accessories
                that embody timeless elegance and uncompromising quality. Based in Wyoming, USA,
                we draw inspiration from the rugged beauty of the American West and the refined
                traditions of European leathercraft.
              </p>
              <p className="text-luxury-black/70 leading-relaxed mb-4">
                Every piece in our collection — from hand-burnished oxfords to executive briefcases —
                is crafted using full-grain leather sourced from the world's finest tanneries.
                Our artisans combine time-honored techniques with modern precision to create
                accessories that develop character with age.
              </p>
              <p className="text-luxury-black/70 leading-relaxed">
                At Arafat LLC, luxury is not about excess — it's about the quiet confidence that
                comes from owning something truly well-made. Each product is designed to be a
                lifelong companion for the modern gentleman.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-luxury-black py-16 border-y border-burgundy/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl md:text-3xl text-white text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center">
              <div className="w-16 h-16 border border-burgundy rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-serif text-2xl text-burgundy">01</span>
              </div>
              <h3 className="font-serif text-lg text-white mb-2">Master Craftsmanship</h3>
              <p className="text-sm text-white/60">
                Every stitch, cut, and finish is executed by skilled artisans with decades of leatherworking expertise.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 border border-burgundy rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-serif text-2xl text-burgundy">02</span>
              </div>
              <h3 className="font-serif text-lg text-white mb-2">Premium Materials</h3>
              <p className="text-sm text-white/60">
                We use only full-grain vegetable-tanned leather, solid brass hardware, and the finest linings.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 border border-burgundy rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-serif text-2xl text-burgundy">03</span>
              </div>
              <h3 className="font-serif text-lg text-white mb-2">Timeless Design</h3>
              <p className="text-sm text-white/60">
                Classic silhouettes that transcend trends — designed for the gentleman who values enduring style.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl text-luxury-black mb-4">Wyoming, USA</h2>
          <p className="text-luxury-black/70 leading-relaxed">
            Our workshop is located in the heart of Wyoming, where wide-open spaces and a tradition
            of quality craftsmanship inspire everything we create. From our headquarters, we ship
            premium leather accessories to discerning gentlemen across the United States.
          </p>
        </div>
      </section>
    </>
  );
}