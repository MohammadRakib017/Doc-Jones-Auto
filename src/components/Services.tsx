import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wrench, Cpu, Disc, Boxes, Shield, Zap, Droplet, Settings, Activity, ClipboardCheck,
  ChevronDown, ArrowRight, Check, Sparkles, HelpCircle, AlertCircle
} from 'lucide-react';
import { SERVICES, IMAGES } from '../data';
import { Service } from '../types';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Wrench: Wrench,
  Cpu: Cpu,
  Disc: Disc,
  Boxes: Boxes,
  Shield: Shield,
  Zap: Zap,
  Droplet: Droplet,
  Settings: Settings,
  Activity: Activity,
  ClipboardCheck: ClipboardCheck
};

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [expandedId, setExpandedId] = useState<string | null>('auto-repair');

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <section className="py-20 bg-black border-t border-bento-border" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Animated Headers */}
        <div className="text-center space-y-3.5 mb-14">
          <span className="text-xs font-bold text-bento-red uppercase tracking-widest block font-mono">DOC JONES REPAIR OPTIONS</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black tracking-tight text-white uppercase">
            Comprehensive <span className="text-bento-red">Automotive Specialties</span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-sm">
            We provide exact computer diagnosing and professional repair mechanics for passenger cars, luxury sedans, family SUVs, and extreme 4x4 trucks.
          </p>
        </div>

        {/* Visual Callout Slots (Brakes & Tech Highlight) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          
          {/* Highlight Card 1: Brake Service */}
          <div className="relative group rounded-2xl overflow-hidden border border-bento-border bg-bento-card flex flex-col md:flex-row shadow-md min-h-[220px] hover:border-bento-border-hover transition duration-300">
            <div className="md:w-2/5 relative h-48 md:h-full">
              <img
                src={IMAGES.brakes}
                alt="Expert Brake Service"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <div className="p-6 md:w-3/5 flex flex-col justify-center space-y-3 z-10">
              <span className="bg-bento-red text-white font-mono text-[9px] font-bold px-2.5 py-0.5 rounded uppercase self-start">FEATURED EXPERTISE</span>
              <h3 className="font-display font-black text-white text-base uppercase tracking-tight">Red Seal Brake Assembly</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Complete pad swaps, high-durability machined rotors, master safety tests, and brake fluid flushes for reliable stopping power on Niagara roads.
              </p>
              <button
                onClick={() => onSelectService('brake-service')}
                className="text-xs font-bold text-bento-red flex items-center gap-1.5 hover:text-white transition group/btn cursor-pointer"
              >
                <span>Full Brake Service Specs</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition duration-200" />
              </button>
            </div>
          </div>

          {/* Highlight Card 2: Engine Diagnostics */}
          <div className="relative group rounded-2xl overflow-hidden border border-bento-border bg-bento-card flex flex-col md:flex-row shadow-md min-h-[220px] hover:border-bento-border-hover transition duration-300">
            <div className="md:w-2/5 relative h-48 md:h-full">
              <img
                src={IMAGES.diagnostics}
                alt="Computer Engine Diagnostics"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <div className="p-6 md:w-3/5 flex flex-col justify-center space-y-3 z-10">
              <span className="bg-bento-red text-white font-mono text-[9px] font-bold px-2.5 py-0.5 rounded uppercase self-start">ADVANCED EQUIPMENT</span>
              <h3 className="font-display font-black text-white text-base uppercase tracking-tight">OBD-II System Diagnostics</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Tackle flashing Check Engine units, rough idle codes, and intermittent cylinder misfires. We read the digital codes and provide direct, honest solutions.
              </p>
              <button
                onClick={() => onSelectService('engine-diagnostics')}
                className="text-xs font-bold text-bento-red flex items-center gap-1.5 hover:text-white transition group/btn cursor-pointer"
              >
                <span>Full Diagnostics Specs</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-1 transition duration-200" />
              </button>
            </div>
          </div>

        </div>

        {/* Master Services Cabinet Layout */}
        <div className="space-y-4" id="services-master-cabinet" role="tablist">
          {SERVICES.map(srv => {
            const IconComponent = ICON_MAP[srv.icon] || Wrench;
            const isExpanded = expandedId === srv.id;

            return (
              <div
                key={srv.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? 'border-bento-red bg-bento-card level-shadow'
                    : 'border-bento-border bg-black hover:bg-bento-card hover:border-neutral-700'
                }`}
              >
                {/* Header Row Toggler */}
                <button
                  type="button"
                  onClick={() => toggleExpand(srv.id)}
                  className="w-full px-6 py-4.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-left focus:outline-none cursor-pointer"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`p-3 rounded-xl transition-colors ${
                      isExpanded ? 'bg-bento-red text-white shadow-lg shadow-bento-red/10' : 'bg-bento-card-light text-neutral-300'
                    }`}>
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-sm sm:text-base uppercase tracking-wide">
                        {srv.title}
                      </h3>
                      <p className="text-neutral-400 text-xs mt-0.5 line-clamp-1 max-w-lg">
                        {srv.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 py-1 self-stretch sm:self-center justify-between sm:justify-end border-t sm:border-t-0 border-bento-border pt-2 sm:pt-0">
                    <span className="text-xs text-neutral-400 font-mono">
                      Estimate: <span className="text-bento-red font-bold font-sans">{srv.priceEstimateRange}</span>
                    </span>
                    <span className="p-1 rounded-md bg-bento-card-light text-neutral-400 group-hover:text-white transition">
                      <ChevronDown className={`h-4.5 w-4.5 transition-transform duration-300 ${
                        isExpanded ? 'rotate-180 text-bento-red' : 'rotate-0'
                      }`} />
                    </span>
                  </div>
                </button>

                {/* Collapsible Panel Content */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-bento-border/60 grid grid-cols-1 lg:grid-cols-12 gap-6">
                        
                        {/* Summary & Deep Dive */}
                        <div className="lg:col-span-7 space-y-5">
                          <div className="space-y-2">
                            <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest font-mono">Service Details</h4>
                            <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                              {srv.longDescription}
                            </p>
                          </div>

                          {/* Specific FAQ Section */}
                          <div className="bg-neutral-950 p-4 rounded-xl border border-bento-border space-y-1.5 flex gap-3 items-start">
                            <HelpCircle className="h-5 w-5 text-bento-red shrink-0 mt-0.5" />
                            <div>
                              <p className="text-xs font-bold text-white uppercase tracking-wider font-display">
                                {srv.faq.question}
                              </p>
                              <p className="text-neutral-450 text-neutral-400 text-xs mt-1 leading-relaxed">
                                {srv.faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Symptom Checker Checklist & CTA */}
                        <div className="lg:col-span-5 space-y-5 flex flex-col justify-between">
                          <div className="space-y-3.5 bg-neutral-950 p-4 rounded-xl border border-bento-border">
                            <div className="flex items-center gap-1.5">
                              <AlertCircle className="h-4 w-4 text-bento-red" />
                              <p className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                                Typical Signs or Symptoms
                              </p>
                            </div>
                            <ul className="space-y-2">
                              {srv.symptoms.map((symp, i) => (
                                <li key={i} className="flex items-start gap-2.5 text-xs text-neutral-400">
                                  <Check className="h-3.5 w-3.5 text-bento-red mt-1 shrink-0" />
                                  <span>{symp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Direct Book button */}
                          <div className="pt-3 border-t border-bento-border/50 flex flex-col sm:flex-row gap-3 items-center justify-between">
                            <div className="text-left py-1">
                              <span className="text-[10px] text-neutral-500 block uppercase tracking-wider font-mono">Est Price Range</span>
                              <span className="text-white font-mono text-sm font-bold">{srv.priceEstimateRange}</span>
                            </div>
                            <button
                              onClick={() => onSelectService(srv.id)}
                              className="w-full sm:w-auto bg-bento-red hover:bg-bento-red-hover text-white font-bold font-mono text-xs uppercase tracking-widest px-5 py-3.5 rounded-xl shadow-lg shadow-bento-red/10 hover:shadow-bento-red/20 active:translate-y-0.5 transition cursor-pointer flex items-center justify-center gap-2"
                            >
                              <span>Book This Service</span>
                              <ArrowRight className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
