import { STORY } from "../data/siteData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function StorySection() {
  const ref = useScrollReveal();

  return (
    <section id="story" className="py-24 bg-background-light" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 reveal stagger-1">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-4 block">{STORY.label}</span>
          <h2 className="serif-heading text-4xl md:text-6xl font-bold text-espresso">{STORY.headline}</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative reveal stagger-2">
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-gold/40" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-gold/40" />
            <img alt={STORY.imageAlt} className="w-full rounded-lg shadow-2xl relative z-10" src={STORY.image} />
          </div>
          <div className="reveal stagger-3">
            {STORY.body.map((p, i) => (
              <p key={i} className="text-espresso/70 leading-relaxed text-lg mb-6">
                {p}
              </p>
            ))}
            <div className="border-t border-gold/30 pt-6 mt-8">
              <p className="serif-heading text-2xl italic text-primary">{STORY.chefSignature}</p>
              <p className="text-sm text-espresso/60 mt-2">
                {STORY.chefName} — {STORY.chefTitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
