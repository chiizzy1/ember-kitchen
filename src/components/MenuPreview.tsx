import { SIGNATURE_DISHES } from "../data/siteData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function MenuPreview() {
  const ref = useScrollReveal();

  return (
    <section id="menu" className="py-24 bg-linen" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 reveal stagger-1">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-4 block">Our Specialties</span>
          <h2 className="serif-heading text-4xl md:text-6xl font-bold text-espresso mb-6">Signature Dishes</h2>
          <div className="gold-divider max-w-xs mx-auto" />
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {SIGNATURE_DISHES.map((dish, i) => (
            <div
              key={dish.name}
              className={`reveal stagger-${i + 2} group bg-background-light p-4 rounded-xl shadow-sm hover:shadow-xl transition-shadow`}
            >
              <div className="overflow-hidden rounded-lg mb-4 aspect-[4/3]">
                <img
                  alt={dish.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={dish.image}
                />
              </div>
              <h3 className="serif-heading text-xl font-bold mb-2">{dish.name}</h3>
              <p className="text-espresso/60 text-sm mb-3">{dish.description}</p>
              <div className="gold-divider my-3" />
              <p className="text-primary font-bold text-lg">{dish.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
