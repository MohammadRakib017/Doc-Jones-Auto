import React from 'react';
import { MapPin, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { IMAGES } from '../data';

export default function About() {
  const highlights = [
    {
      title: 'Local Niagara Falls Roots',
      description: 'Owned and operated on Stanley Ave, we proudly support families and commercial fleets throughout the entire Niagara Region.',
      icon: MapPin
    },
    {
      title: 'Our Clean-Conduct Pledge',
      description: 'No technical jargon, no false recommendations, and no hidden line-item surprises. We provide upfront clarity on every car repair.',
      icon: HeartHandshake
    }
  ];

  const values = [
    'Experienced licensed automotive technicians',
    'Honest, transparent, and pressure-free repair options',
    'Strict commitment to quality replacement parts & fluid fluids',
    'Rigorous mechanical safety controls on every vehicle',
    'Friendly, local community-first customer care'
  ];

  return (
    <section className="py-20 bg-black border-t border-bento-border" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Stylized Visual Container */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-bento-border shadow-2xl bg-black">
              <img
                src={IMAGES.mechanic}
                alt="Doc Jones Auto Expert Mechanic Team Member"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover max-h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              
              {/* Overlay stats badges */}
              <div className="absolute bottom-6 left-6 right-6 bg-bento-card/90 backdrop-blur-md p-4 rounded-xl border border-bento-border flex items-center gap-4">
                <div className="bg-bento-red text-white font-mono font-black text-2xl h-12 w-12 rounded-lg flex items-center justify-center">
                  20+
                </div>
                <div>
                  <p className="text-sm font-bold text-white font-display">Years Professional Experience</p>
                  <p className="text-xs text-neutral-400">Serving Southern Ontario motorists</p>
                </div>
              </div>
            </div>

            {/* Aesthetic outline background cards */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-bento-red rounded-tl-2xl z-0" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-bento-border rounded-br-2xl z-0" />
          </div>

          {/* Right Column: Detailed copy */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-bento-red uppercase tracking-widest block font-mono">ABOUT DOC JONES AUTO</span>
              <h2 className="text-3xl sm:text-4xl lg:text-4xl font-display font-black tracking-tight text-white uppercase leading-tight">
                A Reputation Formed on <br />
                <span className="text-bento-red">Honesty & Quality Work</span>
              </h2>
            </div>

            <div className="text-neutral-400 text-sm leading-relaxed space-y-4 font-normal">
              <p>
                At Doc Jones Auto, we represent the absolute antithesis of standard high-pressure automotive dealerships. We believe that securing dependable vehicle repairs should not involve guessing whether recommendation is truly needed or simply a sales quota marker.
              </p>
              <p>
                Located conveniently at <span className="font-semibold text-white">4169 Stanley Ave in Niagara Falls</span>, we operate a fully equipped, modern multi-bay facility designed to deliver premier diagnostics, meticulous brakes repairs, advanced electrical troubleshooting, and complex 4x4 operations.
              </p>
            </div>

            {/* Custom Values Checklist */}
            <div className="space-y-3 bg-bento-card p-5 rounded-2xl border border-bento-border">
              <p className="text-xs uppercase font-bold text-neutral-500 tracking-wider mb-2 font-mono">Our Foundation Elements</p>
              <ul className="space-y-2.5">
                {values.map((v, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-300">
                    <CheckCircle2 className="h-4.5 w-4.5 text-bento-red shrink-0 mt-0.5" />
                    <span>{v}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Highlighted core drivers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="bg-bento-card p-4.5 rounded-xl border border-bento-border hover:border-neutral-750 transition">
                  <div className="flex items-center gap-2.5 text-white font-bold text-sm mb-1.5 uppercase tracking-tight font-display">
                    <item.icon className="h-4.5 w-4.5 text-bento-red" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-neutral-450 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
