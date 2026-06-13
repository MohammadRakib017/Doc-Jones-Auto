import React from 'react';
import { motion } from 'motion/react';
import { Phone, Calendar, ShieldCheck, Award, Star } from 'lucide-react';
import { BUSINESS_INFO, IMAGES } from '../data';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section className="relative bg-black py-8 sm:py-12 lg:py-16 overflow-hidden" id="hero">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Bento Grid Construction */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* Bento Block 1: The Main Hero (Col-span 8) */}
          <div className="lg:col-span-8 bg-bento-card border border-bento-border rounded-2xl p-6 sm:p-10 lg:p-12 flex flex-col justify-center relative overflow-hidden bento-glow-red">
            {/* Absolute accent highlight */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-bento-red opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
            
            {/* Tag indicator */}
            <div className="mb-6 z-10">
              <span className="inline-flex items-center gap-2 bg-bento-red/10 border border-bento-red/35 px-4 py-1.5 rounded-full text-bento-red text-[11px] font-bold tracking-widest uppercase font-mono">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Niagara Region's Premiere Auto Facility</span>
              </span>
            </div>

            {/* Title & Desc */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-[1.1] uppercase mb-4 z-10">
              Trusted <span className="text-bento-red">Auto Repair</span> <br className="hidden sm:block" />
              Experts in Niagara Falls
            </h1>

            <p className="text-neutral-400 text-sm sm:text-base lg:text-lg max-w-xl mb-8 z-10 font-normal leading-relaxed">
              Professional automotive repair, diagnostics, and 4x4 services delivered with quality workmanship, honest advice, and dependable mechanical care.
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center z-10">
              <button
                onClick={onOpenBooking}
                className="bg-bento-red hover:bg-[#b71c1c] text-white font-bold font-mono text-xs uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg shadow-bento-red/15 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar className="h-4.5 w-4.5" />
                <span>Schedule Service</span>
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="bg-bento-card-light border border-bento-border hover:border-bento-border-hover text-white font-bold font-mono text-xs uppercase tracking-wider px-8 py-4 rounded-xl transition flex items-center justify-center gap-2"
              >
                <Phone className="h-4.5 w-4.5 text-bento-red animate-wiggle" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Social Trust Metrics */}
            <div className="mt-10 pt-8 border-t border-bento-border flex flex-wrap gap-x-8 gap-y-4 text-[11px] font-mono text-neutral-500 uppercase tracking-wider z-10">
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-bento-red text-bento-red" />
                  ))}
                </div>
                <span className="font-extrabold text-neutral-300">4.9 / 5 Verified</span>
              </div>

              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-bento-red" />
                <span>Licensed Red Seal Techs</span>
              </div>
            </div>
          </div>

          {/* Bento Block 2: Urgent Status / Promo Tile (Col-span 4) */}
          <div className="lg:col-span-4 bg-bento-card border border-bento-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-bento-border-hover transition duration-300">
            <div className="space-y-4">
              <div className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 font-mono">
                Live Status Board
              </div>
              
              <div className="bg-[#C62828] text-white rounded-xl p-5">
                <div className="text-xs uppercase font-mono tracking-widest opacity-80 mb-1">Excellence Guarantee</div>
                <div className="text-2xl font-display font-extrabold uppercase leading-tight mb-2">100% Reliable</div>
                <p className="text-xs opacity-90 font-normal">Quality replacement parts and Red Seal certified recommendations. Servicing Southern Ontario motorists day after day.</p>
              </div>

              <div className="text-neutral-400 space-y-3 font-mono text-xs pt-2">
                <p className="flex justify-between border-b border-bento-border pb-2.5">
                  <span className="uppercase text-[11px]">Computerized Scan</span>
                  <span className="text-white font-extrabold">$89.00</span>
                </p>
                <p className="flex justify-between border-b border-bento-border pb-2.5">
                  <span className="uppercase text-[11px]">Brake Performance</span>
                  <span className="text-bento-red font-extrabold uppercase">Free Desk</span>
                </p>
                <p className="flex justify-between">
                  <span className="uppercase text-[11px]">Multipoint Inspection</span>
                  <span className="text-green-500 font-bold uppercase">Included</span>
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-bento-border">
              <div className="bg-neutral-950 p-4 rounded-xl border border-bento-border text-xs text-neutral-400 space-y-1">
                <div className="font-mono text-[9px] uppercase tracking-widest text-neutral-500">Auto Center Spot</div>
                <p className="font-semibold text-white">4169 Stanley Ave, Niagara Falls</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
