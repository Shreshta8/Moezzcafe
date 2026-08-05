import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Users, Gamepad2, Sparkles, CheckCircle, Coffee, ShieldCheck } from 'lucide-react';
import { ReservationType, ReservationData } from '../../types';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: ReservationType;
  onSuccess: (msg: string) => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  initialType = 'table',
  onSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<ReservationType>(initialType);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const [formData, setFormData] = useState<ReservationData>({
    type: initialType,
    name: '',
    email: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    guests: 2,
    specialRequests: '',
    gamingStation: 'PS5 VIP Lounge',
    cateringType: 'Birthday Party',
  });

  useEffect(() => {
    setActiveTab(initialType);
    setFormData((prev) => ({ ...prev, type: initialType }));
    setIsConfirmed(false);
  }, [initialType, isOpen]);

  const handleTabChange = (type: ReservationType) => {
    setActiveTab(type);
    setFormData((prev) => ({ ...prev, type }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const ref = 'MOEZ-' + Math.floor(100000 + Math.random() * 900000);
      setBookingRef(ref);
      setIsSubmitting(false);
      setIsConfirmed(true);
      onSuccess(`Reservation confirmed! Ref code: ${ref}`);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#4B352A]/40 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl max-h-[90dvh] bg-[#F8F4EE] border border-[#E9DDCF] rounded-3xl shadow-2xl flex flex-col overflow-y-auto my-auto z-10"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#E9DDCF] bg-[#F5EFE7]">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#B68B5A] font-semibold">
                Moe'Z Sanctuary Experience
              </span>
              <h3 className="font-serif text-2xl text-[#4B352A] font-semibold mt-0.5">
                {isConfirmed ? "Reservation Confirmed" : "Book Your Experience"}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-[#8B6B52] hover:text-[#4B352A] bg-[#E9DDCF]/40 rounded-full hover:bg-[#E9DDCF] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!isConfirmed ? (
            <div className="p-6 sm:p-8">
              {/* Type Switcher */}
              <div className="grid grid-cols-3 gap-2 p-1.5 bg-[#F5EFE7] rounded-2xl border border-[#E9DDCF] mb-6">
                <button
                  type="button"
                  onClick={() => handleTabChange('table')}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                    activeTab === 'table'
                      ? 'bg-[#B68B5A] text-[#F8F4EE] shadow-sm font-semibold'
                      : 'text-[#8B6B52] hover:text-[#4B352A]'
                  }`}
                >
                  <Coffee className="w-4 h-4 hidden sm:inline" />
                  <span>Reserve Table</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTabChange('gaming')}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                    activeTab === 'gaming'
                      ? 'bg-[#B68B5A] text-[#F8F4EE] shadow-sm font-semibold'
                      : 'text-[#8B6B52] hover:text-[#4B352A]'
                  }`}
                >
                  <Gamepad2 className="w-4 h-4 hidden sm:inline" />
                  <span>PS5 Lounge</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTabChange('catering')}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center justify-center space-x-2 ${
                    activeTab === 'catering'
                      ? 'bg-[#B68B5A] text-[#F8F4EE] shadow-sm font-semibold'
                      : 'text-[#8B6B52] hover:text-[#4B352A]'
                  }`}
                >
                  <Sparkles className="w-4 h-4 hidden sm:inline" />
                  <span>Private Event</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Personal Info Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#8B6B52] mb-1.5 uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Zaid Khan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#F5EFE7] border border-[#E9DDCF] rounded-xl px-4 py-3 text-sm text-[#4B352A] placeholder-[#8B6B52]/60 focus:outline-none focus:border-[#B68B5A] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#8B6B52] mb-1.5 uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#F5EFE7] border border-[#E9DDCF] rounded-xl px-4 py-3 text-sm text-[#4B352A] placeholder-[#8B6B52]/60 focus:outline-none focus:border-[#B68B5A] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#8B6B52] mb-1.5 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="zaid@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#F5EFE7] border border-[#E9DDCF] rounded-xl px-4 py-3 text-sm text-[#4B352A] placeholder-[#8B6B52]/60 focus:outline-none focus:border-[#B68B5A] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#8B6B52] mb-1.5 uppercase tracking-wider">
                      {activeTab === 'gaming' ? 'Gaming Station Type' : activeTab === 'catering' ? 'Event Category' : 'Guests Count'}
                    </label>
                    {activeTab === 'gaming' ? (
                      <select
                        value={formData.gamingStation}
                        onChange={(e) => setFormData({ ...formData, gamingStation: e.target.value as any })}
                        className="w-full bg-[#F5EFE7] border border-[#E9DDCF] rounded-xl px-4 py-3 text-sm text-[#4B352A] focus:outline-none focus:border-[#B68B5A] transition-colors"
                      >
                        <option value="PS5 VIP Lounge">PS5 VIP Soundproof Lounge (4K OLED)</option>
                        <option value="PS5 Standard">PS5 Standard Station</option>
                        <option value="Chess Nook">Grandmaster Chess Nook</option>
                        <option value="Carrom / Board Game">Carrom & Board Game Table</option>
                      </select>
                    ) : activeTab === 'catering' ? (
                      <select
                        value={formData.cateringType}
                        onChange={(e) => setFormData({ ...formData, cateringType: e.target.value as any })}
                        className="w-full bg-[#F5EFE7] border border-[#E9DDCF] rounded-xl px-4 py-3 text-sm text-[#4B352A] focus:outline-none focus:border-[#B68B5A] transition-colors"
                      >
                        <option value="Birthday Party">Birthday Party & PS5 Bash</option>
                        <option value="Corporate Team Event">Corporate Team Outing</option>
                        <option value="Private Celebration">Private Lounge Buyout</option>
                        <option value="Custom Gathering">Custom Group Evening</option>
                      </select>
                    ) : (
                      <div className="flex items-center space-x-3 bg-[#F5EFE7] border border-[#E9DDCF] rounded-xl px-4 py-2.5">
                        <Users className="w-4 h-4 text-[#B68B5A]" />
                        <input
                          type="number"
                          min={1}
                          max={20}
                          value={formData.guests}
                          onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) || 1 })}
                          className="w-full bg-transparent text-sm text-[#4B352A] focus:outline-none"
                        />
                        <span className="text-xs text-[#8B6B52]">Guests</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Date & Time Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#8B6B52] mb-1.5 uppercase tracking-wider">
                      Date *
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full bg-[#F5EFE7] border border-[#E9DDCF] rounded-xl px-4 py-3 text-sm text-[#4B352A] focus:outline-none focus:border-[#B68B5A] transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#8B6B52] mb-1.5 uppercase tracking-wider">
                      Time Slot *
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-[#F5EFE7] border border-[#E9DDCF] rounded-xl px-4 py-3 text-sm text-[#4B352A] focus:outline-none focus:border-[#B68B5A] transition-colors"
                    >
                      <option value="12:00">12:00 PM (Afternoon)</option>
                      <option value="14:00">02:00 PM (Afternoon)</option>
                      <option value="16:00">04:00 PM (Chai Hour)</option>
                      <option value="18:00">06:00 PM (Sunset Chill)</option>
                      <option value="19:30">07:30 PM (Prime Evening)</option>
                      <option value="21:00">09:00 PM (Late Night Vibe)</option>
                      <option value="22:30">10:30 PM (Midnight Session)</option>
                    </select>
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-xs font-medium text-[#8B6B52] mb-1.5 uppercase tracking-wider">
                    Special Notes / Favorite Games / Dietary Preferences
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Celebrating a birthday, request for quiet corner booth, specific PS5 title preference..."
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    className="w-full bg-[#F5EFE7] border border-[#E9DDCF] rounded-xl px-4 py-2.5 text-sm text-[#4B352A] placeholder-[#8B6B52]/60 focus:outline-none focus:border-[#B68B5A] transition-colors resize-none"
                  />
                </div>

                {/* Assurance */}
                <div className="flex items-center space-x-2 text-xs text-[#8B6B52] pt-1">
                  <ShieldCheck className="w-4 h-4 text-[#B68B5A]" />
                  <span>Instant SMS & WhatsApp confirmation. Zero booking fees.</span>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-2 bg-[#B68B5A] text-[#F8F4EE] font-semibold text-sm py-3.5 px-6 rounded-full hover:bg-[#a27848] transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Securing Your Reservation...</span>
                  ) : (
                    <>
                      <span>Confirm {activeTab === 'gaming' ? 'PS5 Lounge Session' : activeTab === 'catering' ? 'Event Enquiry' : 'Table Reservation'}</span>
                      <Sparkles className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>
              </form>
            </div>
          ) : (
            /* Confirmation State */
            <div className="p-8 text-center space-y-6">
              <div className="w-16 h-16 bg-[#B68B5A]/15 border border-[#B68B5A]/40 rounded-full flex items-center justify-center mx-auto text-[#B68B5A]">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-[#B68B5A] font-semibold">
                  Moe'Z Sanctuary Reserved
                </span>
                <h4 className="font-serif text-3xl text-[#4B352A] mt-1 font-semibold">
                  We Look Forward to Hosting You
                </h4>
                <p className="text-sm text-[#8B6B52] mt-2 max-w-md mx-auto leading-relaxed">
                  Your reservation request has been confirmed. A confirmation message has been dispatched to <span className="text-[#4B352A] font-medium">{formData.phone}</span>.
                </p>
              </div>

              <div className="bg-[#F5EFE7] border border-[#E9DDCF] p-5 rounded-2xl max-w-md mx-auto text-left space-y-3">
                <div className="flex justify-between items-center border-b border-[#E9DDCF] pb-2.5">
                  <span className="text-xs text-[#8B6B52]">Booking Reference</span>
                  <span className="text-sm font-mono text-[#B68B5A] font-bold">{bookingRef}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#8B6B52]">Guest Name</span>
                  <span className="text-[#4B352A] font-medium">{formData.name}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#8B6B52]">Date & Time</span>
                  <span className="text-[#4B352A] font-medium">{formData.date} at {formData.time}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[#8B6B52]">Reservation Type</span>
                  <span className="text-[#B68B5A] font-medium capitalize">{formData.type}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="bg-[#E9DDCF] text-[#4B352A] text-sm py-3 px-8 rounded-full hover:bg-[#D8C4AE] transition-colors font-medium"
              >
                Back to Moe'Z Experience
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
