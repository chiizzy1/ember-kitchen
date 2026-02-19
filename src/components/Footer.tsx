import { FOOTER } from "../data/siteData";

export default function Footer() {
  return (
    <footer className="bg-espresso text-white/70 pt-20 pb-10 relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 select-none pointer-events-none">
        <span className="serif-heading text-[18vw] text-white/[0.03] font-black whitespace-nowrap leading-none">
          EMBER KITCHEN
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">restaurant</span>
              <h3 className="serif-heading text-2xl font-bold text-white">Ember Kitchen</h3>
            </div>
            <p className="text-sm leading-relaxed mb-6">{FOOTER.tagline}</p>
            <div className="flex gap-4">
              <a className="hover:text-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-xl">public</span>
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-xl">camera</span>
              </a>
              <a className="hover:text-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-xl">alternate_email</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-sm font-light">
              {FOOTER.quickLinks.map((link) => (
                <li key={link.label}>
                  <a className="hover:text-primary transition-colors" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Location</h4>
            <ul className="flex flex-col gap-4 text-sm font-light">
              <li className="flex items-start gap-2">
                <span className="material-symbols-outlined text-primary text-sm mt-1">location_on</span>
                <span>
                  {FOOTER.location.street}
                  <br />
                  {FOOTER.location.city}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-sm">call</span>
                <span>{FOOTER.phone}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Hours</h4>
            <ul className="flex flex-col gap-4 text-sm font-light">
              {FOOTER.hours.map((slot) => (
                <li key={slot.days} className="flex justify-between">
                  <span>{slot.days}</span>
                  <span className="text-white/90">{slot.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light tracking-widest uppercase">
          <p>© 2024 Ember Kitchen. All rights reserved.</p>
          <div className="flex gap-8">
            <a className="hover:text-white transition-colors" href="#">
              Privacy Policy
            </a>
            <a className="hover:text-white transition-colors" href="#">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
