import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data/siteData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-background-light/95 backdrop-blur-sm border-b border-espresso/5 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">restaurant</span>
          <h1
            className={`serif-heading text-2xl font-bold tracking-tight transition-colors duration-300 ${
              scrolled || menuOpen ? "text-espresso" : "text-white"
            }`}
          >
            Ember Kitchen
          </h1>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium hover:text-primary transition-colors duration-300 uppercase tracking-widest ${
                scrolled ? "text-espresso/70" : "text-white/80"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Desktop CTA */}
          <a
            href="#reservation"
            className="hidden md:inline-block bg-primary text-white px-6 py-2.5 rounded font-bold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            Reserve a Table
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`block w-6 h-0.5 rounded-full transition-all duration-300 ${
                scrolled || menuOpen ? "bg-espresso" : "bg-white"
              } ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 rounded-full transition-all duration-300 ${
                scrolled || menuOpen ? "bg-espresso" : "bg-white"
              } ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-0.5 rounded-full transition-all duration-300 ${
                scrolled || menuOpen ? "bg-espresso" : "bg-white"
              } ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-8 pt-4 flex flex-col gap-6 bg-background-light/95 backdrop-blur-sm">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-espresso/80 text-base font-medium uppercase tracking-widest hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservation"
            onClick={() => setMenuOpen(false)}
            className="bg-primary text-white px-6 py-3 rounded font-bold text-sm tracking-widest uppercase text-center hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </nav>
  );
}
