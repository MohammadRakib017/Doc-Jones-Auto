import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Clock, MapPin, Wrench } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Diagnostics Tool', href: '#estimator' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'About Us', href: '#about' },
    { name: 'FAQs', href: '#faq' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <>
      {/* Top Banner Contact Strip (Sticky bar hides on scrolled) */}
      <div className={`bg-black text-neutral-400 text-xs py-2 px-4 transition-all duration-300 border-b border-bento-border ${
        isScrolled ? 'h-0 py-0 overflow-hidden opacity-0 border-none' : 'opacity-100'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5">
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1.5 text-[11px] h-full font-mono">
              <MapPin className="h-3.5 w-3.5 text-bento-red" />
              <span>4169 Stanley Ave, Niagara Falls, ON</span>
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-mono">
              <Clock className="h-3.5 w-3.5 text-bento-red" />
              <span>Mon – Fri: 8am – 5pm</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-bold tracking-wider font-mono text-neutral-500">TRUSTED IN NIAGARA SINCE 2005</span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <nav id="main-navigation" className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-md py-3 shadow-lg border-b border-bento-border-hover' 
          : 'bg-black py-4 border-b border-bento-border'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo element branding */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="bg-bento-red text-white p-2.5 rounded-xl flex items-center justify-center font-bold text-xl group-hover:bg-bento-red-hover transition duration-300">
              <span className="font-display font-bold">D</span>
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-black text-xl tracking-tight text-white uppercase group-hover:text-bento-red transition-colors">
                  Doc Jones Auto
                </span>
              </div>
              <span className="text-[9px] uppercase tracking-widest text-neutral-500 block font-bold font-mono">GARAGES & MECHANICAL // NF STATION</span>
            </div>
          </a>

          {/* Desktop Nav links */}
          <div className="hidden lg:flex items-center space-x-1.5">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="text-neutral-450 hover:text-white hover:bg-bento-card px-3.5 py-1.5 rounded-lg text-xs font-bold tracking-wide transition duration-200 uppercase font-mono"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center gap-2 bg-bento-card hover:bg-neutral-900 text-white text-xs font-bold font-mono uppercase tracking-wider px-4 py-2.5 rounded-xl border border-bento-border hover:border-neutral-700 transition animate-fade-in"
            >
              <Phone className="h-3.5 w-3.5 text-bento-red" />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <button
              onClick={onOpenBooking}
              className="bg-bento-red hover:bg-bento-red-hover text-white text-xs font-bold font-mono uppercase tracking-widest px-4.5 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-1.5"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Schedule Service</span>
            </button>
          </div>

          {/* Hamburger component for mobile */}
          <div className="flex lg:hidden items-center gap-2.5">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="bg-bento-card hover:bg-neutral-900 text-white p-2.5 rounded-xl border border-bento-border transition"
              aria-label="Call business phone"
            >
              <Phone className="h-4 w-4 text-bento-red" />
            </a>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-xl p-2.5 bg-bento-card text-neutral-400 hover:text-white hover:bg-neutral-900 border border-bento-border transition-all cursor-pointer"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Drawer menu panel for phone devices */}
      {isOpen && (
        <div id="mobile-drawer" className="lg:hidden fixed inset-0 z-50 bg-black flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-bento-border bg-bento-card">
            <div className="flex items-center gap-2.5">
              <div className="bg-bento-red text-white p-2.5 rounded-xl">
                <Wrench className="h-4 w-4" />
              </div>
              <p className="font-display font-black text-white uppercase text-base">Doc Jones Auto</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-xl p-2.5 bg-bento-card text-neutral-300 hover:text-white transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-xl font-bold text-neutral-200 hover:text-white border-b border-bento-border pb-3 font-display uppercase"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-6 space-y-4">
              <div>
                <p className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 mb-2 font-mono">Stanley Ave Location</p>
                <p className="text-sm text-neutral-300">4169 Stanley Ave, Niagara Falls, ON</p>
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 mb-2 font-mono">Direct Phone Contact</p>
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="text-lg font-bold text-bento-red block hover:underline font-mono"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="p-4 bg-bento-card border-t border-bento-border flex flex-col gap-3">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="bg-bento-red hover:bg-bento-red-hover text-white font-bold font-mono text-xs uppercase tracking-widest py-4 rounded-xl cursor-pointer"
            >
              Book Service Appointment
            </button>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="bg-black border border-bento-border text-neutral-300 font-bold font-mono text-xs text-center py-3.5 rounded-xl hover:text-white transition uppercase tracking-wider"
            >
              Call Us Now
            </a>
          </div>
        </div>
      )}
    </>
  );
}
