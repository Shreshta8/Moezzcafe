import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Sparkles, Users, PartyPopper, Briefcase, GraduationCap, Calendar, CheckCircle2, Star, Send, ArrowRight, Coffee, Utensils } from 'lucide-react';
import { CATERING_PACKAGES, TESTIMONIALS, HERO_ASSETS } from '../data/mockData';

interface CateringPageProps {
  onSuccess: (msg: string) => void;
}

export const CateringPage: React.FC<CateringPageProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Birthday Party',
    guestCount: '25',
    date: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    onSuccess(`Catering Enquiry Sent! Our event concierge will call ${formData.phone} shortly.`);
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: 'Birthday Party',
      guestCount: '25',
      date: '',
      notes: ''
    });
  };

  const eventTypes = [
    {
      title: "Birthday Parties",
      icon: PartyPopper,
      desc: "Custom dessert bars, PS5 tournaments for guests, and live saffron chai samovars. Memory-making guaranteed.",
      badge: "Most Popular"
    },
    {
      title: "Corporate Team Mixers",
      icon: Briefcase,
      desc: "Team unwind sessions, specialty pour-over coffee bars, gourmet finger food, and icebreaker board games.",
      badge: "Professional"
    },
    {
      title: "Private Celebrations",
      icon: Sparkles,
      desc: "Full venue buyouts for anniversaries, private screening nights, and intimate family gatherings.",
      badge: "Bespoke"
    },
    {
      title: "College & Student Events",
      icon: GraduationCap,
      desc: "High-energy gaming championships, budget-friendly packages, and endless loaded nachos & cold coffee.",
      badge: "High Energy"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45 }}
      className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-24"
    >
      {/* HERO SECTION */}
      <section className="relative rounded-3xl overflow-hidden bg-[#2B211B] text-[#F8F4EE] py-20 px-6 sm:px-12 lg:px-16 shadow-2xl border border-[#C9986E]/20">
        <div className="absolute inset-0 z-0 opacity-30">
          <img src={HERO_ASSETS.aboutInterior} alt="Catering Event" className="w-full h-full object-cover filter brightness-75 scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2B211B] via-[#2B211B]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center space-x-2 bg-[#8A5C3C]/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#C9986E]/40">
            <Sparkles className="w-3.5 h-3.5 text-[#F8F4EE]" />
            <span className="text-[11px] font-mono uppercase tracking-widest font-semibold text-[#F8F4EE]">
              Bespoke Events &amp; Buyouts
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-tight">
            Luxury Catering &amp; <br />
            <span className="italic text-[#C9986E]">Sanctuary Buyouts</span>
          </h1>

          <p className="text-sm sm:text-base text-[#F8F4EE]/80 font-light leading-relaxed">
            Bring the warmth of Moe'Z Café to your milestone celebration or corporate event. From live saffron chai bars and PS5 tournaments to gourmet brioche slider spreads.
          </p>

          <div className="pt-2">
            <a
              href="#catering-form"
              className="bg-[#8A5C3C] hover:bg-[#C9986E] text-[#F8F4EE] px-8 py-3.5 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all shadow-lg inline-flex items-center space-x-2"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* EVENT TYPES GRID */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Tailored Offerings</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold">Events We Host &amp; Cater</h2>
          <p className="text-sm text-[#4A3428]/80 font-light">Custom tailored for any group size or occasion.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {eventTypes.map((evt, idx) => {
            const Icon = evt.icon;
            return (
              <div key={idx} className="bg-[#F8F4EE] p-8 rounded-3xl border border-[#C9986E]/20 space-y-4 shadow-sm hover:border-[#8A5C3C] transition-colors flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 bg-[#8A5C3C]/10 text-[#8A5C3C] rounded-2xl flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="bg-[#F1E8DD] text-[#8A5C3C] text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full font-semibold border border-[#C9986E]/20">
                      {evt.badge}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#4A2E1F]">{evt.title}</h3>
                  <p className="text-xs text-[#4A3428]/80 font-light leading-relaxed">{evt.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CATERING FOOD PACKAGES */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Curated Menus</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#4A2E1F] font-semibold">Popular Catering Packages</h2>
          <p className="text-sm text-[#4A3428]/80 font-light">All packages include live beverage stations and dedicated event staff.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CATERING_PACKAGES.map((pkg) => (
            <div key={pkg.id} className="bg-[#F8F4EE] rounded-3xl overflow-hidden border border-[#C9986E]/20 shadow-sm flex flex-col justify-between">
              <div className="h-48 overflow-hidden relative">
                <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-[#2B211B]/85 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-mono font-bold text-[#C9986E]">
                  {pkg.pricePerPerson}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A5C3C]">{pkg.guestRange}</span>
                  <h3 className="font-serif text-xl font-semibold text-[#4A2E1F]">{pkg.name}</h3>
                  <p className="text-xs text-[#4A3428]/80 font-light italic">{pkg.tagline}</p>

                  <ul className="space-y-2 pt-2 text-xs font-mono text-[#4A2E1F]">
                    {pkg.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8A5C3C] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#F1E8DD]">
                  <a
                    href="#catering-form"
                    className="w-full block text-center py-3 bg-[#4A2E1F] text-[#F8F4EE] rounded-full text-xs font-mono uppercase tracking-widest font-semibold hover:bg-[#8A5C3C] transition-colors"
                  >
                    Select This Package
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EVENT TESTIMONIALS */}
      <section className="bg-[#F1E8DD] rounded-3xl p-8 sm:p-12 border border-[#C9986E]/20 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Client Reviews</span>
          <h2 className="font-serif text-3xl font-semibold text-[#4A2E1F]">What Event Hosts Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-[#F8F4EE] p-6 rounded-2xl border border-[#C9986E]/20 space-y-4 shadow-xs">
              <div className="flex items-center space-x-1 text-[#C9986E]">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-xs text-[#4A3428]/90 italic font-serif leading-relaxed">"{t.quote}"</p>
              <div className="pt-2 border-t border-[#F1E8DD] flex items-center space-x-3">
                <img src={t.avatar} alt={t.author} className="w-9 h-9 rounded-full object-cover border border-[#C9986E]/30" />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-[#4A2E1F]">{t.author}</h4>
                  <span className="text-[10px] font-mono text-[#8A5C3C]">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATERING INQUIRY FORM */}
      <section id="catering-form" className="bg-[#2B211B] text-[#F8F4EE] rounded-3xl p-8 sm:p-12 border border-[#C9986E]/30 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#C9986E]">Direct Booking</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Book Your Event Consultation</h2>
          <p className="text-sm text-[#F8F4EE]/70 font-light">
            Fill out the details below and our event manager will tailor a custom menu and pricing package.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs">
          <div>
            <label className="block text-[#C9986E] uppercase tracking-widest mb-2">Your Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Vikramaditya K."
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
            />
          </div>

          <div>
            <label className="block text-[#C9986E] uppercase tracking-widest mb-2">Phone Number *</label>
            <input
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
            />
          </div>

          <div>
            <label className="block text-[#C9986E] uppercase tracking-widest mb-2">Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
            />
          </div>

          <div>
            <label className="block text-[#C9986E] uppercase tracking-widest mb-2">Event Type</label>
            <select
              value={formData.eventType}
              onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
              className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
            >
              <option value="Birthday Party">Birthday Party</option>
              <option value="Corporate Team Event">Corporate Team Event</option>
              <option value="Private Buyout">Private Venue Buyout</option>
              <option value="College Gathering">College &amp; Student Event</option>
            </select>
          </div>

          <div>
            <label className="block text-[#C9986E] uppercase tracking-widest mb-2">Estimated Guest Count</label>
            <select
              value={formData.guestCount}
              onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
              className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
            >
              <option value="10-20 Guests">10 - 20 Guests</option>
              <option value="20-35 Guests">20 - 35 Guests</option>
              <option value="35-50 Guests">35 - 50 Guests</option>
              <option value="50+ Full Buyout">50+ Full Venue Buyout</option>
            </select>
          </div>

          <div>
            <label className="block text-[#C9986E] uppercase tracking-widest mb-2">Preferred Event Date</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[#C9986E] uppercase tracking-widest mb-2">Special Requests &amp; Food Preferences</label>
            <textarea
              rows={3}
              placeholder="Tell us about special dietary needs, preferred PS5 games, or live chai station setup..."
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
            />
          </div>

          <div className="sm:col-span-2 text-center pt-2">
            <button
              type="submit"
              className="bg-[#8A5C3C] hover:bg-[#C9986E] text-[#F8F4EE] px-10 py-4 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all shadow-lg inline-flex items-center space-x-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Submit Catering Request</span>
            </button>
          </div>
        </form>
      </section>

    </motion.div>
  );
};
