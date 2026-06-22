interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-luxury-black border-b border-silver/10 py-16 md:py-20 text-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl md:text-5xl text-white tracking-wide">{title}</h1>
        {subtitle && (
          <p className="mt-5 text-silver max-w-xl mx-auto text-sm md:text-base">{subtitle}</p>
        )}
        <div className="w-12 h-px bg-burgundy mx-auto mt-8" />
      </div>
    </section>
  );
}