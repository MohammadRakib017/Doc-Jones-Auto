import React from 'react';
import { Wrench, Phone, Mail, MapPin, Facebook, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = [
    { name: 'Services Directory', href: '#services' },
    { name: 'Symptom Analyzer', href: '#estimator' },
    { name: 'Core Process', href: '#process' },
    { name: 'Our Credentials', href: '#why-us' },
    { name: 'Testimonials Feed', href: '#testimonials' },
    { name: 'Inquire Now', href: '#contact' },
    { name: 'FAQs Board', href: '#faq' }
  ];

  return (
    <footer className="bg-black text-neutral-400 border-t border-bento-border pt-16 pb-8" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-bento-border">
          
          {/* Col 1: Branding block */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="bg-bento-red text-white p-2.5 rounded-xl">
                <Wrench className="h-4.5 w-4.5 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="font-display font-black text-lg text-white uppercase tracking-tight">Doc Jones</span>
                  <span className="bg-bento-red text-white font-mono font-extrabold text-[9px] px-1.5 py-0.5 rounded tracking-widest uppercase">Auto</span>
                </div>
                <span className="text-[9px] uppercase tracking-wider text-neutral-500 block font-bold font-mono mt-0.5">Garages & Mechanical</span>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed font-normal">
              Trusted, honest, and dynamic automotive solutions for vehicle safety in Niagara Falls. We operate with strict transparency on every diagnosis.
            </p>

            <div className="flex gap-2">
              <a
                href={BUSINESS_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-bento-card border border-bento-border p-2.5 rounded-lg text-neutral-400 hover:text-white hover:border-blue-600 transition"
                aria-label="Visit Doc Jones Auto Facebook Page"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation map links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Quick Navigation</h4>
            <ul className="grid grid-cols-1 gap-2.5 text-xs">
              {footerLinks.map(link => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-white transition flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 bg-neutral-800 group-hover:bg-bento-red rounded-full transition" />
                    <span className="font-mono text-neutral-300 group-hover:text-white">{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct contact details */}
          <div className="md:col-span-5 space-y-3.5 text-xs">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">Stanley Ave Station</h4>
            
            <div className="space-y-3 font-normal text-neutral-450 text-neutral-400">
              <div className="flex items-start gap-2">
                <MapPin className="h-4.5 w-4.5 text-bento-red shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  4169 Stanley Ave, Niagara Falls, ON L2E 4Z2, Canada
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-bento-red shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white font-bold text-neutral-300 font-mono">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-bento-red shrink-0" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white text-neutral-300 font-mono">
                  {BUSINESS_INFO.email}
                </a>
              </div>

              <div className="pt-2 border-t border-bento-border/40 flex items-center gap-2 text-[11px] text-neutral-500 font-mono">
                <ShieldCheck className="h-4 w-4 text-bento-red animate-pulse" />
                <span>Ontario Licensed Red Seal Station</span>
              </div>
            </div>
          </div>

        </div>

        {/* SEO Text Content block as requested */}
        <div className="py-8 text-neutral-400 text-[10.5px] leading-relaxed border-b border-bento-border space-y-3 font-normal">
          <p className="font-semibold text-neutral-350 uppercase tracking-wider font-mono">SEO INFORMATION MATRIX // REGIONAL MOTORING ACCREDITATION</p>
          <p>
            Doc Jones Auto provides primary **Auto Repair Niagara Falls** solutions to Southern Ontario commuter networks and local municipal residents. Our licensed station is engineered to execute high-caliber **Auto Mechanic Niagara Falls** operations with structural diligence. Specialists on site are licensed to complete advanced computerized **Engine Diagnostics Niagara Falls** routines as well as comprehensive OEM **Brake Repair Niagara Falls** calibrations.
          </p>
          <p>
            We represent Niagara's standard for complex municipal **4x4 Repair Niagara Falls** differentials maintenance and robust shock, struts, linkages and steering systems under our active **Suspension Repair Niagara Falls** division. For general vehicle safety, we also support continuous scheduling for certified **Oil Change Niagara Falls** routines and logbook compliant manufacturer mileages for **Vehicle Maintenance Niagara Falls**. Experience transparent pricing at our 4169 Stanley Ave facility.
          </p>
        </div>

        {/* Bottom Bar: copyright and scroll upward */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-neutral-550 font-normal">
          <p className="text-neutral-500">© {new Date().getFullYear()} Doc Jones Auto. All rights reserved. Serviced with honesty on Stanley Ave.</p>
          
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1 hover:text-white transition font-bold uppercase tracking-widest font-mono text-[9px] cursor-pointer"
            aria-label="Scroll back to top of page"
          >
            <span>Return to Top</span>
            <ArrowUpRight className="h-3 w-3 text-bento-red" />
          </button>
        </div>

      </div>
    </footer>
  );
}
