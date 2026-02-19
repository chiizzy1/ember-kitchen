import { CHEF_QUOTE } from "../data/siteData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function ChefQuote() {
  const ref = useScrollReveal();

  return (
    <section className="py-24 bg-linen" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <div className="reveal stagger-1">
          <div className="w-24 h-24 mx-auto mb-8 rounded-full overflow-hidden border-2 border-gold/40">
            <img alt={CHEF_QUOTE.imageAlt} className="w-full h-full object-cover" src={CHEF_QUOTE.image} />
          </div>
        </div>
        <blockquote className="reveal stagger-2 serif-heading text-3xl md:text-4xl italic font-medium leading-snug text-espresso/90 mb-8">
          {CHEF_QUOTE.text}
        </blockquote>
        <p className="reveal stagger-3 text-primary font-semibold tracking-widest uppercase text-sm">{CHEF_QUOTE.attribution}</p>
      </div>
    </section>
  );
}
