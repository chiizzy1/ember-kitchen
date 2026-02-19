import { GALLERY } from "../data/siteData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Gallery() {
  const ref = useScrollReveal();

  return (
    <section id="gallery" className="py-24 bg-background-light" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 reveal stagger-1">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-4 block">The Experience</span>
          <h2 className="serif-heading text-4xl md:text-6xl font-bold text-espresso mb-6">A Feast for the Senses</h2>
          <div className="gold-divider max-w-xs mx-auto" />
        </div>

        {/* Masonry Grid — CSS Columns */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {GALLERY.map((item, i) => (
            <div
              key={i}
              className={`reveal stagger-${Math.min(i + 2, 7)} group relative overflow-hidden rounded-xl break-inside-avoid`}
            >
              <div className={item.aspect}>
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-espresso/70 via-espresso/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <p className="absolute bottom-0 left-0 right-0 text-white text-sm font-medium px-5 py-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 pointer-events-none">
                {item.alt}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
