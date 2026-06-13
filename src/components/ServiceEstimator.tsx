import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Sparkles, Shield, RefreshCw, ChevronRight, AlertTriangle, ArrowRight, Ban } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data';

interface EstimatorProps {
  onSelectService: (serviceId: string) => void;
}

interface DiagnosisCase {
  id: string;
  symptom: string;
  source: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  costEstimateRange: string;
  primaryServiceId: string;
  actionRequired: string;
}

export default function ServiceEstimator({ onSelectService }: EstimatorProps) {
  const [selectedSubsystem, setSelectedSubsystem] = useState<string>('brakes');
  const [activeDiagnosis, setActiveDiagnosis] = useState<DiagnosisCase | null>(null);

  const subsystems = [
    { id: 'brakes', name: 'Brake System', icon: 'Disc' },
    { id: 'engine', name: 'Engine / Warning Lights', icon: 'Cpu' },
    { id: 'suspension', name: 'Suspension & Steering', icon: 'Shield' },
    { id: 'maintenance', name: 'Seasonal Fluids', icon: 'Droplet' }
  ];

  const diagnosticDatabase: Record<string, DiagnosisCase[]> = {
    brakes: [
      {
        id: 'br-1',
        symptom: 'Squealing metallic screeching when applying brakes',
        source: 'Squeak indicators on brake pads are worn down to safety tolerances, brushing against rotor surfaces.',
        severity: 'medium',
        costEstimateRange: '$180 - $290 (Pads replacement & rotor check)',
        primaryServiceId: 'brake-service',
        actionRequired: 'Book a standard brake evaluation soon. Delaying will cause pads to wear key rotor grooves, ballooning the cost.'
      },
      {
        id: 'br-2',
        symptom: 'Deep violent grinding noise + steering wheel vibrations while slowing down',
        source: 'Zero brake pad material remains. Metal backing plate is grinding into rust ridges on brake rotors.',
        severity: 'critical',
        costEstimateRange: '$350 - $680 (Full pads & replacement rotors)',
        primaryServiceId: 'brake-service',
        actionRequired: 'Avoid freeway driving. Your stopping distance is highly compromised. Replace pads and rotors immediately.'
      },
      {
        id: 'br-3',
        symptom: 'Soft, spongy brake pedal that goes deep to the floor before catching',
        source: 'Air trapped in hydraulic lines or moisture dilution, potentially leaking rear brake line/wheel cylinder.',
        severity: 'high',
        costEstimateRange: '$120 - $280 (System diagnostics & fluid flush/bleeding)',
        primaryServiceId: 'brake-service',
        actionRequired: 'Safe level check is crucial. Do not drive if pedal has to be pumped. Safe flatbed towing may be requested.'
      }
    ],
    engine: [
      {
        id: 'en-1',
        symptom: 'Yellow Check Engine Light is illuminated but vehicle drives normally',
        source: 'Minor electrical emission fault, faulty oxygen sensor, loose critical fuel gap, or vacuum leak.',
        severity: 'medium',
        costEstimateRange: '$89 (Pro scanner code extraction + diagnostic verification)',
        primaryServiceId: 'engine-diagnostics',
        actionRequired: 'Standard non-emergency scan. Plan to book diagnostic verification this week to prevent carbon buildup.'
      },
      {
        id: 'en-2',
        symptom: 'Check Engine Light is flashing yellow/red + severe shaking/shuddering',
        source: 'Severe engine cylinder misfire. Unburned fuel is venting into the exhaust, which will destroy the converter.',
        severity: 'critical',
        costEstimateRange: 'Requires physical inspection (Diagnostics code lookup starting at $89)',
        primaryServiceId: 'engine-diagnostics',
        actionRequired: 'PRUDENT ADVICE: Pull over safely. Shut down engine. Do not continue driving or you risk major mechanical engine or converter destruction.'
      }
    ],
    suspension: [
      {
        id: 'su-1',
        symptom: 'Car bounces multiple times and tilts radically over basic speed bumps',
        source: 'Shocks or struts are leaking hydraulic seal fluid, losing structural dampening resistance.',
        severity: 'medium',
        costEstimateRange: '$220 - $550+ (Shock absorber or strut assembly pair)',
        primaryServiceId: 'suspension-repair',
        actionRequired: 'Struts should be replaced in pairs. Avoid heavy loads. Schedule a physical undercarriage review.'
      },
      {
        id: 'su-2',
        symptom: 'Squeaking / popping sound when turning steering wheel at low speeds',
        source: 'Worn, ungreased lower ball joint or dry control arm bushing showing extreme rubber cracking.',
        severity: 'high',
        costEstimateRange: '$160 - $390+ (Ball joint or tie-rod replacement + alignment)',
        primaryServiceId: 'suspension-repair',
        actionRequired: 'A worn ball joint can wear completely loose, dropping the wheel on the road. Schedule alignment and repair quickly.'
      }
    ],
    maintenance: [
      {
        id: 'ma-1',
        symptom: 'Oil sticker says past mileage but indicator light is not on yet',
        source: 'Engine oil loses high-temperature lubrication boundaries over time, threatening internal timing chains.',
        severity: 'low',
        costEstimateRange: '$59 - $110 (Premium Oil & Filter service + multi point check)',
        primaryServiceId: 'oil-changes',
        actionRequired: 'Excellent preventative practice. Book synthetic or conventional fluid exchange to clear old sludge particles.'
      },
      {
        id: 'ma-2',
        symptom: 'Steering feels heavy or makes whining / humming noise at high turn locks',
        source: 'Aged, low hydraulic steering fluid level or power steering pump cavitation.',
        severity: 'medium',
        costEstimateRange: '$99 - $160 (Power steering fluid exchange/flush)',
        primaryServiceId: 'vehicle-maintenance',
        actionRequired: 'Check fluid reservoir level. Book fluid swap before pump component undergoes heat damage.'
      }
    ]
  };

  const currentCases = diagnosticDatabase[selectedSubsystem] || [];

  const handleSubsystemChange = (id: string) => {
    setSelectedSubsystem(id);
    setActiveDiagnosis(null);
  };

  const getSeverityBadgeColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-950 text-blue-400 border-blue-900';
      case 'medium': return 'bg-amber-950 text-amber-450 border-amber-900';
      case 'high': return 'bg-orange-950 text-orange-400 border-orange-900';
      case 'critical': return 'bg-red-950 text-red-400 border-red-900';
      default: return 'bg-bento-card-light text-neutral-400';
    }
  };

  return (
    <section className="py-20 bg-black border-t border-bento-border" id="estimator">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title area */}
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold text-bento-red uppercase tracking-widest block font-mono">DJA INTERACTIVE DIAGNOSIS</span>
          <h2 className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white uppercase">
            Auto Symptom <span className="text-bento-red">Analyzer Helper</span>
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm">
            Troubleshoot automotive signals online. Select your car's abnormal behavior zone to get honest diagnostics insights.
          </p>
        </div>

        {/* Diagnostic workspace layout */}
        <div className="bg-bento-card rounded-2xl border border-bento-border shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Column: Subsystem Toggles & Symptoms List */}
          <div className="md:col-span-12 lg:col-span-5 p-5 md:p-6 bg-black/80 border-r border-bento-border space-y-6">
            
            {/* Step 1 Selector */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 block font-mono">1. Select Affected System</span>
              <div className="grid grid-cols-2 gap-2">
                {subsystems.map(sub => (
                  <button
                    key={sub.id}
                    onClick={() => handleSubsystemChange(sub.id)}
                    className={`py-3.5 px-3 rounded-xl border text-xs font-bold tracking-wide uppercase transition text-center cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                      selectedSubsystem === sub.id
                        ? 'border-bento-red bg-bento-red/5 text-bento-red font-extrabold font-display'
                        : 'border-bento-border bg-bento-card text-neutral-400 hover:border-neutral-700 hover:text-white'
                    }`}
                  >
                    <span>{sub.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 Checklist selector */}
            <div className="space-y-3.5">
              <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 block font-mono">2. Choose Your Symptom Signals</span>
              <div className="space-y-2">
                {currentCases.map(cse => (
                  <button
                    key={cse.id}
                    onClick={() => setActiveDiagnosis(cse)}
                    className={`w-full p-4.5 rounded-xl border text-left text-xs transition cursor-pointer font-bold leading-normal flex items-start gap-3 ${
                      activeDiagnosis?.id === cse.id
                        ? 'border-bento-red bg-bento-card-light text-white'
                        : 'border-bento-border bg-bento-card text-neutral-400 hover:border-neutral-800 hover:text-neutral-200'
                    }`}
                  >
                    <ChevronRight className={`h-4.5 w-4.5 shrink-0 transition ${
                      activeDiagnosis?.id === cse.id ? 'text-bento-red translate-x-0.5' : 'text-neutral-600'
                    }`} />
                    <span>{cse.symptom}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Diagnostic Feedback report */}
          <div className="md:col-span-12 lg:col-span-7 p-6 md:p-8 flex flex-col justify-between bg-black/40 min-h-[350px]">
            <AnimatePresence mode="wait">
              {activeDiagnosis ? (
                <motion.div
                  key={activeDiagnosis.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6 flex-1 flex flex-col justify-between"
                  id="estimator-report-view"
                >
                  <div className="space-y-4">
                    {/* Header line with caution tags */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-bento-border">
                      <span className="text-[10px] uppercase font-black tracking-widest text-bento-red font-mono">PRE-DIAGNOSIS HEALTH REPORT</span>
                      <span className={`text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 border rounded-md ${getSeverityBadgeColor(activeDiagnosis.severity)}`}>
                        {activeDiagnosis.severity} risk severity
                      </span>
                    </div>

                    {/* Explainer */}
                    <div className="space-y-1.5 text-xs">
                      <p className="text-neutral-500 font-medium font-mono uppercase tracking-widest text-[9px]">Likely Mechanic Source:</p>
                      <p className="text-white text-sm bg-neutral-950 p-4 rounded-xl border border-bento-border leading-relaxed font-semibold">
                        {activeDiagnosis.source}
                      </p>
                    </div>

                    {/* Advice */}
                    <div className="space-y-1 text-xs">
                      <p className="text-bento-red font-bold uppercase tracking-wider flex items-center gap-1 font-mono">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" /> Action Advised:
                      </p>
                      <p className="text-neutral-300 leading-relaxed">
                        {activeDiagnosis.actionRequired}
                      </p>
                    </div>
                  </div>

                  {/* Actions & pricing */}
                  <div className="space-y-4 pt-4 border-t border-bento-border">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div>
                        <span className="text-[10px] text-neutral-500 block uppercase tracking-wider font-mono">DJA Repair Estimate</span>
                        <span className="text-white font-mono text-base font-black">{activeDiagnosis.costEstimateRange}</span>
                      </div>
                      <button
                        onClick={() => onSelectService(activeDiagnosis.primaryServiceId)}
                        className="w-full sm:w-auto bg-bento-red hover:bg-bento-red-hover text-white font-bold font-mono text-xs uppercase tracking-widest px-6 py-4 rounded-xl shadow-lg shadow-bento-red/10 active:translate-y-0.5 transition cursor-pointer flex items-center justify-center gap-2"
                      >
                        <span>Schedule Inspection</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-[10px] text-neutral-500 leading-normal">
                      * Pre-estimates are calculated as regional averages in Niagara Falls. Final, accurate on-hoist pricing requires certified mechanic inspection.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col justify-center items-center text-center p-8 space-y-4" id="estimator-empty-view">
                  <div className="w-14 h-14 bg-bento-card text-neutral-600 rounded-full border border-bento-border flex items-center justify-center shadow-lg">
                    <RefreshCw className="h-6 w-6 stroke-[1.5] text-bento-red" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-display font-black text-neutral-200 uppercase tracking-widest font-mono">Diagnostics System Ready</h4>
                    <p className="text-xs text-neutral-500 max-w-sm leading-relaxed">
                      Select an affected vehicle subsystem on the left, then click your observed signs to generate a likely cause report.
                    </p>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
