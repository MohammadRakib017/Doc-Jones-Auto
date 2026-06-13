import React, { useState } from 'react';
import { ArrowRight, Gauge, Check } from 'lucide-react';
import { PROCESS_STEPS } from '../data';

export default function Process() {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <section className="py-20 bg-black border-t border-bento-border" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center space-y-3 mb-14">
          <span className="text-xs font-bold text-bento-red uppercase tracking-widest block font-mono">OUR TRANSPARENT METHOD</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white uppercase">
            Our 4-Step <span className="text-bento-red">Service Process</span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-sm">
            No guessing, no surprises. We keep you informed via text updates with photo evidence from inspection to physical road-testing.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Flow List Selector */}
          <div className="lg:col-span-5 space-y-3" id="process-steps-timeline">
            {PROCESS_STEPS.map(stepObj => (
              <button
                key={stepObj.step}
                onClick={() => setActiveStep(stepObj.step)}
                className={`w-full text-left p-5 rounded-2xl border transition duration-300 flex items-center gap-4 cursor-pointer relative overflow-hidden ${
                  activeStep === stepObj.step
                    ? 'border-bento-red bg-bento-card text-white'
                    : 'border-bento-border bg-bento-card/45 text-neutral-400 hover:border-neutral-750 hover:bg-bento-card/85'
                }`}
              >
                {/* Active indicator bar */}
                {activeStep === stepObj.step && (
                  <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-bento-red" />
                )}

                {/* Digit */}
                <span className={`font-mono text-xl sm:text-2xl font-black shrink-0 ${
                  activeStep === stepObj.step ? 'text-bento-red' : 'text-neutral-600'
                }`}>
                  0{stepObj.step}
                </span>

                <div className="space-y-0.5">
                  <h3 className="font-display font-bold uppercase text-xs sm:text-sm tracking-wide text-white">
                    {stepObj.title}
                  </h3>
                  <p className="text-neutral-400 text-xs line-clamp-1">
                    {stepObj.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Column: Detailed Blueprint Showcase */}
          <div className="lg:col-span-7 bg-bento-card rounded-2xl border border-bento-border p-6 sm:p-8 relative overflow-hidden min-h-[300px] flex flex-col justify-between">
            {/* Ambient watermarks */}
            <div className="absolute top-6 right-6 font-mono text-[70px] font-black text-neutral-800 select-none pointer-events-none leading-none select-none">
              0{activeStep}
            </div>

            {/* Content body based on active index */}
            {PROCESS_STEPS.map(stepObj => {
              if (stepObj.step !== activeStep) return null;

              return (
                <div key={stepObj.step} className="space-y-6 flex-1 flex flex-col justify-between z-10">
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono text-bento-red uppercase tracking-widest font-bold">
                      ACTIVE METHODOLOGY STAGE
                    </span>

                    <div className="space-y-2">
                      <h4 className="text-xl sm:text-2xl font-display font-black text-white uppercase tracking-tight">
                        {stepObj.title}
                      </h4>
                      <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                        {stepObj.description}
                      </p>
                    </div>

                    <div className="bg-black p-4.5 rounded-xl border border-bento-border space-y-2 text-xs text-neutral-400 leading-normal">
                      <p className="font-bold text-white text-[11px] uppercase tracking-wider font-mono">Expert Execution Details:</p>
                      <p>{stepObj.details}</p>
                    </div>
                  </div>

                  {/* Flow footer helper */}
                  <div className="pt-4 border-t border-bento-border/60 flex items-center justify-between text-xs text-neutral-500">
                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase text-neutral-400">
                      <Gauge className="h-4 w-4 text-bento-red" /> Certified Red Seal Workflow
                    </span>
                    {activeStep < 4 ? (
                      <button
                        onClick={() => setActiveStep(activeStep + 1)}
                        className="text-bento-red font-bold hover:text-[#ff1744] transition flex items-center gap-1 cursor-pointer"
                      >
                        <span>Next Step</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <span className="text-green-500 font-bold flex items-center gap-1">
                        <Check className="h-3.5 w-3.5" /> Vehicle Ready
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
