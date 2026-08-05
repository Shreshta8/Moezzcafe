import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Users, Coffee, Gamepad2, Briefcase, PartyPopper, CheckCircle2, Sparkles, Send, ShieldCheck } from 'lucide-react';
import { ReservationType } from '../types';

interface ReservePageProps {
  initialType?: ReservationType;
  onSuccess: (msg: string) => void;
}

export const ReservePage: React.FC<ReservePageProps> = ({ initialType = 'table', onSuccess }) => {
  const [resType, setResType] = useState<ReservationType>(initialType);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '19:00',
    guests: '2',
    gamingType: 'PS5 VIP Lounge',
    specialRequests: '',
    preorderChai: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) return;

    const summaryMsg = `Reservation Confirmed for ${formData.name}! Date: ${formData.date} at ${formData.time} for ${formData.guests} guests (${resType.toUpperCase()}). Confirmation code sent to ${formData.phone}.`;
    onSuccess(summaryMsg);

    setFormData({
      name: '',
      phone: '',
      email: '',
      date: '',
      time: '19:00',
      guests: '2',
      gamingType: 'PS5 VIP Lounge',
      specialRequests: '',
      preorderChai: true
    });
  };

  const types = [
    { id: 'table', label: 'Dining Table', icon: Coffee, desc: 'Casual coffee, chai, and food seating' },
    { id: 'gaming', label: 'PS5 & Gaming', icon: Gamepad2, desc: 'Private 4K OLED gaming booth' },
    { id: 'work', label: 'Remote Work Booth', icon: Briefcase, desc: 'Quiet workstation with power & 300Mbps Wi-Fi' },
    { id: 'event', label: 'Private Event', icon: PartyPopper, desc: 'Birthday party, corporate buyout, catering' },
  ];

  const timeSlots = [
    "11:30 AM", "12:30 PM", "01:30 PM", "03:00 PM", "04:30 PM",
    "06:00 PM", "07:30 PM", "09:00 PM", "10:30 PM", "12:00 AM (Late)"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45 }}
      className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12"
    >
      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-[#8A5C3C]/10 border border-[#8A5C3C]/30 px-4 py-1.5 rounded-full">
          <Calendar className="w-3.5 h-3.5 text-[#8A5C3C]" />
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold">
            Instant Table &amp; Booth Reservation
          </span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#4A2E1F] font-semibold">
          Reserve Your Spot
        </h1>
        <p className="text-xs sm:text-sm text-[#4A3428]/80 font-light leading-relaxed">
          Select your experience type below to guarantee instant seating at Moe'Z Café, Jubilee Hills.
        </p>
      </div>

      {/* TYPE SELECTOR TABS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {types.map((t) => {
          const Icon = t.icon;
          const isActive = resType === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setResType(t.id as ReservationType)}
              className={`p-5 rounded-2xl border transition-all text-left flex flex-col justify-between cursor-pointer ${
                isActive
                  ? 'bg-[#4A2E1F] text-[#F8F4EE] border-[#C9986E] shadow-md scale-102'
                  : 'bg-[#F8F4EE] text-[#4A2E1F] border-[#C9986E]/20 hover:border-[#8A5C3C]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  isActive ? 'bg-[#8A5C3C] text-[#F8F4EE]' : 'bg-[#8A5C3C]/10 text-[#8A5C3C]'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                {isActive && <Sparkles className="w-4 h-4 text-[#C9986E]" />}
              </div>
              <div>
                <h3 className="font-serif text-sm font-semibold">{t.label}</h3>
                <p className={`text-[10px] font-mono mt-1 ${isActive ? 'text-[#F8F4EE]/80' : 'text-[#4A3428]/70'}`}>
                  {t.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* RESERVATION FORM CARD */}
      <div className="bg-[#2B211B] text-[#F8F4EE] rounded-3xl p-8 sm:p-12 border border-[#C9986E]/30 shadow-xl space-y-8">
        <div className="border-b border-[#382B24] pb-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#C9986E]">Selected Experience</span>
            <h2 className="font-serif text-2xl font-semibold capitalize text-[#F8F4EE]">{resType} Reservation</h2>
          </div>
          <div className="bg-[#8A5C3C]/30 text-[#C9986E] px-3 py-1 rounded-full text-xs font-mono border border-[#C9986E]/20">
            Jubilee Hills Branch
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 font-mono text-xs">
          {/* PERSONAL DETAILS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-[#C9986E] uppercase tracking-widest mb-2 font-bold">Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Ananya Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
              />
            </div>

            <div>
              <label className="block text-[#C9986E] uppercase tracking-widest mb-2 font-bold">Phone Number *</label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-[#C9986E] uppercase tracking-widest mb-2 font-bold">Date *</label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
              />
            </div>

            <div>
              <label className="block text-[#C9986E] uppercase tracking-widest mb-2 font-bold">Preferred Time *</label>
              <select
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
              >
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[#C9986E] uppercase tracking-widest mb-2 font-bold">Guest Count</label>
              <select
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
              >
                <option value="1 Guest">1 Guest</option>
                <option value="2 Guests">2 Guests</option>
                <option value="3 Guests">3 Guests</option>
                <option value="4 Guests">4 Guests</option>
                <option value="5-8 Guests (Group)">5 - 8 Guests (Group)</option>
                <option value="8+ Large Party">8+ Large Party</option>
              </select>
            </div>
          </div>

          {/* GAMING SPECIFIC SELECTION */}
          {resType === 'gaming' && (
            <div>
              <label className="block text-[#C9986E] uppercase tracking-widest mb-2 font-bold">Gaming Station Preference</label>
              <select
                value={formData.gamingType}
                onChange={(e) => setFormData({ ...formData, gamingType: e.target.value })}
                className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
              >
                <option value="PS5 VIP 4K OLED Lounge">PS5 VIP 4K OLED Booth (4-6 Players)</option>
                <option value="PS5 Duo Gaming Station">PS5 Duo Gaming Station (2 Players)</option>
                <option value="Grandmaster Rosewood Chess Nook">Grandmaster Rosewood Chess Table</option>
                <option value="Tournament Carrom Board">Tournament Carrom Board</option>
              </select>
            </div>
          )}

          {/* PREORDER OPTION */}
          <div className="bg-[#382B24] p-4 rounded-xl border border-[#C9986E]/20 flex items-center justify-between">
            <div className="space-y-0.5">
              <h4 className="font-serif text-sm font-semibold text-[#F8F4EE]">Pre-order Welcome Saffron Kulhad Chai</h4>
              <p className="text-[10px] text-[#F8F4EE]/70 font-mono">Steaming hot saffron chai served immediately upon your arrival.</p>
            </div>
            <input
              type="checkbox"
              checked={formData.preorderChai}
              onChange={(e) => setFormData({ ...formData, preorderChai: e.target.checked })}
              className="w-5 h-5 accent-[#8A5C3C] cursor-pointer"
            />
          </div>

          {/* SPECIAL REQUESTS */}
          <div>
            <label className="block text-[#C9986E] uppercase tracking-widest mb-2 font-bold">Special Requests / Seating Preference</label>
            <textarea
              rows={3}
              placeholder="e.g. Window booth, quiet corner for studying, anniversary setup..."
              value={formData.specialRequests}
              onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
              className="w-full bg-[#382B24] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#F8F4EE] focus:outline-none focus:border-[#C9986E]"
            />
          </div>

          <div className="pt-4 text-center">
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#8A5C3C] hover:bg-[#C9986E] text-[#F8F4EE] px-12 py-4 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all shadow-lg inline-flex items-center justify-center space-x-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Confirm Reservation</span>
            </button>
            <p className="text-[10px] font-mono text-[#F8F4EE]/60 mt-3 flex items-center justify-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C9986E]" />
              <span>No pre-payment required. Cancellation is free anytime up to 1 hour prior.</span>
            </p>
          </div>
        </form>
      </div>
    </motion.div>
  );
};
