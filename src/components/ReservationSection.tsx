import React, { useState } from 'react';
import { Coffee, Gamepad2, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import { ReservationType, ReservationData } from '../types';
import { MoezLogo } from './MoezLogo';

interface ReservationSectionProps {
  onOpenReservation: (type?: ReservationType) => void;
  onSuccess: (msg: string) => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  onOpenReservation,
  onSuccess,
}) => {
  const [activeType, setActiveType] = useState<ReservationType>('table');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<ReservationData>({
    type: 'table',
    name: '',
    phone: '',
    email: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:30',
    guests: 2,
    specialRequests: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const ref = 'MOEZ-' + Math.floor(100000 + Math.random() * 900000);
      setIsSubmitting(false);
      onSuccess(`Reservation request submitted! Ref: ${ref}`);
      setFormData({
        type: 'table',
        name: '',
        phone: '',
        email: '',
        date: new Date().toISOString().split('T')[0],
        time: '19:30',
        guests: 2,
        specialRequests: '',
      });
    }, 1000);
  };

  return (
    <section id="reserve" className="relative py-20 sm:py-28 bg-[#F8F4EE] border-t border-[#C9986E]/20 overflow-hidden">
      
      {/* Background Subtle Watermark */}
      <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 opacity-[0.04] pointer-events-none">
        <MoezLogo size={550} variant="dark" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Experience Pitch */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <div className="flex items-center space-x-3 justify-center lg:justify-start">
              <MoezLogo size={28} variant="dark" />
              <span className="text-xs uppercase tracking-[0.35em] text-[#C9986E] font-semibold font-mono">
                Immediate Reservation
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A2E1F] tracking-tight leading-snug">
              Your Table is Waiting. <br />
              <span className="italic text-[#8A5C3C] font-light">Your Story Begins Tonight.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#2B211B] font-light leading-relaxed">
              Step out of the ordinary. Secure your table, PS5 gaming booth, or private catering session at Hyderabad’s most refined coffee table sanctuary.
            </p>

            <div className="pt-4 space-y-3 hidden sm:block">
              <div className="flex items-center space-x-3 text-xs text-[#2B211B] justify-center lg:justify-start">
                <ShieldCheck className="w-4 h-4 text-[#8A5C3C]" />
                <span>Zero reservation fee • Instant WhatsApp confirmation</span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-[#2B211B] justify-center lg:justify-start">
                <Coffee className="w-4 h-4 text-[#8A5C3C]" />
                <span>Complimentary house-baked cookies with all table bookings</span>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Quick Reservation Bar */}
          <div className="lg:col-span-7">
            <div className="bg-[#F1E8DD] border border-[#C9986E]/30 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
              
              {/* Type Switcher */}
              <div className="grid grid-cols-3 gap-2 p-1.5 bg-[#F8F4EE] rounded-xl border border-[#C9986E]/30">
                <button
                  type="button"
                  onClick={() => {
                    setActiveType('table');
                    setFormData({ ...formData, type: 'table' });
                  }}
                  className={`py-3 px-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeType === 'table'
                      ? 'bg-[#8A5C3C] text-[#F8F4EE] shadow-xs'
                      : 'text-[#4A2E1F] hover:text-[#8A5C3C]'
                  }`}
                >
                  <Coffee className="w-3.5 h-3.5" />
                  <span>Table</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveType('gaming');
                    setFormData({ ...formData, type: 'gaming' });
                  }}
                  className={`py-3 px-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeType === 'gaming'
                      ? 'bg-[#8A5C3C] text-[#F8F4EE] shadow-xs'
                      : 'text-[#4A2E1F] hover:text-[#8A5C3C]'
                  }`}
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  <span>PS5 Booth</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveType('catering');
                    setFormData({ ...formData, type: 'catering' });
                  }}
                  className={`py-3 px-3 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    activeType === 'catering'
                      ? 'bg-[#8A5C3C] text-[#F8F4EE] shadow-xs'
                      : 'text-[#4A2E1F] hover:text-[#8A5C3C]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Event</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#4A2E1F] mb-1.5 uppercase tracking-wider font-mono">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Srikant Verma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#2B211B] placeholder-[#2B211B]/40 focus:outline-none focus:border-[#8A5C3C]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#4A2E1F] mb-1.5 uppercase tracking-wider font-mono">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-xs sm:text-sm text-[#2B211B] placeholder-[#2B211B]/40 focus:outline-none focus:border-[#8A5C3C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#4A2E1F] mb-1.5 uppercase tracking-wider font-mono">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-xl px-3 py-3 text-xs text-[#2B211B] focus:outline-none focus:border-[#8A5C3C]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#4A2E1F] mb-1.5 uppercase tracking-wider font-mono">
                      Time Slot
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-xl px-3 py-3 text-xs text-[#2B211B] focus:outline-none focus:border-[#8A5C3C]"
                    >
                      <option value="16:00">04:00 PM</option>
                      <option value="18:00">06:00 PM</option>
                      <option value="19:30">07:30 PM</option>
                      <option value="21:00">09:00 PM</option>
                      <option value="22:30">10:30 PM</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#4A2E1F] mb-1.5 uppercase tracking-wider font-mono">
                      Party Size
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={25}
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) || 1 })}
                      className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-xl px-3 py-3 text-xs text-[#2B211B] focus:outline-none focus:border-[#8A5C3C]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 bg-[#8A5C3C] hover:bg-[#4A2E1F] text-[#F8F4EE] font-mono font-semibold text-xs uppercase tracking-widest py-4 rounded-full transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Processing Reservation...</span>
                  ) : (
                    <>
                      <span>Instant Book {activeType === 'gaming' ? 'PS5 Booth' : activeType === 'catering' ? 'Catering' : 'Table'}</span>
                      <ArrowRight className="w-4 h-4 ml-1 text-[#C9986E]" />
                    </>
                  )}
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

