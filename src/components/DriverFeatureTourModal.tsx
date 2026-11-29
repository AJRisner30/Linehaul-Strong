import React, { useState } from 'react';
import {
  Activity,
  Dumbbell,
  MapPin,
  Zap,
  Utensils,
  Bed,
  Droplet,
  Award,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  X,
  ShieldCheck,
  Sparkles,
  Truck,
  Clock,
  WifiOff,
  Megaphone
} from 'lucide-react';
import { ActiveNavTab } from './BrandHeader';

interface DriverFeatureTourModalProps {
  isOpen: boolean;
  isAdmin: boolean;
  driverName?: string;
  onCompleteTour: (navigateToTab?: ActiveNavTab) => void;
}

interface TourStep {
  id: string;
  stepLabel: string;
  title: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
  accentColor: string;
  description: string;
  keyBullets: string[];
  targetTab: ActiveNavTab;
  ctaPreviewLabel: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome-command',
    stepLabel: 'STEP 1 OF 8 • TACTICAL OVERVIEW',
    title: 'Welcome to Linehaul Strong Command',
    subtitle: 'Built by Coach AJ Risner (ISSA Elite Trainer) for Heavy Haul & OTR Operators',
    icon: Truck,
    accentColor: 'from-[#FF6B00] to-amber-500',
    description:
      'Every protocol in this system is engineered around DOT Hours-of-Service (HOS) clocks, tight sleeper berths, rest area staging, and 0-bars rural dead zones.',
    keyBullets: [
      'Daily Shift Check-In builds your custom Pre-Shift or Post-Shift game plan based on your estimated driving hours.',
      '100% Offline Capable: Runs with zero cellular signal at rural truck stops and mountain passes.',
      'Designed to eliminate lumbar compression, hip stiffness, and highway fatigue.'
    ],
    targetTab: 'rest-stop',
    ctaPreviewLabel: 'Explore Rest Stop Split'
  },
  {
    id: 'rest-stop-light-db',
    stepLabel: 'STEP 2 OF 8 • RIG & IN-CAB TRAINING',
    title: 'Rest Stop 4-Day Split & In-Cab Dumbbells',
    subtitle: 'Turn your rig tires, grab rails, cab steps, and sleeper bunk into a gym',
    icon: Activity,
    accentColor: 'from-[#FF6B00] to-orange-600',
    description:
      'No gym nearby? Use your tractor-trailer as an immovable structural anchor or train right inside your sleeper berth during poor weather.',
    keyBullets: [
      'Rest Stop 4-Day Split: Heavy calisthenics, grab-rail rows, tire step squats, and core decompression.',
      'Light DB Anywhere: 3-Day sleeper bunk & cab-step hypertrophy using a pair of stowed dumbbells.',
      'Interactive Workout Runner with set timers, audio cues, and automatic calorie & logbook tracking.'
    ],
    targetTab: 'light-db',
    ctaPreviewLabel: 'Preview In-Cab DB Split'
  },
  {
    id: 'flatbed-ready-otr',
    stepLabel: 'STEP 3 OF 8 • FLATBED CONDITIONING (PRO & TRIAL)',
    title: 'Flatbed Ready: 5-Week OTR Hitch Program',
    subtitle: 'Road & Yard Strength, Mobility, and Securement Conditioning for Flatbed Drivers',
    icon: Truck,
    accentColor: 'from-[#FF6B00] to-amber-400',
    description:
      'Engineered for 4-to-5-week OTR dispatch cycles and flatbed orientation prep—building capacity for 80–120 lb tarps, stubborn winch bars, 4-inch straps, and 5-foot deck climbs using bodyweight, a heavy band, and a step.',
    keyBullets: [
      'Interactive 5-Week OTR Progression Roadmap: Break-In → Volume Build → Time Under Tension → Peak Yard Capacity → Home-Time Deload.',
      '4-Day Split: Tarp Haul & Deck Climb, Winch Bar & Strap Throw, Load Securement & Anti-Rotation, and Day 4 Tarp Conditioning Metcon.',
      'Full Beginner / Intermediate / Advanced ability calibration + Daily 5-Minute Pre/Post-Trip Reset (Pro $30 & 14-Day Free Trial).'
    ],
    targetTab: 'flatbed-ready',
    ctaPreviewLabel: 'Preview Flatbed Ready 5-Wk'
  },
  {
    id: 'road-warrior-gym-gps',
    stepLabel: 'STEP 4 OF 8 • COMMERCIAL GYM & 53\' PARKING GPS',
    title: 'Road Warrior 3-Day Gym Split & 53\' Semi Parking GPS',
    subtitle: 'Full commercial iron protocols paired with verified 53-foot tractor-trailer staging',
    icon: MapPin,
    accentColor: 'from-amber-500 to-emerald-500',
    description:
      'When your reset or route lets you hit Planet Fitness, Anytime Fitness, or Gold’s Gym, never guess where you can legally park a 53-foot combo.',
    keyBullets: [
      'Road Warrior 3-Day Split: High-efficiency Push, Pull, and Legs routines built for commercial gym equipment.',
      'Gyms & 53\' Truck Parking GPS: Verified corridor directory showing dedicated semi lots, adjacent truck stops (<0.5 mi walk), and satellite views.',
      'One-tap Google Maps turn-by-turn navigation straight to the truck staging entrance.'
    ],
    targetTab: 'hub-runner',
    ctaPreviewLabel: 'Preview 53\' Gym Parking GPS'
  },
  {
    id: 'dock-door-drills',
    stepLabel: 'STEP 5 OF 8 • LIVE LOADING MICRO-WORKOUTS',
    title: 'Dock Door 5–10 Min Micro-Drills',
    subtitle: 'Turn wasted shipper/receiver detention time into rapid metabolic conditioning',
    icon: Zap,
    accentColor: 'from-[#FF6B00] to-rose-500',
    description:
      'Stuck waiting on a green light at the loading dock? Run a 5-to-10 minute tactical micro-drill right beside your trailer or inside the cab.',
    keyBullets: [
      'High-cadence interval timers engineered to wake up your nervous system without drenching your work shirt.',
      'Decompresses spinal discs after long miles before you climb back into the driver seat.',
      'Logs directly to your driver telemetry and streak tracker.'
    ],
    targetTab: 'dock-drills',
    ctaPreviewLabel: 'Preview Dock Door Drills'
  },
  {
    id: 'cab-galley-nutrition',
    stepLabel: 'STEP 6 OF 8 • 12V GALLEY & FUEL STOP GRADES',
    title: 'Cab-Galley 12V Recipes & Truck Stop Health Grades',
    subtitle: 'High-protein meals cooked in your bunk + A-to-F scorecards for Pilot, Love’s & TA',
    icon: Utensils,
    accentColor: 'from-emerald-500 to-teal-500',
    description:
      'Ditch the roller-grill sodium bombs that spike blood pressure before your DOT physical renewal.',
    keyBullets: [
      '12V RoadPro Skillet, Inverter Microwave & Slow Cooker high-protein, low-sodium bunk recipes.',
      'Green-Light / Red-Light food grades for Love’s, Pilot Flying J, TA/Petro, and Walmart staging runs.',
      'Macro breakdowns designed to keep you lean and alert across 600-mile legs.'
    ],
    targetTab: 'nutrition',
    ctaPreviewLabel: 'Preview Cab-Galley & Fuel'
  },
  {
    id: 'hos-recovery-hydration',
    stepLabel: 'STEP 7 OF 8 • HOS SLEEP & HYDRATION TIMING',
    title: 'HOS Sleep Architecture & Hydration Stop Calculator',
    subtitle: 'Counteract seat vibration and sync fluid intake with scheduled fuel stops',
    icon: Bed,
    accentColor: 'from-sky-500 to-indigo-500',
    description:
      'Optimize your 10-hour sleeper berth reset and stay hydrated without unscheduled restroom stops that ruin your delivery window.',
    keyBullets: [
      'HOS Recovery Tracker: Calculates readiness score from sleep hours, reefer/APU vibration, and lumbar stiffness.',
      '5-Minute Pre-Bunk Decompression routines to unlock tight hip flexors before sleeping.',
      'Hydration Stop Calculator: Exact oz/hour sip milestones synced to your drive leg and ambient heat.'
    ],
    targetTab: 'hos-recovery',
    ctaPreviewLabel: 'Preview HOS Recovery'
  },
  {
    id: 'custom-coach-plan',
    stepLabel: 'STEP 8 OF 8 • 1-ON-1 COACH AJ CUSTOM PLAN',
    title: '1-on-1 Custom Rig Programming & Logbook',
    subtitle: 'Personal biomechanics review and custom workout directives from Coach AJ Risner',
    icon: Award,
    accentColor: 'from-[#FF6B00] to-emerald-500',
    description:
      'Every rig, freight division, and driver body is different. Get bespoke programming tailored to your exact truck model, stowed gear, and joint history.',
    keyBullets: [
      'My Custom Plan: Submit your rig type, shift schedule, and pain points directly to Coach AJ Risner.',
      'Receive custom training days and coaching cues pushed straight to your driver vault.',
      'Complete Workout Logbook tracks your sessions, calories, and DOT medical readiness.'
    ],
    targetTab: 'custom-plan',
    ctaPreviewLabel: 'Preview Custom Coaching'
  }
];

export const DriverFeatureTourModal: React.FC<DriverFeatureTourModalProps> = ({
  isOpen,
  isAdmin,
  driverName,
  onCompleteTour
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!isOpen) return null;

  const step = TOUR_STEPS[currentStepIndex];
  const StepIcon = step.icon;
  const isFirst = currentStepIndex === 0;
  const isLast = currentStepIndex === TOUR_STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      onCompleteTour();
    } else {
      setCurrentStepIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirst) {
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#06080C]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="w-full max-w-2xl bg-[#0F131C] border-2 border-[#FF6B00] rounded-3xl shadow-[0_0_60px_rgba(255,107,0,0.25)] overflow-hidden my-auto relative animate-in fade-in zoom-in-95 duration-200">
        {/* Top Hazard Reflective Bar */}
        <div className={`h-2 w-full bg-gradient-to-r ${step.accentColor}`} />

        {/* Admin Promoter Mode Notice Banner */}
        {isAdmin && (
          <div className="bg-amber-500/15 border-b border-amber-500/40 px-4 py-2 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-amber-300 font-tactical font-bold uppercase tracking-wider">
              <Megaphone className="w-4 h-4 text-[#FF6B00] shrink-0 animate-bounce" />
              <span>Admin Promoter Mode Active: Always shown to you for demos & promo videos</span>
            </div>
            <span className="text-[10px] font-mono bg-amber-950/90 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded uppercase font-bold shrink-0">
              1-Time For Regular Drivers
            </span>
          </div>
        )}

        {/* Header Bar */}
        <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#1E2636] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#171E2B] border border-[#FF6B00]/60 flex items-center justify-center shadow-lg">
              <StepIcon className="w-6 h-6 text-[#FF6B00]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#FF6B00]">
                  {step.stepLabel}
                </span>
                {!isAdmin && (
                  <span className="text-[10px] font-tactical bg-emerald-950/80 text-emerald-400 border border-emerald-700/50 px-2 py-0.2 rounded uppercase font-bold">
                    New Driver Orientation
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white font-heading uppercase tracking-wide">
                {step.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onCompleteTour()}
            className="p-2 rounded-xl bg-[#161C28] hover:bg-[#222B3D] text-slate-400 hover:text-white border border-[#293447] transition shrink-0"
            title="Skip tour and proceed to daily shift check-in"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Pills */}
        <div className="px-5 sm:px-7 pt-4 flex items-center gap-1.5">
          {TOUR_STEPS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setCurrentStepIndex(idx)}
              aria-label={`Go to tour step ${idx + 1}`}
              className={`h-2 flex-1 rounded-full transition-all ${
                idx === currentStepIndex
                  ? 'bg-[#FF6B00] shadow-sm shadow-[#FF6B00]'
                  : idx < currentStepIndex
                  ? 'bg-emerald-500/70'
                  : 'bg-[#1E2636] hover:bg-[#2C374D]'
              }`}
            />
          ))}
        </div>

        {/* Main Content Body */}
        <div className="p-5 sm:p-7 space-y-5">
          <div className="bg-gradient-to-br from-[#151B26] to-[#0B0E14] border border-[#242F42] rounded-2xl p-4 sm:p-5 space-y-3">
            <p className="text-xs sm:text-sm font-tactical font-bold text-amber-300 uppercase tracking-wide">
              {step.subtitle}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-tactical">
              {step.description}
            </p>
          </div>

          {/* Key Feature Breakdown */}
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
              Operational Capabilities:
            </span>
            {step.keyBullets.map((bullet, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-[#121722] border border-[#1E2636] rounded-xl p-3"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-200 font-tactical leading-snug">
                  {bullet}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Jump to Feature Button */}
          <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-400 font-tactical">
              <WifiOff className="w-3.5 h-3.5 text-emerald-400" />
              <span>All features cached locally for 0-bars highway zones</span>
            </div>
            <button
              type="button"
              onClick={() => onCompleteTour(step.targetTab)}
              className="text-xs font-tactical font-bold text-[#FF6B00] hover:text-amber-300 underline flex items-center gap-1"
            >
              <span>{step.ctaPreviewLabel} Now</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="px-5 sm:px-7 py-4 bg-[#0B0E14] border-t border-[#1E2636] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
            <button
              type="button"
              onClick={handlePrev}
              disabled={isFirst}
              className={`px-3.5 py-2.5 rounded-xl font-tactical font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 border transition ${
                isFirst
                  ? 'opacity-40 cursor-not-allowed bg-[#12161F] text-slate-600 border-[#1C2230]'
                  : 'bg-[#151B26] hover:bg-[#1E2636] text-slate-200 border-[#2A354B]'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => onCompleteTour()}
              className="px-3.5 py-2.5 rounded-xl font-tactical font-bold text-xs uppercase tracking-wider text-slate-400 hover:text-white transition"
            >
              {isAdmin ? 'Close Promo Tour' : 'Skip Tour'}
            </button>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF6B00] to-amber-500 hover:from-[#FF8526] hover:to-amber-400 text-[#0A0D12] font-tactical font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-[#FF6B00]/25 transition flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <span>
              {isLast
                ? 'Finish Tour & Start Daily Shift Check-In'
                : `Next Feature (${currentStepIndex + 1}/${TOUR_STEPS.length})`}
            </span>
            <ChevronRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>
      </div>
    </div>
  );
};
