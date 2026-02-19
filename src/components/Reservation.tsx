import { useState } from "react";
import { RESERVATION } from "../data/siteData";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Reservation() {
  const ref = useScrollReveal();
  const [guests, setGuests] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!date || !time) return;
    setConfirmed(true);
    setTimeout(() => setConfirmed(false), 4000);
  }

  return (
    <section id="reservation" className="relative py-32 overflow-hidden" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-espresso/75 z-10" />
        <img alt={RESERVATION.imageAlt} className="w-full h-full object-cover" src={RESERVATION.image} />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <h2 className="reveal stagger-1 serif-heading text-5xl md:text-7xl text-white font-bold mb-6">{RESERVATION.headline}</h2>
        <p className="reveal stagger-2 text-white/70 text-lg mb-14 max-w-xl mx-auto">{RESERVATION.subtext}</p>

        {/* Booking Form */}
        <form
          onSubmit={handleSubmit}
          className="reveal stagger-3 grid grid-cols-1 md:grid-cols-4 gap-4 items-end max-w-4xl mx-auto"
        >
          {/* Party Size */}
          <div className="text-left">
            <label className="block text-white/50 text-xs font-semibold tracking-widest uppercase mb-2">Guests</label>
            <select value={guests} onChange={(e) => setGuests(e.target.value)} className="booking-field">
              {Array.from({ length: RESERVATION.maxPartySize }, (_, i) => (
                <option key={i + 1} value={String(i + 1)}>
                  {i + 1} {i === 0 ? "Guest" : "Guests"}
                </option>
              ))}
              <option value="9+">9+ Guests</option>
            </select>
          </div>

          {/* Date */}
          <div className="text-left">
            <label className="block text-white/50 text-xs font-semibold tracking-widest uppercase mb-2">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={today}
              required
              className="booking-field"
            />
          </div>

          {/* Time */}
          <div className="text-left">
            <label className="block text-white/50 text-xs font-semibold tracking-widest uppercase mb-2">Time</label>
            <select value={time} onChange={(e) => setTime(e.target.value)} required className="booking-field">
              <option value="" disabled>
                Select time
              </option>
              {RESERVATION.timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              className="w-full bg-primary text-white py-3.5 rounded-lg font-bold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 cursor-pointer"
            >
              {RESERVATION.cta}
            </button>
          </div>
        </form>

        {/* Confirmation Toast */}
        {confirmed && (
          <div className="mt-8 toast-enter">
            <div className="inline-flex items-center gap-3 bg-white/15 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl">
              <span className="material-symbols-outlined text-primary text-2xl">check_circle</span>
              <div className="text-left">
                <p className="font-semibold text-sm">Reservation Confirmed!</p>
                <p className="text-white/60 text-xs">
                  {guests} {Number(guests) === 1 ? "guest" : "guests"} ·{" "}
                  {new Date(date + "T00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} ·{" "}
                  {time}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
