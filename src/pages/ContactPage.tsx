import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Instagram, Send, MessageSquare, ChevronDown, CheckCircle2, Car, Wifi, ShieldCheck, Sparkles } from 'lucide-react';

interface ContactPageProps {
  onSuccess: (msg: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    onSuccess("Thank you for reaching out! Our team will get back to you within 24 hours.");
    setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
  };

  const faqs = [
    {
      q: "Do you accept walk-ins or are reservations required?",
      a: "Walk-ins are always welcome! However, for weekend evenings, PS5 VIP lounge booths, or groups larger than 4 people, we highly recommend booking a reservation in advance."
    },
    {
      q: "Is there valet parking available?",
      a: "Yes! We offer complimentary valet parking for all our café guests right at our entrance on Road No. 36, Jubilee Hills."
    },
    {
      q: "Are the board games and chess sets free to play?",
      a: "Yes! All 50+ board games, tournament carrom boards, and rosewood chess sets are completely complimentary with any café order."
    },
    {
      q: "What are the PS5 gaming lounge charges?",
      a: "PS5 gaming stations start at ₹350/hr for up to 2 players (including complimentary saffron chai) and ₹650/hr for private VIP 4-6 player booths with full side-table service."
    },
    {
      q: "Is Moe'Z work-friendly with Wi-Fi and power outlets?",
      a: "Absolutely! We provide 300 Mbps high-speed fiber Wi-Fi and international power sockets at every booth and table."
    },
    {
      q: "Are pets allowed at Moe'Z Café?",
      a: "Pets are warmly welcomed in our outdoor garden patio section! Water bowls and pet treats are available on request."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45 }}
      className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20"
    >
      {/* HEADER BANNER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-[#8A5C3C]/10 border border-[#8A5C3C]/30 px-4 py-1.5 rounded-full">
          <MapPin className="w-3.5 h-3.5 text-[#8A5C3C]" />
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#8A5C3C] font-semibold">
            Visit &amp; Connect With Us
          </span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#4A2E1F] font-semibold">
          Find Your Sanctuary
        </h1>
        <p className="text-sm sm:text-base text-[#4A3428]/80 font-light leading-relaxed">
          Located in the heart of Jubilee Hills, Hyderabad. Have a question, feedback, or special event request? We'd love to hear from you.
        </p>
      </div>

      {/* LOCATION & CONTACT DETAILS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* INFO CARDS */}
        <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
          <div className="bg-[#F8F4EE] p-8 rounded-3xl border border-[#C9986E]/20 space-y-6 shadow-sm">
            <h3 className="font-serif text-2xl font-semibold text-[#4A2E1F] flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-[#8A5C3C]" />
              <span>Location &amp; Contact</span>
            </h3>

            <div className="space-y-4 font-mono text-xs text-[#4A3428]">
              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-[#8A5C3C]/10 rounded-xl flex items-center justify-center shrink-0 text-[#8A5C3C]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#4A2E1F] uppercase tracking-wider mb-0.5">Address</h4>
                  <p className="font-light leading-relaxed">Road No. 36, Beside Metro Pillar 1640, Jubilee Hills, Hyderabad, Telangana 500033</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-[#8A5C3C]/10 rounded-xl flex items-center justify-center shrink-0 text-[#8A5C3C]">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#4A2E1F] uppercase tracking-wider mb-0.5">Phone &amp; WhatsApp</h4>
                  <p className="font-light">+91 98765 43210 / +91 40 2355 8899</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-[#8A5C3C]/10 rounded-xl flex items-center justify-center shrink-0 text-[#8A5C3C]">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#4A2E1F] uppercase tracking-wider mb-0.5">Email</h4>
                  <p className="font-light">hello@moezcafe.com / events@moezcafe.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="w-9 h-9 bg-[#8A5C3C]/10 rounded-xl flex items-center justify-center shrink-0 text-[#8A5C3C]">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-[#4A2E1F] uppercase tracking-wider mb-0.5">Social Media</h4>
                  <p className="font-light">@moezcafe.hyd (Instagram / Facebook)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#2B211B] text-[#F8F4EE] p-8 rounded-3xl border border-[#C9986E]/30 space-y-4 shadow-md">
            <div className="flex items-center space-x-2 text-[#C9986E]">
              <Clock className="w-5 h-5" />
              <h3 className="font-serif text-xl font-semibold text-[#F8F4EE]">Operating Hours</h3>
            </div>
            <div className="space-y-2 text-xs font-mono text-[#F8F4EE]/80">
              <div className="flex justify-between py-1 border-b border-[#382B24]">
                <span>Monday – Thursday</span>
                <span className="text-[#C9986E]">11:00 AM – 12:30 AM</span>
              </div>
              <div className="flex justify-between py-1 border-b border-[#382B24]">
                <span>Friday – Sunday</span>
                <span className="text-[#C9986E]">11:00 AM – 1:30 AM</span>
              </div>
            </div>
            <p className="text-[11px] font-mono text-[#C9986E] italic">Complimentary Valet Parking Available</p>
          </div>
        </div>

        {/* GOOGLE MAP & VISUAL PREVIEW */}
        <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#C9986E]/20 shadow-md relative min-h-[380px] bg-[#2B211B]">
          <iframe
            title="Moe'Z Cafe Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.827289569736!2d78.40182431487677!3d17.430032988052103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91316b206ad7%3A0x6b772412e8b27351!2sRoad%20No.%2036%2C%20Jubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1689241029482!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '400px' }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="filter grayscale contrast-125 opacity-90"
          />
        </div>
      </div>

      {/* CONTACT FORM */}
      <section className="bg-[#F1E8DD] rounded-3xl p-8 sm:p-12 border border-[#C9986E]/20 space-y-8">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Message Us</span>
          <h2 className="font-serif text-3xl font-semibold text-[#4A2E1F]">Send a Note to Our Concierge</h2>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#4A2E1F] uppercase tracking-wider mb-1 font-bold">Name *</label>
              <input
                type="text"
                required
                placeholder="Your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#4A2E1F] focus:outline-none focus:border-[#8A5C3C]"
              />
            </div>
            <div>
              <label className="block text-[#4A2E1F] uppercase tracking-wider mb-1 font-bold">Email *</label>
              <input
                type="email"
                required
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#4A2E1F] focus:outline-none focus:border-[#8A5C3C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[#4A2E1F] uppercase tracking-wider mb-1 font-bold">Subject</label>
            <input
              type="text"
              placeholder="e.g. Feedback, Table Enquiry, Collaboration"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#4A2E1F] focus:outline-none focus:border-[#8A5C3C]"
            />
          </div>

          <div>
            <label className="block text-[#4A2E1F] uppercase tracking-wider mb-1 font-bold">Message *</label>
            <textarea
              rows={4}
              required
              placeholder="How can we help you today?"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-xl px-4 py-3 text-[#4A2E1F] focus:outline-none focus:border-[#8A5C3C]"
            />
          </div>

          <div className="text-center pt-2">
            <button
              type="submit"
              className="bg-[#4A2E1F] hover:bg-[#8A5C3C] text-[#F8F4EE] px-8 py-3.5 rounded-full text-xs font-mono uppercase tracking-widest font-semibold transition-all shadow-md inline-flex items-center space-x-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </div>
        </form>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.3em] text-[#8A5C3C]">Help &amp; Info</span>
          <h2 className="font-serif text-3xl font-semibold text-[#4A2E1F]">Frequently Asked Questions</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-[#F8F4EE] rounded-2xl border border-[#C9986E]/20 overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left font-serif text-base font-semibold text-[#4A2E1F] flex items-center justify-between cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#8A5C3C] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs font-mono text-[#4A3428]/80 leading-relaxed border-t border-[#F1E8DD] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
};
