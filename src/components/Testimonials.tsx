import { TESTIMONIALS } from "../data/siteData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Testimonials() {
  const ref = useScrollReveal();

  return (
    <section className="py-24 bg-linen" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 reveal stagger-1">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Hear What Our Guests Say</span>
          <h2 className="serif-heading text-4xl md:text-6xl font-bold text-espresso mb-6">Moments Worth Sharing</h2>
          <div className="gold-divider max-w-xs mx-auto" />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={`reveal stagger-${i + 2} bg-background-light rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300`}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.stars }, (_, j) => (
                  <span
                    key={j}
                    className="material-symbols-outlined text-primary text-xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="serif-heading text-xl md:text-2xl italic font-medium leading-relaxed text-espresso/85 mb-8">
                "{t.text}"
              </blockquote>

              {/* Attribution */}
              <div className="border-t border-espresso/10 pt-6">
                <p className="font-semibold text-espresso text-sm">{t.author}</p>
                <p className="text-espresso/50 text-xs mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
