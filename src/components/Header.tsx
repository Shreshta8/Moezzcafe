import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Coffee } from 'lucide-react';
import { ReservationType } from '../types';
import { MoezLogo } from './MoezLogo';

interface HeaderProps {
  onOpenReservation?: (type?: ReservationType) => void;
  onOpenMenu?: () => void;
  onOpenStory?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenReservation,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Experience', path: '/experience' },
    { name: 'Story', path: '/story' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gaming', path: '/gaming' },
    { name: 'Catering', path: '/catering' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    { name: 'Reserve', path: '/reserve' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#F8F4EE]/95 backdrop-blur-md py-2.5 shadow-md border-b border-[#F1E8DD]'
            : 'bg-[#F8F4EE]/85 backdrop-blur-sm border-b border-[#F1E8DD]/80 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Concept Integration */}
          <Link
            to="/"
            className="group flex items-center space-x-3 text-[#2B211B] hover:text-[#8A5C3C] transition-colors"
          >
            <MoezLogo size={42} variant="dark" className="transform group-hover:scale-105 transition-transform" />
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-widest text-[#4A2E1F] block leading-none">
                MOE'Z CAFÉ
              </span>
              <span className="text-[9px] uppercase tracking-[0.35em] text-[#C9986E] block mt-0.5 font-mono font-medium">
                Chai &amp; Chill
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-3.5 xl:space-x-6 text-[11px] xl:text-[12px] font-mono tracking-widest uppercase">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`transition-all duration-200 py-1 relative whitespace-nowrap ${
                    isActive
                      ? 'text-[#8A5C3C] font-semibold'
                      : 'text-[#4A2E1F] hover:text-[#8A5C3C]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span 
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8A5C3C] rounded-full" 
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden sm:flex items-center space-x-3">
            <Link
              to="/reserve"
              className="bg-[#8A5C3C] hover:bg-[#4A2E1F] text-[#F8F4EE] px-4 xl:px-5 py-2.5 rounded-full text-xs font-mono font-semibold uppercase tracking-widest transition-all duration-300 shadow-sm flex items-center space-x-2 whitespace-nowrap"
            >
              <Coffee className="w-3.5 h-3.5 text-[#C9986E]" />
              <span>Reserve Table</span>
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2.5 text-[#4A2E1F] bg-[#F1E8DD] border border-[#C9986E]/30 rounded-xl hover:border-[#8A5C3C] transition-colors cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#F8F4EE]/98 backdrop-blur-xl flex flex-col justify-between p-6 sm:p-8 max-h-[100dvh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F1E8DD] pb-4">
              <div className="flex items-center space-x-3">
                <MoezLogo size={42} variant="dark" />
                <div>
                  <span className="font-serif text-lg font-bold text-[#4A2E1F] block leading-none">
                    MOE'Z CAFÉ
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.3em] text-[#C9986E] block mt-1 font-mono">
                    Chai &amp; Chill
                  </span>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 text-[#4A2E1F] bg-[#F1E8DD] border border-[#C9986E]/30 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <nav className="flex flex-col space-y-3 my-auto text-center font-serif text-2xl tracking-wide overflow-y-auto py-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-1.5 transition-colors ${
                      isActive ? 'text-[#8A5C3C] font-semibold' : 'text-[#2B211B] hover:text-[#8A5C3C]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile CTAs */}
            <div className="space-y-3 pt-4 border-t border-[#F1E8DD] text-center font-mono text-xs">
              <Link
                to="/reserve"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full block py-3.5 bg-[#8A5C3C] text-[#F8F4EE] rounded-full uppercase tracking-widest font-semibold hover:bg-[#4A2E1F] transition-colors shadow-sm"
              >
                Reserve a Table
              </Link>
              <p className="text-[11px] text-[#8A5C3C] pt-1">
                Road No. 36, Jubilee Hills, Hyderabad • Open daily till 1:30 AM
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};


