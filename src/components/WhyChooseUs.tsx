import React from 'react';
import { UserCheck, HeartHandshake, Award, Clock, Binary, Smile } from 'lucide-react';
import { WHY_CHOOSE_US_FEATURES } from '../data';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  UserCheck: UserCheck,
  HeartHandshake: HeartHandshake,
  Award: Award,
  Clock: Clock,
  Binary: Binary,
  Smile: Smile
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-black border-t border-bento-border" id="why-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs font-bold text-bento-red uppercase tracking-widest block font-mono">OUR QUALITY STANDARDS</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white uppercase">
            Defending Your Safety & <span className="text-bento-red">Savings</span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-sm">
            We operate Doc Jones Auto with one simple standard: treat your vehicle as if it belonged to our own family.
          </p>
        </div>

        {/* Feature Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" id="why-choose-us-grid">
          {WHY_CHOOSE_US_FEATURES.map((feature, idx) => {
            const IconComponent = ICON_MAP[feature.icon] || Award;

            return (
              <div
                key={idx}
                className="group relative bg-bento-card p-6 sm:p-7 rounded-2xl border border-bento-border hover:border-bento-border-hover transition-all duration-300 flex flex-col justify-between"
              >
                {/* Accent red corner bar */}
                <div className="absolute top-0 left-0 w-8 h-1 bg-bento-red rounded-tr rounded-tl-2xl opacity-0 group-hover:opacity-100 transition duration-300" />

                <div className="space-y-4">
                  {/* Icon wrap */}
                  <div className="bg-bento-card-light border border-bento-border p-3 rounded-xl inline-block text-neutral-400 group-hover:text-white group-hover:bg-bento-red transition duration-300">
                    <IconComponent className="h-6 w-6 stroke-[1.5]" />
                  </div>

                  {/* Title & details */}
                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-white text-base sm:text-lg uppercase tracking-wide">
                      {feature.title}
                    </h3>
                    <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Subtle highlight link line */}
                <div className="mt-5 pt-3 border-t border-bento-border text-right">
                  <span className="text-[10px] font-mono text-neutral-600 group-hover:text-bento-red transition duration-300">
                    DJA CERTIFIED // 0{idx + 1}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight trust summary */}
        <div className="mt-12 bg-bento-card p-6 sm:p-8 rounded-2xl border border-bento-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-sm font-display font-black text-white uppercase tracking-wider">
              Need a secondary opinion on an estimate you received?
            </h4>
            <p className="text-xs text-neutral-400 max-w-2xl">
              Bring us the repair list from any other dealership in Niagara Falls. We will conduct a thorough appraisal on-hoist to verify if the suggested repairs are critical.
            </p>
          </div>
          <a
            href="#contact"
            className="w-full md:w-auto bg-bento-red hover:bg-bento-red-hover text-white font-bold font-mono text-xs uppercase tracking-widest px-6 py-4 rounded-xl transition text-center whitespace-nowrap cursor-pointer"
          >
            Request Honest Diagnosis
          </a>
        </div>

      </div>
    </section>
  );
}
