import React, { useState, useMemo } from 'react';
import {
  Clock,
  Sun,
  Moon,
  Zap,
  Truck,
  Dumbbell,
  Activity,
  Bed,
  Droplet,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Flame,
  Calendar,
  X
} from 'lucide-react';
import { DailyShiftCheckIn, DriverAccount } from '../types';
import { getLocalDateString } from '../lib/auth';
import { ActiveNavTab } from './BrandHeader';

interface DailyShiftCheckInModalProps {
  isOpen: boolean;
  driver: Omit<DriverAccount, 'passwordHash'>;
  existingPlan?: DailyShiftCheckIn | null;
  onSavePlan: (plan: DailyShiftCheckIn, launchProtocolNow: boolean) => void;
  onClose?: () => void;
}

export const DailyShiftCheckInModal: React.FC<DailyShiftCheckInModalProps> = ({
  isOpen,
  driver,
  existingPlan,
  onSavePlan,
  onClose
}) => {
  const [estimatedShiftHours, setEstimatedShiftHours] = useState<number>(
    existingPlan?.estimatedShiftHours ?? 11
  );
  const [workoutTiming, setWorkoutTiming] = useState<'before-shift' | 'after-shift' | 'dock-staging'>(
    existingPlan?.workoutTiming ?? 'before-shift'
  );
  const [energyLevel, setEnergyLevel] = useState<'fresh' | 'moderate' | 'fatigued'>(
    existingPlan?.energyLevel ?? 'fresh'
  );
  const [equipmentContext, setEquipmentContext] = useState<
    'rig-rest-stop' | 'in-cab-db' | 'commercial-gym' | 'dock-bay' | 'flatbed-otr'
  >(existingPlan?.equipmentContext ?? 'rig-rest-stop');

  // Dynamically compute the tactical Plan of Action based on shift length, timing (before vs after shift), and energy
  const generatedPlan = useMemo((): DailyShiftCheckIn => {
    const today = getLocalDateString();
    const isHeavyHaulDay = estimatedShiftHours >= 12;
    const isMediumDay = estimatedShiftHours >= 9 && estimatedShiftHours < 12;

    let recommendedTab: DailyShiftCheckIn['recommendedTab'] = 'rest-stop';
    let recommendedTitle = 'Rest Stop 4-Day Split (20-Min Rig Anchor)';
    let recommendedDurationMinutes = 20;
    let tacticalDirective = '';

    // Determine protocol and duration based on Before vs After Shift + Shift Hours
    if (workoutTiming === 'before-shift') {
      if (equipmentContext === 'flatbed-otr') {
        recommendedTab = 'flatbed-ready';
        recommendedTitle = 'Pre-Trip Flatbed Ready: 5-Week OTR Hitch Session';
        recommendedDurationMinutes = isHeavyHaulDay ? 25 : 30;
        tacticalDirective = `Pre-Trip Flatbed Ignition before your ${estimatedShiftHours}h shift: Knock out your 25–30 min Flatbed Ready hitch session (cab step, heavy band & bodyweight) plus the 5-minute hip/hamstring reset before strapping and rolling out.`;
      } else if (equipmentContext === 'commercial-gym' && !isHeavyHaulDay) {
        recommendedTab = 'road-warrior';
        recommendedTitle = 'Pre-Trip Road Warrior Gym Split (Push / Pull / Legs)';
        recommendedDurationMinutes = 35;
        tacticalDirective = `Pre-Trip Ignition before your ${estimatedShiftHours}h shift: Hit 35 mins of compound lifts before rolling out so your metabolism burns clean across the highway leg and you can crash straight into your sleeper berth tonight.`;
      } else if (equipmentContext === 'in-cab-db') {
        recommendedTab = 'light-db';
        recommendedTitle = 'Pre-Trip In-Cab Light Dumbbell Activation';
        recommendedDurationMinutes = isHeavyHaulDay ? 15 : 20;
        tacticalDirective = `Pre-Trip Bunk Activation (${recommendedDurationMinutes}m): Prime your shoulders, core, and glutes inside the cab before starting your ${estimatedShiftHours}-hour clock. Zero post-drive willpower required tonight.`;
      } else if (equipmentContext === 'dock-bay') {
        recommendedTab = 'dock-drills';
        recommendedTitle = 'Pre-Trip Dock & Trailer 10-Min Primer';
        recommendedDurationMinutes = 10;
        tacticalDirective = `Long ${estimatedShiftHours}h Shift Ahead: Execute a fast 10-minute high-cadence primer beside your rig during pre-trip inspection to lock in posture and blood flow before climbing into the seat.`;
      } else {
        recommendedTab = 'rest-stop';
        recommendedTitle = isHeavyHaulDay
          ? 'Pre-Trip 15-Min Grab Rail & Tire Express Split'
          : 'Pre-Trip Rest Stop 4-Day Split (20-Min Full Protocol)';
        recommendedDurationMinutes = isHeavyHaulDay ? 15 : 20;
        tacticalDirective = isHeavyHaulDay
          ? `Heavy ${estimatedShiftHours}h Driving Window: Knock out a focused 15-minute Pre-Shift Rest Stop session right after your pre-trip inspection. Once your 14-hour DOT clock closes tonight, focus 100% on sleep.`
          : `Optimal Pre-Trip Window (${estimatedShiftHours}h shift): Knock out your 20-minute Rest Stop Protocol before leaving the lot so your workout is banked in the logbook before mile 1.`;
      }
    } else if (workoutTiming === 'after-shift') {
      if (isHeavyHaulDay || energyLevel === 'fatigued') {
        recommendedTab = 'hos-recovery';
        recommendedTitle = 'Post-Shift Lumbar Decompression & Sleeper Berth Reset';
        recommendedDurationMinutes = 12;
        tacticalDirective = `Post-Shift Recovery Directive (${estimatedShiftHours}h haul): After ${estimatedShiftHours} hours of road vibration, skip heavy CNS loading tonight. Run the 12-minute Lumbar & Hip Flexor Decompression routine before your 10-hour sleeper berth reset.`;
      } else if (equipmentContext === 'flatbed-otr') {
        recommendedTab = 'flatbed-ready';
        recommendedTitle = 'Post-Shift Flatbed Ready: 5-Week OTR Hitch Session';
        recommendedDurationMinutes = 30;
        tacticalDirective = `Post-Shift Flatbed Yard Conditioning (${estimatedShiftHours}h haul): Park for your 10-hour break, execute your next Flatbed Ready day (scale ability level to Beginner if you tarped heavy loads today), and finish with the Daily 5-Minute Pre/Post-Trip Reset.`;
      } else if (equipmentContext === 'in-cab-db') {
        recommendedTab = 'light-db';
        recommendedTitle = 'Post-Shift Sleeper Berth Dumbbell Hypertrophy';
        recommendedDurationMinutes = 20;
        tacticalDirective = `Post-Shift In-Cab Protocol: Once parked for your 10-hour break after your ${estimatedShiftHours}h run, run 20 minutes of Light DB work in the bunk to flush road stiffness before dinner and sleep.`;
      } else if (equipmentContext === 'commercial-gym') {
        recommendedTab = 'road-warrior';
        recommendedTitle = 'Post-Shift Road Warrior Gym Session (53\' Staging)';
        recommendedDurationMinutes = isMediumDay ? 30 : 40;
        tacticalDirective = `Post-Shift Iron Session: Stage at a verified 53' gym lot after your ${estimatedShiftHours}h shift for a ${recommendedDurationMinutes}-minute hypertrophy session and hot shower before hitting the bunk.`;
      } else {
        recommendedTab = 'rest-stop';
        recommendedTitle = 'Post-Shift Rest Stop Decompression & Strength Split';
        recommendedDurationMinutes = 20;
        tacticalDirective = `Post-Shift Rig Anchor Session: Immediately after pulling the yellow air brake valve at the end of your ${estimatedShiftHours}h shift, step out for 20 minutes of grab-rail rows and tire squats before eating.`;
      }
    } else {
      // Mid-shift / Dock Door Staging
      recommendedTab = 'dock-drills';
      recommendedTitle = 'Mid-Shift Dock Door 8-Min Metabolic Micro-Drill';
      recommendedDurationMinutes = 8;
      tacticalDirective = `Mid-Shift Detention Strategy (${estimatedShiftHours}h total day): Don't wait until exhaustion tonight. Use your 30-minute DOT break or dock loading wait to hammer an 8-minute micro-drill beside the trailer.`;
    }

    // Calculate daily hydration target based on shift duration
    const hydrationTargetOz = Math.round(72 + estimatedShiftHours * 4.5);

    return {
      date: today,
      estimatedShiftHours,
      workoutTiming,
      energyLevel,
      equipmentContext,
      recommendedTab,
      recommendedTitle,
      recommendedDurationMinutes,
      hydrationTargetOz,
      tacticalDirective,
      completedAt: new Date().toISOString()
    };
  }, [estimatedShiftHours, workoutTiming, energyLevel, equipmentContext]);

  if (!isOpen) return null;

  const getShiftIntensityBadge = (hours: number) => {
    if (hours <= 8) {
      return {
        label: 'SHORT / LOCAL HAUL (6–8 HRS)',
        color: 'bg-emerald-950/80 text-emerald-400 border-emerald-600/50',
        advice: 'High training window open before or after shift.'
      };
    }
    if (hours <= 11) {
      return {
        label: 'STANDARD OTR LINEHAUL (9–11 HRS)',
        color: 'bg-amber-950/80 text-amber-300 border-amber-500/50',
        advice: 'Pre-shift training recommended to beat evening road fatigue.'
      };
    }
    return {
      label: 'MAX DOT 14-HR GRIND (12–14 HRS)',
      color: 'bg-rose-950/80 text-rose-300 border-rose-500/50',
      advice: 'Keep workouts 10–15 mins Pre-Shift or focus on Post-Shift lumbar decompression.'
    };
  };

  const shiftBadge = getShiftIntensityBadge(estimatedShiftHours);

  return (
    <div className="fixed inset-0 z-50 bg-[#07090D]/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="w-full max-w-2xl bg-[#0F131B] border-2 border-[#FF6B00] rounded-3xl shadow-[0_0_50px_rgba(255,107,0,0.2)] overflow-hidden my-auto relative animate-in fade-in zoom-in-95 duration-200">
        {/* Top Accent Strip */}
        <div className="h-2 w-full bg-gradient-to-r from-[#FF6B00] via-amber-400 to-emerald-500" />

        {/* Header */}
        <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-[#1D2534] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#18202E] border border-[#FF6B00]/60 flex items-center justify-center shadow-lg">
              <Clock className="w-6 h-6 text-[#FF6B00]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-[#FF6B00]">
                  DAILY PRE-TRIP CHECK-IN • {getLocalDateString()}
                </span>
                <span className="text-[10px] font-tactical bg-emerald-950/80 text-emerald-400 border border-emerald-700/50 px-2 py-0.2 rounded uppercase font-bold">
                  1st Login Dispatch
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-white font-heading uppercase tracking-wide">
                Set Today's Driving Shift & Workout Game Plan
              </h2>
            </div>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-[#161C28] hover:bg-[#222B3D] text-slate-400 hover:text-white border border-[#293447] transition shrink-0"
              title="Close check-in"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Form Body */}
        <div className="p-5 sm:p-7 space-y-6 max-h-[78vh] overflow-y-auto">
          {/* 1. Estimate Driving / On-Duty Shift Length */}
          <div className="space-y-3 bg-[#131924] border border-[#222C3F] rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <label className="text-xs font-mono font-black uppercase tracking-wider text-slate-300 block">
                  1. How Long Is Your Estimated Shift Today?
                </label>
                <p className="text-[11px] text-slate-400 font-tactical">
                  Total driving + on-duty dock time (DOT 11h drive / 14h window)
                </p>
              </div>
              <div className="flex items-baseline gap-1 bg-[#0B0E14] border border-[#FF6B00]/50 px-3.5 py-1.5 rounded-xl">
                <span className="text-2xl font-black font-mono text-[#FF6B00]">
                  {estimatedShiftHours}
                </span>
                <span className="text-xs font-mono font-bold text-slate-300 uppercase">HRS</span>
              </div>
            </div>

            <input
              type="range"
              min={6}
              max={14}
              step={1}
              value={estimatedShiftHours}
              onChange={(e) => setEstimatedShiftHours(Number(e.target.value))}
              className="w-full accent-[#FF6B00] cursor-pointer h-2.5 bg-[#0A0D12] rounded-lg"
            />

            {/* Quick Hour Presets */}
            <div className="grid grid-cols-4 gap-2 pt-1">
              {[
                { hrs: 8, label: '8h Local/Short' },
                { hrs: 10, label: '10h Regional' },
                { hrs: 11, label: '11h Full Drive' },
                { hrs: 14, label: '14h Max DOT' }
              ].map((preset) => (
                <button
                  key={preset.hrs}
                  type="button"
                  onClick={() => setEstimatedShiftHours(preset.hrs)}
                  className={`py-2 px-2 rounded-xl font-tactical text-xs font-bold uppercase border transition ${
                    estimatedShiftHours === preset.hrs
                      ? 'bg-[#FF6B00] text-[#0A0D12] border-[#FF6B00] shadow-md'
                      : 'bg-[#0C1017] text-slate-300 border-[#232D40] hover:border-slate-500'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className={`mt-2 px-3 py-2 rounded-xl border text-xs font-tactical flex items-center justify-between gap-2 ${shiftBadge.color}`}>
              <span className="font-black uppercase tracking-wider">{shiftBadge.label}</span>
              <span className="text-[11px] opacity-90">{shiftBadge.advice}</span>
            </div>
          </div>

          {/* 2. Workout Timing: Before Shift vs After Shift vs Mid-Shift Dock */}
          <div className="space-y-2.5">
            <label className="text-xs font-mono font-black uppercase tracking-wider text-slate-300 block">
              2. When Do You Want To Execute Your Workout Today?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setWorkoutTiming('before-shift')}
                className={`p-3.5 rounded-2xl border-2 text-left transition flex flex-col justify-between gap-2 ${
                  workoutTiming === 'before-shift'
                    ? 'bg-[#FF6B00]/15 border-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/10'
                    : 'bg-[#131924] border-[#212B3D] text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Sun className={`w-5 h-5 ${workoutTiming === 'before-shift' ? 'text-[#FF6B00]' : 'text-amber-400'}`} />
                  {estimatedShiftHours >= 11 && (
                    <span className="text-[9px] font-mono font-black uppercase px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-600/40">
                      BEST FOR {estimatedShiftHours}H
                    </span>
                  )}
                </div>
                <div>
                  <div className="font-heading font-black text-sm uppercase">Before My Shift</div>
                  <p className="text-[11px] text-slate-400 font-tactical leading-snug mt-0.5">
                    Pre-trip ignition before rolling out. Done before fatigue hits.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setWorkoutTiming('after-shift')}
                className={`p-3.5 rounded-2xl border-2 text-left transition flex flex-col justify-between gap-2 ${
                  workoutTiming === 'after-shift'
                    ? 'bg-[#FF6B00]/15 border-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/10'
                    : 'bg-[#131924] border-[#212B3D] text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Moon className={`w-5 h-5 ${workoutTiming === 'after-shift' ? 'text-[#FF6B00]' : 'text-sky-400'}`} />
                  <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#1B2332] text-slate-300">
                    POST-HAUL
                  </span>
                </div>
                <div>
                  <div className="font-heading font-black text-sm uppercase">After My Shift</div>
                  <p className="text-[11px] text-slate-400 font-tactical leading-snug mt-0.5">
                    Decompress spine & train after parking for your 10h break.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setWorkoutTiming('dock-staging')}
                className={`p-3.5 rounded-2xl border-2 text-left transition flex flex-col justify-between gap-2 ${
                  workoutTiming === 'dock-staging'
                    ? 'bg-[#FF6B00]/15 border-[#FF6B00] text-white shadow-lg shadow-[#FF6B00]/10'
                    : 'bg-[#131924] border-[#212B3D] text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Zap className={`w-5 h-5 ${workoutTiming === 'dock-staging' ? 'text-[#FF6B00]' : 'text-emerald-400'}`} />
                  <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#1B2332] text-slate-300">
                    5-10M MICRO
                  </span>
                </div>
                <div>
                  <div className="font-heading font-black text-sm uppercase">Mid-Shift / Dock</div>
                  <p className="text-[11px] text-slate-400 font-tactical leading-snug mt-0.5">
                    Knock out a 5–10m drill during live loading or 30m DOT break.
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* 3. Staging & Readiness Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Equipment / Staging Context */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-black uppercase tracking-wider text-slate-300 block">
                3. Today's Staging / Gear Access
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'rig-rest-stop', label: 'Rig & Rest Stop', sub: 'Tires / Grab Rails' },
                  { id: 'flatbed-otr', label: 'Flatbed & Band', sub: '5-Wk OTR (Pro/Trial)' },
                  { id: 'in-cab-db', label: 'In-Cab Dumbbells', sub: 'Sleeper Bunk' },
                  { id: 'commercial-gym', label: 'Commercial Gym', sub: "53' Lot Access" },
                  { id: 'dock-bay', label: 'Dock Bay Only', sub: 'Bodyweight Micro' }
                ].map((eq) => (
                  <button
                    key={eq.id}
                    type="button"
                    onClick={() => setEquipmentContext(eq.id as DailyShiftCheckIn['equipmentContext'])}
                    className={`p-2.5 rounded-xl border text-left transition ${
                      equipmentContext === eq.id
                        ? 'bg-[#FF6B00]/20 border-[#FF6B00] text-white'
                        : 'bg-[#131924] border-[#212B3D] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-xs font-tactical font-bold uppercase">{eq.label}</div>
                    <div className="text-[10px] text-slate-400 font-tactical">{eq.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Driver Readiness / Recovery Feel */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-black uppercase tracking-wider text-slate-300 block">
                4. Current Body & Spine Readiness
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'fresh', label: 'Fresh', sub: '8h+ Rest' },
                  { id: 'moderate', label: 'Stiff', sub: 'Tight Back' },
                  { id: 'fatigued', label: 'Beat Up', sub: 'Low Sleep' }
                ].map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setEnergyLevel(lvl.id as DailyShiftCheckIn['energyLevel'])}
                    className={`p-2.5 rounded-xl border text-center transition ${
                      energyLevel === lvl.id
                        ? 'bg-[#FF6B00]/20 border-[#FF6B00] text-white'
                        : 'bg-[#131924] border-[#212B3D] text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-xs font-tactical font-bold uppercase">{lvl.label}</div>
                    <div className="text-[10px] text-slate-400 font-tactical">{lvl.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generated Today's Plan of Action Blueprint Card */}
          <div className="bg-gradient-to-br from-[#161F2E] via-[#121824] to-[#0C1018] border-2 border-emerald-500/70 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#232F44] pb-2.5">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-mono font-black uppercase tracking-wider">
                  TODAY'S PLAN OF ACTION
                </span>
                <span className="text-xs font-tactical font-bold text-amber-300 uppercase">
                  {workoutTiming === 'before-shift'
                    ? 'PRE-SHIFT PROTOCOL'
                    : workoutTiming === 'after-shift'
                    ? 'POST-SHIFT PROTOCOL'
                    : 'MID-SHIFT MICRO DRILL'}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-emerald-400 font-bold">
                  {generatedPlan.recommendedDurationMinutes} MIN SESSION
                </span>
                <span className="text-sky-400 font-bold flex items-center gap-1">
                  <Droplet className="w-3.5 h-3.5" />
                  {generatedPlan.hydrationTargetOz} oz Water
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-black text-white font-heading uppercase tracking-wide">
                {generatedPlan.recommendedTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 font-tactical leading-relaxed mt-1">
                {generatedPlan.tacticalDirective}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-7 py-4 bg-[#0A0D13] border-t border-[#1D2534] flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSavePlan(generatedPlan, false)}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#161D2A] hover:bg-[#202A3C] text-slate-200 border border-[#2B374E] font-tactical font-bold text-xs uppercase tracking-wider transition"
          >
            Save Plan to Dashboard for Later
          </button>

          <button
            type="button"
            onClick={() => onSavePlan(generatedPlan, true)}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF6B00] to-emerald-500 hover:from-[#FF8526] hover:to-emerald-400 text-[#090C10] font-tactical font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-[#FF6B00]/25 transition flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <span>Lock In Plan & Open Protocol</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
        </div>
      </div>
    </div>
  );
};
