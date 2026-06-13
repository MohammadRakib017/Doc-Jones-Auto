import React from 'react';
import { MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data';

export default function ServiceArea() {
  const customTowns = [
    { name: 'Niagara Falls', detail: 'Primary shop location on Stanley Ave. Quick access for residents, tourism fleets, and highway breakdown responses.' },
    { name: 'St. Catharines', detail: 'Full specialized mechanical and brake support for commuters travelling along the QEW.' },
    { name: 'Welland', detail: 'Serving Welland motorists with reliable 4x4 tuning, suspension replacements, and safety standards.' },
    { name: 'Fort Erie', detail: 'Dependable border-region support for diagnostic checks and engine tuning adjustments.' },
    { name: 'Thorold', detail: 'Comprehensive electrical troubleshooting and general fluid mechanics support.' },
    { name: 'Niagara-on-the-Lake', detail: 'Premium support for local vintner commercial vehicles and classic car tuneups.' }
  ];

  return (
    <section className="py-20 bg-black border-t border-bento-border" id="service-area">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Descriptive header & status */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-bento-red uppercase tracking-widest block font-mono">SOUTHERN ONTARIO COVERAGE</span>
              <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white uppercase">
                Serving the Entire <br />
                <span className="text-bento-red">Niagara Region</span>
              </h2>
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed font-normal">
              Need reliable mechanic support in Southern Ontario? While our physical repair facility resides on Stanley Ave, we regularly welcome and coordinate service sessions for motorists traveling from all corners of the regional municipality.
            </p>

            <div className="bg-bento-card p-5 rounded-2xl border border-bento-border space-y-4">
              <div className="flex items-center gap-2.5 text-white font-bold text-xs uppercase tracking-wider font-mono">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span>Active Regional Dispatch status</span>
              </div>
              <p className="text-xs text-neutral-400 leading-normal">
                If your car has a complex warning light or mechanical braking noise in any of these areas, book your session dynamically or coordinate with our technicians directly. Same-day drop-offs available.
              </p>
              <div className="pt-3 border-t border-bento-border/60 flex items-center justify-between">
                <span className="text-xs text-neutral-300 font-bold font-mono">Call Service Desk:</span>
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-sm font-black text-bento-red hover:underline font-mono">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Coverage Grid Map Card */}
          <div className="lg:col-span-7 bg-bento-card border border-bento-border p-6 sm:p-8 rounded-2xl">
            <div className="border-b border-bento-border pb-3 flex justify-between items-center mb-6">
              <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-550 font-mono">COVERED MUNICIPALITIES</span>
              <span className="text-xs text-bento-red font-black font-mono">FAST DIAGNOSTICS APPOINTMENTS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {customTowns.map((town, idx) => (
                <div key={idx} className="bg-black p-4 rounded-xl border border-bento-border hover:border-neutral-700 transition space-y-2">
                  <div className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-wide">
                    <MapPin className="h-4 w-4 text-bento-red shrink-0" />
                    <span className="font-display font-medium text-xs sm:text-sm">{town.name}</span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-normal">
                    {town.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
