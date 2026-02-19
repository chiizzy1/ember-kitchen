import { HERO } from "../data/siteData";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img alt={HERO.imageAlt} className="w-full h-full object-cover" src={HERO.image} />
      </div>
      <div className="relative z-20 text-center px-6">
        <span className="hero-anim hero-anim-1 text-primary font-bold tracking-[0.3em] uppercase text-sm mb-6 block">
          {HERO.badge}
        </span>
        <h1 className="hero-anim hero-anim-2 serif-heading text-6xl md:text-8xl text-white font-bold leading-tight mb-8">
          {HERO.headline}
        </h1>
        <p className="hero-anim hero-anim-3 text-white/90 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-10">
          {HERO.subtext}
        </p>
        <a
          href="#reservation"
          className="hero-anim hero-anim-4 inline-block bg-primary text-white px-10 py-4 rounded-lg font-bold text-base tracking-widest uppercase hover:scale-105 transition-transform"
        >
          {HERO.cta}
        </a>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <span className="material-symbols-outlined text-white/50 text-3xl">keyboard_double_arrow_down</span>
      </div>
    </section>
  );
}
