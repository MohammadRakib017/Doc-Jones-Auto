import { Service, WhyChooseUsFeature, ProcessStep, Testimonial, FaqItem } from './types';

export const BUSINESS_INFO = {
  name: 'Doc Jones Auto',
  phone: '+1 (905) 321-0520',
  phoneDisplay: '(905) 321-0520',
  email: 'docjonesauto@hotmail.com',
  address: '4169 Stanley Ave, Niagara Falls, ON L2E 4Z2, Canada',
  addressShort: '4169 Stanley Ave, Niagara Falls, ON',
  facebook: 'https://www.facebook.com/docjonesauto/',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 5:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 1:00 PM (By Appointment)' },
    { days: 'Sunday', time: 'Closed' }
  ]
};

export const IMAGES = {
  hero: '/src/assets/images/hero_automotive_bay_1781365951296.jpg',
  brakes: '/src/assets/images/brake_repair_close_up_1781365967233.jpg',
  diagnostics: '/src/assets/images/engine_diagnostics_1781365978707.jpg',
  mechanic: '/src/assets/images/mechanic_trustworthy_1781365994077.jpg'
};

export const SERVICES: Service[] = [
  {
    id: 'auto-repair',
    title: 'Auto Repair',
    description: 'Complete repair solutions for domestic and imported vehicles, including steering, cooling systems, fuel delivery, and major mechanical operations.',
    longDescription: 'At Doc Jones Auto, we offer versatile mechanical auto repair services designed to keep your domestic or imported car, SUV, or truck running at peak safety and efficiency. From minor belt replacements to complex engine cooling and intake repairs, we use high-grade parts and industry-standard procedures to guarantee durable success.',
    icon: 'Wrench',
    priceEstimateRange: '$120 - $850+',
    symptoms: ['Squeaking or grinding noises', 'Leaking fluid in your driveway', 'Car pulls to one side', 'Loss of power during acceleration'],
    faq: {
      question: 'How do I know if my mechanical issue requires immediate attention?',
      answer: 'If you experience safety concerns like poor braking, severe pulling, thick smells, or smoke, please stop driving and have us inspect it immediately to prevent catastrophic vehicle damage.'
    }
  },
  {
    id: 'engine-diagnostics',
    title: 'Engine Diagnostics',
    description: 'Advanced computerized engine diagnostics to identify complex warning codes and performance faults quickly and accurately.',
    longDescription: 'When that glowing yellow Check Engine Light appears, it is your vehicle detecting a fault in its complex electrical or mechanical subsystems. Our cutting-edge computer diagnostics read those precise codes, followed by manual physical testing to confirm the exact root cause, saving you from unnecessary parts spending.',
    icon: 'Cpu',
    priceEstimateRange: '$89 - $149 (Diagnostics check)',
    symptoms: ['Check Engine Light illuminated', 'Engine sputtering or rough idling', 'Drastic decrease in fuel economy', 'Engine fails to turn over or struggles'],
    faq: {
      question: 'Will a diagnostics check fix the check engine light?',
      answer: 'A diagnostics check reads the error codes and determines the mechanical fault. Once identified, we provide a complete estimate for the physical repair required to fix the issue and permanently clear the light.'
    }
  },
  {
    id: 'brake-service',
    title: 'Brake Service',
    description: 'Brake system inspections, pad & rotor replacement, caliper service, fluid flushing, and crucial safety inspections.',
    longDescription: 'Your safety is our absolute priority. We perform comprehensive brake evaluations to check friction levels on pads, measure rotor wear, inspect master cylinders, and test lines for air or moisture. We install premium brake pads and high-durability rotors of exceptional caliber.',
    icon: 'Disc',
    priceEstimateRange: '$180 - $450 (per axle)',
    symptoms: ['Squealing, grinding, or squeaking noises', 'Soft or spongy brake pedal', 'Vibration in steering wheel while braking', 'Brake dashboard indicator warning light'],
    faq: {
      question: 'How often should my brake pads and rotors be replaced?',
      answer: 'Pads typically last between 40,000 to 75,000 km depending on driving habits. Rotors are evaluated at the same time and are either surfaced or replaced in pairs to ensure even braking friction.'
    }
  },
  {
    id: '4x4-repair',
    title: '4x4 Repair',
    description: 'Specialized diagnostic, repair, and transfer case maintenance services for robust 4WD and AWD modern drivetrain systems.',
    longDescription: '4WD and AWD systems utilize transfer cases, specific differentials, and specialized drive axles to navigate tough winter conditions and rugged Canadian terrain. We perform fluid changes, gear synchronization, electronic engagement troubleshooting, and locking hub repairs.',
    icon: 'Boxes',
    priceEstimateRange: '$150 - $900+',
    symptoms: ['Difficult shifting into four-wheel drive', 'Clunking or whining noises from undercarriage', 'Leaking differential or transfer case fluid', 'AWD system warning panel lights on'],
    faq: {
      question: 'How often should 4x4 transfer case fluid be changed?',
      answer: 'We recommend refreshing transfer case and differential fluids every 50,000 to 80,000 km to protect heavy gear assemblies from metal friction and heat breaking.'
    }
  },
  {
    id: 'suspension-repair',
    title: 'Suspension Repair',
    description: 'Expert replacement of shock absorbers, struts, steering links, sway bars, and control arms for an ultra-smooth, stable ride.',
    longDescription: 'A worn suspension is more than uncomfortable—it causes rapid shoe-wear on tires, decreases braking effectiveness, and makes emergency steering extremely dangerous. We install top-quality shock absorbers, struts, ball joints, outer tie rods, and bushings to keep you safely stable.',
    icon: 'Shield',
    priceEstimateRange: '$150 - $750',
    symptoms: ['Excessive bouncing over minor bumps', 'Loose or drifting steering wheel play', 'Uneven tire tread wear (scalloping)', 'Car sags noticeably in the front or rear'],
    faq: {
      question: 'Do I need a wheel alignment after getting suspension work?',
      answer: 'Yes. Replacing struts, shocks, control arms, or tie rods changes the wheel geometry. We highly recommend doing a proper wheel alignment afterward to prevent premature tire wear.'
    }
  },
  {
    id: 'electrical-repair',
    title: 'Electrical Repair',
    description: 'In-depth troubleshooting of car batteries, high-reliability alternators, starters, ignition modules, and underlying wiring systems.',
    longDescription: 'Modern cars are rolling computers powered by a complex network of electrical nodes. Failure of a main component like the alternator, starter, or battery can leave you stranded. We carry out precision amp-draw testing, charging health checks, and intricate harness wiring repairs.',
    icon: 'Zap',
    priceEstimateRange: '$90 - $600+',
    symptoms: ['Battery fails to hold a charge', 'Slow cranking when starting the car', 'Dimming headlights or flickering interior lights', 'Power windows, locks, or radio working intermittently'],
    faq: {
      question: 'How do I know if my battery or my alternator is the problem?',
      answer: 'A bad battery usually results in no start with a clicking sound. A bad alternator may start but the vehicle will stall shortly after, as it lacks the power to recharge the battery while running. We test both to be sure.'
    }
  },
  {
    id: 'oil-changes',
    title: 'Oil Changes',
    description: 'Quality conventional or advanced full-synthetic oil changes accompanied by premium filter swaps and a thorough 21-point safety inspection.',
    longDescription: 'The single most effective preventative maintenance routine to extend the lifespan of your engine is regular oil and filter changes. We drain old contaminated fluids, replace the oil filter, inspect other vehicle fluids under the hood, check air filtration, and inspect tires for safety.',
    icon: 'Droplet',
    priceEstimateRange: '$59 - $110',
    symptoms: ['Due mileage indicated on service sticker', 'Oil change dashboard notification light', 'Dark, gritty, or low engine oil level', 'Slightly noisy engine valves at startup'],
    faq: {
      question: 'Can I switch from conventional oil to synthetic oil?',
      answer: 'Yes, full synthetic oil provides far superior thermal protection in freezing winter temperatures and tight Canadian summers. It is compatible and highly recommended for modern engines.'
    }
  },
  {
    id: 'tune-ups',
    title: 'Tune-Ups',
    description: 'Replacing aging spark plugs, air filters, cabin filters, and optimizing ignition components for smooth acceleration and optimal fuel efficiency.',
    longDescription: 'Restore your vehicle back to its factory-spec mileage and responsive throttle power. We replace worn-out spark plugs, check ignition coils, refresh dirty engine and cabin air filters, and clean deposit-heavy throttle bodies to optimize combustion.',
    icon: 'Settings',
    priceEstimateRange: '$120 - $350',
    symptoms: ['Sluggish gas mileage or acceleration loss', 'Engine misfires or shakes at high speeds', 'Rough engine idling', 'Dull acceleration throttle response'],
    faq: {
      question: 'How often should my vehicle have a comprehensive tune-up?',
      answer: 'Typically, modern vehicles require new spark plugs and a tune-up every 80,000 to 120,000 kilometers, while standard air and cabin filters should be replaced annually.'
    }
  },
  {
    id: 'exhaust-repair',
    title: 'Exhaust Repair',
    description: 'Inspections, muffler repairs, exhaust pipe welding, hanger fixes, and replacement of compromised catalytic converters.',
    longDescription: 'A leaking exhaust system allows toxic carbon monoxide gas to enter the cabin and violates legal noise barriers. We repair exhaust cracks, replace leaking mufflers and resonator pipes, change broken exhaust hangers, and install proper catalytic converters to pass safety specs.',
    icon: 'Activity',
    priceEstimateRange: '$100 - $600+',
    symptoms: ['Unusually loud rumbling engine exhaust noise', 'Hissing or ticking noises when accelerating', 'Strong odor of fuel or exhaust inside cabin', 'Loose dragging metal under the car'],
    faq: {
      question: 'Is it dangerous to drive with an exhaust leak?',
      answer: 'Absolutely. Over time, an exhaust leak can compromise cabin air safety by venting dangerous fumes inside. It also reduces engine backpressure and impairs proper engine performance.'
    }
  },
  {
    id: 'vehicle-maintenance',
    title: 'Vehicle Maintenance',
    description: 'Custom mechanical pre-trip reviews, complete seasonal maintenance programs, and logbook compliance to extend vehicle longevity.',
    longDescription: 'Stay ahead of breakdown surprises. Our preventative maintenance packages include fluid evaluations (transmission, coolant, power steering, brakes), cabin comfort checks, visual belt inspections, and tire rotating to prolong tire longevity and defend your investment.',
    icon: 'ClipboardCheck',
    priceEstimateRange: '$99 - $300',
    symptoms: ['Planning a long road trip or seasonal travel', 'Preparing for freezing Niagara winter temperatures', 'Passing recommended manufacturer service milestones', 'Noticeable mileage tire tread unevenness'],
    faq: {
      question: 'Do I have to go to a major dealership to maintain my warranty?',
      answer: 'No. Licensed independent shops like Doc Jones Auto can perform all factory-recommended preventative maintenance, complete with logbook validation, keeping your warranty fully valid.'
    }
  }
];

export const WHY_CHOOSE_US_FEATURES: WhyChooseUsFeature[] = [
  {
    title: 'Experienced Technicians',
    description: 'Our licensed technicians bring highly refined skills and rigorous training to analyze and resolve issues on any vehicle make.',
    icon: 'UserCheck'
  },
  {
    title: 'Honest Recommendations',
    description: 'We adhere to strict integrity. We never pressure you into unnecessary parts or surprise fees—only practical, crucial safety fixes.',
    icon: 'HeartHandshake'
  },
  {
    title: 'Quality Parts',
    description: 'We install premium, trustworthy OEM or top-shelf aftermarket parts to guarantee lasting performance and safety standards.',
    icon: 'Award'
  },
  {
    title: 'Fast Turnaround',
    description: 'We operate efficiently with reliable workflows to complete diagnostics and repairs, minimizing your off-road downtime.',
    icon: 'Clock'
  },
  {
    title: 'Advanced Diagnostics',
    description: 'We leverage modern multi-vehicle software scanners and electrical testing rigs for precise, accurate error diagnosis.',
    icon: 'Binary'
  },
  {
    title: 'Customer Satisfaction',
    description: 'Building lifelong relationships based on trust, respect, transparent pricing, and robust results for the Niagara community.',
    icon: 'Smile'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Vehicle Inspection',
    description: 'Our multi-point review examines crucial structural areas, brakes, steering suspension, tires, and vital under-hood fluid levels.',
    details: 'Every car gets evaluated with precision safety checks. We look at wear levels, check for active fluid leaks, and inspect key functional parts to establish a complete vehicle health report.'
  },
  {
    step: 2,
    title: 'Exact Diagnosis',
    description: 'We combine computerized diagnostic tools with expert physical inspection to identify the precise underlying failure.',
    details: 'No guesswork here. Once codes are generated, we isolate and physically test those components to confirm what needs fixing and why, designing the most cost-efficient path.'
  },
  {
    step: 3,
    title: 'Repair & Service',
    description: 'Upon your explicit cost authorization, we perform the mechanical repairs using high-grade components and expert tools.',
    details: 'You hold full control. We do not touch a wrench until you sign off on the exact parts and labor cost. Repairs are performed carefully with strict adherence to manufacturer specifications.'
  },
  {
    step: 4,
    title: 'Quality Verification',
    description: 'We execute a physical road-test and systemic final checklist to guarantee that the repair is flawless and ready for delivery.',
    details: 'Before handed over, we clear old system codes, verify proper torque, and perform matching driving runs to ensure everything represents the elite standards of Doc Jones Auto.'
  }
];

export const REALISTIC_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Robert Hastings',
    rating: 5,
    date: '2 weeks ago',
    text: 'Doc Jones Auto is the most honest auto repair shop I have ever deal with. Took my Dodge Ram 1500 for a weird clunking sound in the suspension that another shop wanted $2,000 to fix. Doc Jones inspected it and found it was just a loose sway bar link! They fixed it for water change prices. Unbelievable integrity.',
    serviceReceived: 'Suspension Repair & Inspection',
    isVerified: true
  },
  {
    id: 't-2',
    name: 'Melissa Tremblay',
    rating: 5,
    date: '1 month ago',
    text: 'Required a diagnostic for a check engine light on my Honda Civic right before a family trip. They squeezed me into their busy Friday morning schedule, identified a bad oxygen sensor, replaced it right away within 2 hours, and had me back on the road. The crew is extremely transparent and friendly!',
    serviceReceived: 'Engine Diagnostics & Repair',
    isVerified: true
  },
  {
    id: 't-3',
    name: 'Arthur Miller',
    rating: 5,
    date: '3 months ago',
    text: 'I bring both our family SUV and my 4x4 truck here. Their 4x4 transfer case repair work is top-tier. They explain the issue, show you the old worn parts, and pricing is exceptionally fair compared to the big dealerships in Niagara Falls. Trustworthy mechanics can be hard to find, but these guys are the real deal.',
    serviceReceived: '4x4 System Repair & Maintenance',
    isVerified: true
  },
  {
    id: 't-4',
    name: 'Clara Johansson',
    rating: 5,
    date: '2 months ago',
    text: 'I was squeaking heavily every time I hit the brakes on Stanley Ave. Popped into Doc Jones Auto. They gave me a fair quote on replacement brake pads and premium rotors, explained the wear percentage, and got it finished the same afternoon. Very professional, safe drive now. Def returning!',
    serviceReceived: 'Complete Brake Service',
    isVerified: true
  }
];

export const SERVICE_AREAS = [
  'Niagara Falls',
  'St. Catharines',
  'Welland',
  'Fort Erie',
  'Thorold',
  'Niagara-on-the-Lake',
  'Niagara Region (Southern Ontario)'
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How often should I get my engine oil changed?',
    answer: 'For synthetic oil, we recommend every 8,000 to 10,000 kilometers or every 6 months. For traditional conventional oil, clean replacement should happen every 5,000 kilometers. Keeping clean oil defends your engine valves from metal wear.',
    category: 'Maintenance'
  },
  {
    id: 'faq-2',
    question: 'When should my brakes be inspected?',
    answer: 'Brake systems should undergo professional safety inspection at least once a year or every 20,000 kilometers. However, if you hear metal-on-metal squealing, grinding, or experience pedal pulsing, book an inspection immediately to stay safe.',
    category: 'Safety'
  },
  {
    id: 'faq-3',
    question: 'Why is my check engine light on and is it safe to drive?',
    answer: 'A check engine light is triggered by the computer detecting an emission, mechanical, or electrical failure. If the light remains steady, the car is safe to drive short-term but must be diagnosed. If the light flashes, pull over safely because major engine misfire could damage your exhaust system.',
    category: 'Diagnostics'
  },
  {
    id: 'faq-4',
    question: 'Do you service heavy SUV/truck 4x4 systems?',
    answer: 'Yes! We specialize in complete maintenance and differential, lock hub, and transfer case repair for 4x4 trucks and premium SUVs. Our expertise with winter climates in Niagara means we know exactly how to prep AWD & 4WD gears to succeed.',
    category: 'General'
  },
  {
    id: 'faq-5',
    question: 'How often should I schedule standard vehicle preventative maintenance?',
    answer: 'We suggest a seasonal review twice a year—once before severe Canadian winter temperatures hit and once before hot summer months. Simple checks on fluid freeze points, battery output, and tire pressures prevent costly roadside breakdown events.',
    category: 'Maintenance'
  },
  {
    id: 'faq-6',
    question: 'Do you provide diagnostic estimates before structural repairs are performed?',
    answer: 'Absolutely. We will diagnose the issue and provide a comprehensive itemized estimate for parts and labor. We NEVER perform repair operations without your direct, informed cost consent first.',
    category: 'Billing'
  }
];
