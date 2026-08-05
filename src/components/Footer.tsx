import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Instagram, MessageCircle, Send } from 'lucide-react';
import { ReservationType } from '../types';
import { MoezLogo } from './MoezLogo';

interface FooterProps {
  onOpenReservation?: (type?: ReservationType) => void;
  onOpenMenu?: () => void;
  onOpenStory?: () => void;
  onSuccess?: (msg: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSuccess,
}) => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && onSuccess) {
      onSuccess("Subscribed to Moe'Z Private Tasting Circle!");
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#F1E8DD] text-[#2B211B] border-t border-[#C9986E]/20 relative overflow-hidden">
      
      {/* Immersive UI Rail Preview Bar */}
      <div className="w-full border-b border-[#C9986E]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 z-20 bg-[#F8F4EE]">
        <Link to="/menu" className="border-b sm:border-b-0 sm:border-r border-[#C9986E]/20 py-6 px-8 flex flex-col justify-center group cursor-pointer hover:bg-[#F1E8DD]/60 transition-colors">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8A5C3C] mb-1 font-mono font-medium">The Brew</span>
          <h3 className="font-serif text-lg italic text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">Saffron Irani &amp; Roasts</h3>
        </Link>
        <Link to="/gaming" className="border-b sm:border-b-0 lg:border-r border-[#C9986E]/20 py-6 px-8 flex flex-col justify-center group cursor-pointer hover:bg-[#F1E8DD]/60 transition-colors">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8A5C3C] mb-1 font-mono font-medium">The Play</span>
          <h3 className="font-serif text-lg italic text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">PS5 Elite &amp; Grandmaster Chess</h3>
        </Link>
        <Link to="/story" className="border-b sm:border-b-0 sm:border-r border-[#C9986E]/20 py-6 px-8 flex flex-col justify-center group cursor-pointer hover:bg-[#F1E8DD]/60 transition-colors">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#8A5C3C] mb-1 font-mono font-medium">The Scene</span>
          <h3 className="font-serif text-lg italic text-[#4A2E1F] group-hover:text-[#8A5C3C] transition-colors">Chai &amp; Chill Sanctuary</h3>
        </Link>
        <Link to="/contact" className="py-6 px-8 flex items-center justify-between group cursor-pointer hover:bg-[#F1E8DD]/60 transition-colors">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#8A5C3C] mb-1 font-mono font-medium">Location</span>
            <span className="text-[12px] text-[#2B211B] font-mono group-hover:text-[#8A5C3C]">Jubilee Hills, HYD</span>
          </div>
          <div className="w-10 h-10 border border-[#C9986E]/40 rounded-full flex items-center justify-center group-hover:border-[#8A5C3C] transition-colors">
            <div className="w-1.5 h-1.5 bg-[#8A5C3C] rounded-full animate-ping" />
          </div>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16 pb-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#C9986E]/20">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#" className="flex items-center space-x-3 group">
              <MoezLogo size={48} variant="dark" />
              <div>
                <span className="font-serif text-2xl font-bold text-[#4A2E1F] tracking-widest block">
                  MOE'Z <span className="text-[#8A5C3C]">CAFÉ</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#8A5C3C] block mt-0.5 font-mono">
                  Chai &amp; Chill Sanctuary
                </span>
              </div>
            </a>

            <p className="text-xs sm:text-sm text-[#2B211B] font-light leading-relaxed max-w-sm">
              Sip slow-brewed saffron Irani chai, challenge friends in our cozy PS5 gaming lounge, or master grandmaster chess over warm brioche sliders.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-[#F8F4EE] border border-[#C9986E]/30 rounded-full text-[#8A5C3C] hover:border-[#8A5C3C] hover:bg-[#8A5C3C] hover:text-[#F8F4EE] transition-colors shadow-xs"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-[#F8F4EE] border border-[#C9986E]/30 rounded-full text-[#8A5C3C] hover:border-[#8A5C3C] hover:bg-[#4A2E1F] hover:text-[#F8F4EE] transition-colors flex items-center space-x-2 shadow-xs px-4"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-xs font-medium text-[#4A2E1F] font-mono">WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-base text-[#4A2E1F] font-normal tracking-wide border-b border-[#C9986E]/20 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#2B211B]">
              <li>
                <Link to="/" className="hover:text-[#8A5C3C] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-[#8A5C3C] transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link to="/story" className="hover:text-[#8A5C3C] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-[#8A5C3C] transition-colors">
                  Artisanal Menu
                </Link>
              </li>
              <li>
                <Link to="/gaming" className="hover:text-[#8A5C3C] transition-colors">
                  PS5 Gaming Lounge
                </Link>
              </li>
              <li>
                <Link to="/catering" className="hover:text-[#8A5C3C] transition-colors">
                  Private Catering
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#8A5C3C] transition-colors">
                  Visual Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#8A5C3C] transition-colors">
                  Contact &amp; Hours
                </Link>
              </li>
              <li>
                <Link to="/reserve" className="hover:text-[#8A5C3C] transition-colors text-[#8A5C3C] font-semibold">
                  Reserve a Table
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Opening Hours & Location */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-base text-[#4A2E1F] font-normal tracking-wide border-b border-[#C9986E]/20 pb-2">
              Sanctuary Hours
            </h4>
            <div className="space-y-2 text-xs text-[#2B211B]">
              <div className="flex justify-between">
                <span>Mon – Thu:</span>
                <span className="text-[#4A2E1F] font-mono">10:00 AM – 11:30 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Fri – Sun:</span>
                <span className="text-[#8A5C3C] font-mono font-semibold">10:00 AM – 01:30 AM</span>
              </div>
              <p className="text-[11px] text-[#8A5C3C] pt-1 italic">
                * Late night Chai &amp; Chill sessions on weekends.
              </p>
            </div>

            <div className="pt-2 space-y-1.5 text-xs text-[#2B211B]">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#8A5C3C] flex-shrink-0 mt-0.5" />
                <span>Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#8A5C3C] flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-base text-[#4A2E1F] font-normal tracking-wide border-b border-[#C9986E]/20 pb-2">
              Private Tasting Circle
            </h4>
            <p className="text-xs text-[#2B211B] leading-relaxed">
              Receive invitations to secret chai blend tastings, seasonal chef specials, and PS5 tournament announcements.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F8F4EE] border border-[#C9986E]/30 rounded-full px-4 py-2.5 text-xs text-[#2B211B] placeholder-[#2B211B]/40 focus:outline-none focus:border-[#8A5C3C]"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-2 bg-[#8A5C3C] text-[#F8F4EE] hover:bg-[#4A2E1F] rounded-full transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#F8F4EE]" />
                </button>
              </div>
              <span className="text-[10px] text-[#2B211B]/60 block font-mono">We value your privacy. Unsubscribe anytime.</span>
            </form>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#2B211B]/80 gap-4 font-mono">
          <p>© {new Date().getFullYear()} MOE'Z CAFÉ. All Rights Reserved. Crafted for Chai &amp; Chill.</p>
          <div className="flex items-center space-x-6 text-[11px]">
            <a href="#" className="hover:text-[#8A5C3C]">Privacy Policy</a>
            <a href="#" className="hover:text-[#8A5C3C]">Terms of Service</a>
            <a href="#" className="hover:text-[#8A5C3C]">Accessibility</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

