import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  AlertTriangle,
  HeartPulse,
  Droplet,
  Bed,
  Dumbbell,
  Activity,
  Zap,
  Utensils,
  Award,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Truck,
  Stethoscope,
  RefreshCw,
  Clock,
  CheckSquare,
  Square
} from 'lucide-react';
import {
  DotPhysicalAssessment,
  DotPhysicalFailureReasonId,
  DriverAccount,
  TrainingDay
} from '../types';
import { ActiveNavTab } from './BrandHeader';
import {
  REST_STOP_PROTOCOLS as PROTOCOL_DAYS,
  LIGHT_DB_PROTOCOLS as LIGHT_DB_DAYS,
  ROAD_WARRIOR_PROTOCOLS as ROAD_WARRIOR_DAYS,
  FLATBED_READY_PROTOCOLS as FLATBED_READY_DAYS
} from '../data/protocols';

interface DotPhysicalViewProps {
  currentDriver: Omit<DriverAccount, 'passwordHash'> | null;
  onNavigateToTab: (tab: ActiveNavTab) => void;
  onStartDayWorkout: (day: TrainingDay) => void;
  onAssessmentChange?: (assessment: DotPhysicalAssessment | null) => void;
}

interface FailureReasonConfig {
  id: DotPhysicalFailureReasonId;
  title: string;
  fmcsaThreshold: string;
  shortBadge: string;
  problemSummary: string;
  recommendedProgramName: string;
  recommendedTab: ActiveNavTab;
  recommendedTrainingDay: TrainingDay;
  secondaryTab: ActiveNavTab;
  secondaryLabel: string;
  turnaroundDays: string;
  tacticalExplanation: string;
  dailyActionChecklist: {
    id: string;
    label: string;
    detail: string;
  }[];
}

const FAILURE_REASON_CONFIGS: FailureReasonConfig[] = [
  {
    id: 'blood-pressure',
    title: 'High Blood Pressure / Hypertension',
    fmcsaThreshold: 'BP ≥ 140/90 mmHg (Stage 1: 1-Yr Card | ≥ 160/100: Temp/Disqualified)',
    shortBadge: 'BLOOD PRESSURE (≥140/90)',
    problemSummary: 'Prolonged sitting, high-sodium roller grill food, energy drinks, and cab stress elevate vascular resistance.',
    recommendedProgramName: 'Rest Stop Protocol — Day 4: Cardio Flush & Core Stability + Dock Door Drills',
    recommendedTab: 'rest-stop',
    recommendedTrainingDay: PROTOCOL_DAYS[3] || PROTOCOL_DAYS[0],
    secondaryTab: 'dock-drills',
    secondaryLabel: 'Open 5-10m Dock Door Cardio Drills',
    turnaroundDays: '14–21 Day Blood Pressure Drop Protocol',
    tacticalExplanation:
      'Rhythmic lower-body movement (brisk trailer laps, step-ups, and controlled breathing) dilates peripheral blood vessels and lowers systolic pressure by 8–14 mmHg when combined with a <2,000mg sodium Cab-Galley cut.',
    dailyActionChecklist: [
      {
        id: 'bp-1',
        label: 'Complete 20-Min Post-Shift Cardio & Core Decompression (Day 4 Routine)',
        detail: 'Flushes pooled lower-extremity blood and drops resting vascular tension after long driving blocks.'
      },
      {
        id: 'bp-2',
        label: 'Eliminate Roller Grill & Deli Meats (<1,800mg Sodium/Day)',
        detail: 'Switch to Cab-Galley Green-Light fresh proteins, hard-boiled eggs, and no-salt-added nuts.'
      },
      {
        id: 'bp-3',
        label: 'Cut Energy Drinks & Caffeine 6 Hours Before Exam / Sleeper Reset',
        detail: 'Pre-exam caffeine spikes systolic readings by 10–15 points inside the clinic.'
      },
      {
        id: 'bp-4',
        label: '5-Minute Box Breathing Before Cuff Inflation (4s In • 4s Hold • 6s Out)',
        detail: 'Activates the parasympathetic vagus nerve to stop "white-coat hypertension" at the clinic.'
      }
    ]
  },
  {
    id: 'blood-sugar',
    title: 'High Blood Sugar / A1C / Glucose in Urine',
    fmcsaThreshold: 'A1C > 8.0% or Uncontrolled Blood Glucose / Insulin Protocol Review',
    shortBadge: 'BLOOD SUGAR / A1C',
    problemSummary: 'Soda, sweet tea, and refined travel-center carbs sit in the bloodstream when skeletal muscles stay inactive for 11 hours.',
    recommendedProgramName: 'Rest Stop Protocol — Day 1: Lower Body & Hip Decompression (Glucose Sponge)',
    recommendedTab: 'rest-stop',
    recommendedTrainingDay: PROTOCOL_DAYS[0],
    secondaryTab: 'nutrition',
    secondaryLabel: 'Open Cab-Galley Zero-Spike Nutrition',
    turnaroundDays: '14–30 Day Insulin Sensitivity Protocol',
    tacticalExplanation:
      'Your glutes, quads, and hamstrings are the largest glucose sponges in your body. Performing 15 minutes of squats, lunges, and step-ups immediately after meals pulls sugar out of your bloodstream without needing extra insulin.',
    dailyActionChecklist: [
      {
        id: 'bg-1',
        label: 'Run Lower-Body Muscle Sponge Routine (Rest Stop Day 1 or Dock Squats)',
        detail: 'Contracts large leg muscle fibers to clear circulating blood glucose.'
      },
      {
        id: 'bg-2',
        label: '10-Minute Brisk Walk Around Trailer Lot After Every Meal',
        detail: 'Blunts post-meal blood sugar spikes by up to 30% before climbing back into the cab.'
      },
      {
        id: 'bg-3',
        label: 'Zero Liquid Sugar Rule (Swap Soda/Sweet Tea for Water + Electrolytes)',
        detail: 'Liquid fructose and sucrose trigger immediate urine glucose spillage during your DOT urinalysis.'
      },
      {
        id: 'bg-4',
        label: 'Anchor Every Meal with 35g+ Lean Protein First',
        detail: 'Eat protein and fiber before any carbohydrates to slow gastric absorption.'
      }
    ]
  },
  {
    id: 'bmi-sleep-apnea',
    title: 'BMI / Neck Circumference / Sleep Apnea Flag',
    fmcsaThreshold: 'BMI ≥ 35 kg/m² or Neck Circumference > 17" (Male) / > 16" (Female)',
    shortBadge: 'BMI / NECK / SLEEP APNEA',
    problemSummary: 'High BMI or neck circumference triggers mandatory Obstructive Sleep Apnea (OSA) testing and short-term 30-to-90-day conditional cards.',
    recommendedProgramName: 'Light DB In-Cab Anywhere — Day 1: Full-Body Metabolic Burn',
    recommendedTab: 'light-db',
    recommendedTrainingDay: LIGHT_DB_DAYS[0],
    secondaryTab: 'hos-recovery',
    secondaryLabel: 'Open HOS Sleep & Apnea Recovery',
    turnaroundDays: '30-Day Metabolic Fat-Loss & Airway Protocol',
    tacticalExplanation:
      'Combining daily high-density dumbbell circuits with high-protein Cab-Galley cooking strips visceral trunk fat and neck fluid retention while improving overnight sleeper-berth oxygen saturation.',
    dailyActionChecklist: [
      {
        id: 'osa-1',
        label: 'Complete 25-Min Light DB Metabolic Circuit 4x/Week',
        detail: 'Elevates resting metabolic burn without requiring a commercial gym.'
      },
      {
        id: 'osa-2',
        label: 'Maintain 500-Calorie Clean Deficit via 12V Cab-Galley Meals',
        detail: 'High-protein, low-sodium meals drop water retention around the neck and midsection rapidly.'
      },
      {
        id: 'osa-3',
        label: 'Elevate Sleeper Bunk Head 15° & Side-Sleep Position',
        detail: 'Prevents airway collapse during your 10-hour HOS sleeper reset (log CPAP compliance >4 hrs/night if prescribed).'
      },
      {
        id: 'osa-4',
        label: 'Hit 8,000+ Steps via Dock Door Drills & Rest Area Laps',
        detail: 'Consistent daily non-exercise movement accelerates waist and neck circumference reduction.'
      }
    ]
  },
  {
    id: 'back-mobility-lifting',
    title: 'Back, Spine, Joint Mobility, or Grip / Lifting Screen',
    fmcsaThreshold: 'Restricted Range of Motion, Herniated Disc Flare, or Weak Grip/Climb Clearance',
    shortBadge: 'BACK / SPINE / MOBILITY',
    problemSummary: 'Whole-body road vibration compresses lumbar discs, locks hip flexors, and weakens shoulder/grip stability needed for 3-point cab entry.',
    recommendedProgramName: 'Flatbed Ready OTR — Day 1: Posterior Chain & Lumbar Armor (or Rest Stop Day 3)',
    recommendedTab: 'flatbed-ready',
    recommendedTrainingDay: FLATBED_READY_DAYS[0],
    secondaryTab: 'rest-stop',
    secondaryLabel: 'Open Rest Stop Mobility & Core Split',
    turnaroundDays: '14-Day Spine Decompression & Grip Rebuild',
    tacticalExplanation:
      'Targeted hip-flexor opening, glute activation, and grab-rail dead-hangs restore lumbar disc space, eliminate sciatic nerve pinch, and rebuild ironclad 3-point cab climbing strength.',
    dailyActionChecklist: [
      {
        id: 'msk-1',
        label: 'Perform Cab-Step Hip Flexor Stretch & Lumbar Decompression Every Stop',
        detail: 'Releases psoas tension pulling on your L4-L5 and L5-S1 vertebrae.'
      },
      {
        id: 'msk-2',
        label: 'Run Posterior Chain & Core Bracing Routine 3x/Week',
        detail: 'Strengthens glutes, hamstrings, and transverse abdominis to act as a natural weight belt.'
      },
      {
        id: 'msk-3',
        label: 'Practice Strict 3-Point Contact Cab Entry & Exit (Never Jump From Steps)',
        detail: 'Jumping from the bottom cab step sends 5–7x bodyweight impact shock straight into your spine and knees.'
      },
      {
        id: 'msk-4',
        label: '2-Minute Grab-Rail Carry / Isometric Grip Hold',
        detail: 'Restores forearm and rotator cuff endurance for physical exam functional testing.'
      }
    ]
  },
  {
    id: 'cardio-heart-rate',
    title: 'Resting Heart Rate / Cardiovascular Conditioning',
    fmcsaThreshold: 'Elevated Resting Pulse (>100 BPM), Shortness of Breath, or Cardiac Clearance Hold',
    shortBadge: 'HEART RATE / CARDIO',
    problemSummary: 'Deconditioning, dehydration, and poor sleep keep resting heart rate elevated and slow pulse recovery after climbing into the exam room.',
    recommendedProgramName: 'Road Warrior 3-Day Gym Plan — Day 3: Lower Body & Conditioning Engine',
    recommendedTab: 'road-warrior',
    recommendedTrainingDay: ROAD_WARRIOR_DAYS[2] || ROAD_WARRIOR_DAYS[0],
    secondaryTab: 'hydration',
    secondaryLabel: 'Open Hydration & Plasma Volume Calculator',
    turnaroundDays: '14–21 Day Aerobic Conditioning Rebuild',
    tacticalExplanation:
      'Dehydration shrinks blood plasma volume, forcing your heart to beat 10–15 BPM faster. Optimal electrolyte hydration plus steady Zone-2 aerobic work restores stroke volume and calms resting pulse.',
    dailyActionChecklist: [
      {
        id: 'hr-1',
        label: '20 Minutes Steady Zone-2 Brisk Walking or Gym Cardio 4x/Week',
        detail: 'Builds cardiac stroke volume so your heart pumps more blood with fewer beats per minute.'
      },
      {
        id: 'hr-2',
        label: 'Hit Full Daily Water & Electrolyte Target in Hydration Calculator',
        detail: 'Restores blood plasma volume to immediately lower resting heart rate.'
      },
      {
        id: 'hr-3',
        label: 'Zero Nicotine / Vaping / Stimulants Morning of Your DOT Re-Test',
        detail: 'Nicotine constricts arteries and spikes heart rate by 12–20 BPM within minutes.'
      }
    ]
  },
  {
    id: 'fatigue-vision-sleep',
    title: 'Fatigue, HOS Sleep Debt, or Alertness Flag',
    fmcsaThreshold: 'Chronic Fatigue, Night Glare Strain, or Fragmented Sleeper Berth Recovery',
    shortBadge: 'FATIGUE / SLEEP DEBT',
    problemSummary: 'Reefer vibration, irregular shift flips, and dehydration degrade cognitive reaction time, visual acuity, and blood pressure.',
    recommendedProgramName: 'Rest Stop Protocol — Day 3: Mobility, Core & Nervous System Reset',
    recommendedTab: 'rest-stop',
    recommendedTrainingDay: PROTOCOL_DAYS[2] || PROTOCOL_DAYS[0],
    secondaryTab: 'hos-recovery',
    secondaryLabel: 'Open HOS Sleep & Vibration Recovery Planner',
    turnaroundDays: '7–14 Day Nervous System & Sleep Reset',
    tacticalExplanation:
      'Structured post-shift decompression down-regulates road adrenaline so you enter deep slow-wave sleep faster during your 10-hour HOS break.',
    dailyActionChecklist: [
      {
        id: 'fat-1',
        label: 'Run 15-Minute Post-Shift Mobility & Decompression Before Bunk',
        detail: 'Clears cortisol and neck tension so you fall asleep 25 minutes faster.'
      },
      {
        id: 'fat-2',
        label: 'Blackout Sleeper Curtains + White Noise Buffer Against Lot Vibration',
        detail: 'Protects REM and deep sleep cycles from adjacent reefer and APU cycling.'
      },
      {
        id: 'fat-3',
        label: 'Schedule DOT Re-Exam After a Full 10-Hour Reset (Never Post-Shift)',
        detail: 'Testing right after an 11-hour driving shift guarantees worse BP, pulse, and vision scores.'
      }
    ]
  }
];

const STORAGE_PREFIX = 'linehaul_dot_physical_assessment_v1';

export const DotPhysicalView: React.FC<DotPhysicalViewProps> = ({
  currentDriver,
  onNavigateToTab,
  onStartDayWorkout,
  onAssessmentChange
}) => {
  const storageKey = currentDriver?.id ? `${STORAGE_PREFIX}_${currentDriver.id}` : STORAGE_PREFIX;

  const [assessment, setAssessment] = useState<DotPhysicalAssessment | null>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? (JSON.parse(saved) as DotPhysicalAssessment) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setAssessment(saved ? (JSON.parse(saved) as DotPhysicalAssessment) : null);
    } catch {
      setAssessment(null);
    }
  }, [storageKey]);

  const saveAssessment = (next: DotPhysicalAssessment | null) => {
    setAssessment(next);
    try {
      if (next) {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } else {
        localStorage.removeItem(storageKey);
      }
    } catch {
      // ignore storage errors
    }
    if (onAssessmentChange) {
      onAssessmentChange(next);
    }
  };

  const handleSelectPass = () => {
    const today = new Date().toISOString().split('T')[0];
    const next: DotPhysicalAssessment = {
      result: 'pass',
      cardDurationMonths: assessment?.cardDurationMonths || 24,
      examDate: assessment?.examDate || today,
      failureReasons: [],
      completedActionItems: assessment?.completedActionItems || [],
      updatedAt: new Date().toISOString()
    };
    saveAssessment(next);

    try {
      confetti({
        particleCount: 85,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10B981', '#FF6B00', '#F59E0B', '#38BDF8']
      });
    } catch {
      // ignore confetti error in headless environments
    }
  };

  const handleSelectFail = () => {
    const today = new Date().toISOString().split('T')[0];
    const defaultReasons: DotPhysicalFailureReasonId[] =
      assessment?.failureReasons && assessment.failureReasons.length > 0
        ? assessment.failureReasons
        : ['blood-pressure'];

    const next: DotPhysicalAssessment = {
      result: 'fail',
      cardDurationMonths: 3,
      examDate: assessment?.examDate || today,
      failureReasons: defaultReasons,
      completedActionItems: assessment?.completedActionItems || [],
      updatedAt: new Date().toISOString()
    };
    saveAssessment(next);
  };

  const handleToggleFailureReason = (reasonId: DotPhysicalFailureReasonId) => {
    if (!assessment) return;
    const exists = assessment.failureReasons.includes(reasonId);
    const updatedReasons = exists
      ? assessment.failureReasons.filter((id) => id !== reasonId)
      : [...assessment.failureReasons, reasonId];

    saveAssessment({
      ...assessment,
      result: 'fail',
      failureReasons: updatedReasons.length > 0 ? updatedReasons : [reasonId],
      updatedAt: new Date().toISOString()
    });
  };

  const handleSetCardDuration = (months: 24 | 12 | 6 | 3) => {
    if (!assessment) return;
    saveAssessment({
      ...assessment,
      cardDurationMonths: months,
      updatedAt: new Date().toISOString()
    });
  };

  const handleToggleChecklistItem = (itemId: string) => {
    if (!assessment) return;
    const exists = assessment.completedActionItems.includes(itemId);
    const nextItems = exists
      ? assessment.completedActionItems.filter((i) => i !== itemId)
      : [...assessment.completedActionItems, itemId];

    saveAssessment({
      ...assessment,
      completedActionItems: nextItems,
      updatedAt: new Date().toISOString()
    });
  };

  const selectedFailureConfigs = FAILURE_REASON_CONFIGS.filter((cfg) =>
    assessment?.failureReasons.includes(cfg.id)
  );

  // Calculate checklist completion percentage for Failed turnaround
  const totalChecklistItems = selectedFailureConfigs.reduce(
    (sum, cfg) => sum + cfg.dailyActionChecklist.length,
    0
  );
  const completedChecklistItems = selectedFailureConfigs.reduce(
    (sum, cfg) =>
      sum +
      cfg.dailyActionChecklist.filter((item) =>
        assessment?.completedActionItems.includes(item.id)
      ).length,
    0
  );
  const checklistPct =
    totalChecklistItems > 0
      ? Math.round((completedChecklistItems / totalChecklistItems) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Top Section Header */}
      <div className="bg-[#11161F] border border-[#222C3C] rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/40 text-[11px] font-mono font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5" />
                <span>FMCSA DOT MEDICAL EXAMINER READINESS</span>
              </span>
              {assessment?.result === 'pass' && (
                <span className="px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/50 text-[11px] font-mono font-bold uppercase">
                  STATUS: CLEARED & PASSED ({assessment.cardDurationMonths || 24}-MO CARD)
                </span>
              )}
              {assessment?.result === 'fail' && (
                <span className="px-2.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/50 text-[11px] font-mono font-bold uppercase">
                  STATUS: TURNAROUND PROTOCOL ACTIVE
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-heading uppercase text-white tracking-wide">
              DOT Physical <span className="text-[#FF6B00]">Pass / Fail</span> Command Center
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-tactical max-w-3xl">
              Your DOT Medical Examiner’s Certificate (MEC) is your livelihood. Select whether you <strong className="text-emerald-400">Passed</strong> or <strong className="text-amber-400">Failed / Received a Short-Term Conditional Card</strong> below to get your tailored recovery and training prescription.
            </p>
          </div>

          {assessment && (
            <button
              type="button"
              onClick={() => saveAssessment(null)}
              className="self-start lg:self-center px-3.5 py-2 rounded-xl bg-[#18202D] hover:bg-[#222D3F] border border-[#2C3A50] text-slate-300 hover:text-white text-xs font-tactical font-bold uppercase flex items-center gap-1.5 transition shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>Reset Status</span>
            </button>
          )}
        </div>

        {/* Step 1: Pass or Fail Primary Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {/* PASS BUTTON CARD */}
          <button
            type="button"
            onClick={handleSelectPass}
            className={`text-left rounded-2xl p-5 border-2 transition-all flex flex-col justify-between gap-4 ${
              assessment?.result === 'pass'
                ? 'bg-emerald-950/40 border-emerald-500 shadow-lg shadow-emerald-950/50'
                : 'bg-[#151C28] hover:bg-[#1A2332] border-[#263246] hover:border-emerald-500/60'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${
                    assessment?.result === 'pass'
                      ? 'bg-emerald-500 text-[#07100C] border-emerald-400'
                      : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                  }`}
                >
                  <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 block">
                    OPTION 1 • MEDICAL CERTIFICATE CLEARED
                  </span>
                  <h3 className="text-lg sm:text-xl font-black font-heading uppercase text-white">
                    I Passed My DOT Physical
                  </h3>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-black uppercase ${
                  assessment?.result === 'pass'
                    ? 'bg-emerald-500 text-[#06110B]'
                    : 'bg-[#1D2736] text-slate-300'
                }`}
              >
                {assessment?.result === 'pass' ? 'SELECTED' : 'SELECT PASS'}
              </span>
            </div>
            <p className="text-xs text-slate-300 font-tactical leading-relaxed">
              Log your passed DOT physical exam, lock in your 12-month or 24-month medical card renewal tracker, and get a low-stress road maintenance plan to stay effortlessly cleared.
            </p>
          </button>

          {/* FAIL / CONDITIONAL BUTTON CARD */}
          <button
            type="button"
            onClick={handleSelectFail}
            className={`text-left rounded-2xl p-5 border-2 transition-all flex flex-col justify-between gap-4 ${
              assessment?.result === 'fail'
                ? 'bg-amber-950/35 border-[#FF6B00] shadow-lg shadow-[#FF6B00]/15'
                : 'bg-[#151C28] hover:bg-[#1A2332] border-[#263246] hover:border-[#FF6B00]/60'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 ${
                    assessment?.result === 'fail'
                      ? 'bg-[#FF6B00] text-[#0A0D12] border-[#FF6B00]'
                      : 'bg-[#FF6B00]/15 text-[#FF6B00] border-[#FF6B00]/30'
                  }`}
                >
                  <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block">
                    OPTION 2 • FAILED OR SHORT-TERM CARD
                  </span>
                  <h3 className="text-lg sm:text-xl font-black font-heading uppercase text-white">
                    I Failed / Need Turnaround Plan
                  </h3>
                </div>
              </div>
              <span
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-black uppercase ${
                  assessment?.result === 'fail'
                    ? 'bg-[#FF6B00] text-[#0A0D12]'
                    : 'bg-[#1D2736] text-slate-300'
                }`}
              >
                {assessment?.result === 'fail' ? 'SELECTED' : 'SELECT FAIL'}
              </span>
            </div>
            <p className="text-xs text-slate-300 font-tactical leading-relaxed">
              Select the exact reason your exam was flagged (Blood Pressure, Blood Sugar/A1C, BMI/Sleep Apnea, Back/Mobility, or Heart Rate) to launch a targeted turnaround routine.
            </p>
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* STATE A: DRIVER PASSED DOT PHYSICAL — CONGRATULATIONS & MAINTENANCE   */}
      {/* ===================================================================== */}
      {assessment?.result === 'pass' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Congratulatory Hero Card */}
          <div className="bg-gradient-to-r from-emerald-950/80 via-[#111B24] to-[#11161F] border-2 border-emerald-500/80 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500 text-[#07120C] text-xs font-mono font-black uppercase tracking-wider">
                  <Award className="w-4 h-4 stroke-[2.5]" />
                  <span>CONGRATULATIONS, DRIVER! DOT MEDICAL CARD CLEARED</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black font-heading uppercase text-white tracking-wide">
                  Cleared for the Long Haul — Great Work{currentDriver?.name ? `, ${currentDriver.callsign || currentDriver.name}` : ''}!
                </h3>
                <p className="text-sm text-slate-200 font-tactical max-w-3xl leading-relaxed">
                  Passing your FMCSA DOT physical means your blood pressure, metabolic markers, vision, and musculoskeletal readiness are road-certified. Keep your momentum rolling with 2–3 short rig-side sessions a week so your next renewal is just as automatic.
                </p>

                {/* Certificate Length Selector */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-bold uppercase text-slate-400 mr-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Your Medical Card Duration:</span>
                  </span>
                  {([24, 12, 6] as const).map((months) => (
                    <button
                      key={months}
                      type="button"
                      onClick={() => handleSetCardDuration(months)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase border transition ${
                        (assessment.cardDurationMonths || 24) === months
                          ? 'bg-emerald-500 text-[#07120C] border-emerald-400 font-black'
                          : 'bg-[#16202C] text-slate-300 border-[#28364A] hover:border-emerald-500/50'
                      }`}
                    >
                      {months === 24 ? '24-Month Standard Card' : months === 12 ? '12-Month Annual Card' : '6-Month Monitoring Card'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Launch Maintenance Workouts */}
              <div className="bg-[#0D131B] border border-emerald-500/40 rounded-2xl p-4 sm:p-5 shrink-0 lg:w-80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold uppercase text-emerald-400">
                    STAY DOT-READY ROUTINE
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <h4 className="text-base font-black font-heading uppercase text-white">
                  Weekly Maintenance Protocol
                </h4>
                <p className="text-xs text-slate-400 font-tactical">
                  Run the 4-Day Rest Stop Split or 5-Minute Dock Drills to keep blood pressure under 120/80 year-round.
                </p>
                <div className="space-y-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onStartDayWorkout(PROTOCOL_DAYS[0])}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#07120C] font-tactical font-black text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                  >
                    <span>Start Maintenance Workout</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateToTab('nutrition')}
                    className="w-full py-2 px-4 rounded-xl bg-[#172130] hover:bg-[#1F2C40] text-slate-200 border border-[#2B3B52] font-tactical font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                  >
                    <Utensils className="w-3.5 h-3.5 text-emerald-400" />
                    <span>View Cab-Galley Clean Fuel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Pillars to Protect Your 24-Month Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#11161F] border border-[#222C3C] rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold uppercase">
                <HeartPulse className="w-4 h-4" />
                <span>1. VASCULAR SHIELD</span>
              </div>
              <h4 className="text-sm font-black font-heading uppercase text-white">
                Keep Blood Pressure Below 130/85
              </h4>
              <p className="text-xs text-slate-400 font-tactical">
                Walk 10 minutes after every 4-hour driving block and cap daily sodium at 2,000mg using Cab-Galley 12V meals.
              </p>
            </div>

            <div className="bg-[#11161F] border border-[#222C3C] rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#FF6B00] text-xs font-mono font-bold uppercase">
                <Activity className="w-4 h-4" />
                <span>2. LUMBAR & HIP ARMOR</span>
              </div>
              <h4 className="text-sm font-black font-heading uppercase text-white">
                Decompress After Every Shift
              </h4>
              <p className="text-xs text-slate-400 font-tactical">
                2 minutes of cab-step hip flexor openers prevents air-ride seat sciatica and keeps your lower back pain-free.
              </p>
            </div>

            <div className="bg-[#11161F] border border-[#222C3C] rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-bold uppercase">
                <Bed className="w-4 h-4" />
                <span>3. DEEP SLEEPER RESET</span>
              </div>
              <h4 className="text-sm font-black font-heading uppercase text-white">
                Protect Your 10-Hour HOS Break
              </h4>
              <p className="text-xs text-slate-400 font-tactical">
                Cut caffeine 6 hours before sleeper berth shutdown so your resting heart rate and morning energy stay sharp.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* STATE B: DRIVER FAILED OR SHORT-TERM CARD — TARGETED ROUTINE ENGINE   */}
      {/* ===================================================================== */}
      {assessment?.result === 'fail' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Step 2: Select Reason(s) Why the DOT Physical Was Failed */}
          <div className="bg-[#11161F] border border-[#222C3C] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase text-[#FF6B00] tracking-wider block">
                  STEP 2 • SELECT WHY YOUR DOT EXAM WAS FLAGGED
                </span>
                <h3 className="text-lg sm:text-xl font-black font-heading uppercase text-white">
                  What Reason(s) Did the Medical Examiner Flag?
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400">
                Select one or more reasons below ({assessment.failureReasons.length} selected)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {FAILURE_REASON_CONFIGS.map((reason) => {
                const isSelected = assessment.failureReasons.includes(reason.id);
                return (
                  <button
                    key={reason.id}
                    type="button"
                    onClick={() => handleToggleFailureReason(reason.id)}
                    className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#FF6B00]/15 border-2 border-[#FF6B00] text-white shadow-md'
                        : 'bg-[#151C28] hover:bg-[#1B2434] border-[#253144] text-slate-300'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-mono font-black px-2 py-0.5 rounded uppercase ${
                            isSelected
                              ? 'bg-[#FF6B00] text-[#0A0D12]'
                              : 'bg-[#1E2838] text-slate-400'
                          }`}
                        >
                          {reason.shortBadge}
                        </span>
                        {isSelected ? (
                          <CheckSquare className="w-4 h-4 text-[#FF6B00] shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                      </div>
                      <h4 className="text-sm font-black font-heading uppercase text-white leading-snug">
                        {reason.title}
                      </h4>
                    </div>
                    <p className="text-[11px] font-mono text-slate-400">
                      {reason.fmcsaThreshold}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Recommended Turnaround Routines & Action Checklists for Each Selected Reason */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#141B27] border border-[#263449] rounded-2xl p-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-amber-400 block">
                  STEP 3 • YOUR PRESCRIBED DOT TURNAROUND PROTOCOL
                </span>
                <h3 className="text-base sm:text-lg font-black font-heading uppercase text-white">
                  Recommended Routines Based on Your Exam Flag ({selectedFailureConfigs.length})
                </h3>
              </div>

              {/* Overall Daily Checklist Progress */}
              <div className="flex items-center gap-3 bg-[#0E131C] border border-[#222E40] px-3.5 py-2 rounded-xl">
                <div className="text-right">
                  <span className="text-[10px] font-mono uppercase text-slate-400 block">
                    DAILY HABIT CHECKLIST
                  </span>
                  <span className="text-xs font-mono font-black text-emerald-400">
                    {completedChecklistItems}/{totalChecklistItems} COMPLETED ({checklistPct}%)
                  </span>
                </div>
                <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center font-mono font-black text-xs text-emerald-400">
                  {checklistPct}%
                </div>
              </div>
            </div>

            {selectedFailureConfigs.map((cfg) => (
              <div
                key={cfg.id}
                className="bg-[#11161F] border-2 border-[#FF6B00]/60 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl"
              >
                {/* Header & Primary Recommended Routine Box */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-5 border-b border-[#1E2736]">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-[#FF6B00] text-[#0A0D12] text-[10px] font-mono font-black uppercase">
                        TARGET: {cfg.shortBadge}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-[#1A2332] text-amber-300 border border-amber-500/30 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{cfg.turnaroundDays}</span>
                      </span>
                    </div>
                    <h4 className="text-xl sm:text-2xl font-black font-heading uppercase text-white">
                      {cfg.title} — Turnaround Plan
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 font-tactical leading-relaxed">
                      {cfg.tacticalExplanation}
                    </p>
                  </div>

                  {/* Primary Routine Launch Card */}
                  <div className="bg-[#161F2D] border border-[#FF6B00]/50 rounded-xl p-4 lg:w-96 shrink-0 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-black uppercase text-[#FF6B00] flex items-center gap-1">
                        <Dumbbell className="w-3.5 h-3.5" />
                        <span>PRESCRIBED WORKOUT ROUTINE</span>
                      </span>
                      <span className="text-[10px] font-mono text-slate-300 bg-[#0E141D] px-2 py-0.5 rounded">
                        {cfg.recommendedTrainingDay.durationMinutes} MIN
                      </span>
                    </div>
                    <h5 className="text-sm font-black font-heading uppercase text-white">
                      {cfg.recommendedProgramName}
                    </h5>
                    <p className="text-[11px] text-slate-300 font-tactical">
                      Focus: {cfg.recommendedTrainingDay.targetFocus} • {cfg.recommendedTrainingDay.exercises.length} exercises
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => onStartDayWorkout(cfg.recommendedTrainingDay)}
                        className="flex-1 py-2.5 px-3.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8526] text-[#0A0D12] font-tactical font-black text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                      >
                        <span>Start Recommended Routine</span>
                        <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigateToTab(cfg.secondaryTab)}
                        className="py-2.5 px-3 rounded-xl bg-[#0F1520] hover:bg-[#1B2536] text-slate-200 border border-[#2C3B52] font-tactical font-bold text-[11px] uppercase transition flex items-center justify-center gap-1"
                      >
                        <span>{cfg.secondaryLabel}</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actionable Daily Turnaround Checklist */}
                <div className="space-y-2.5">
                  <span className="text-[11px] font-mono font-bold uppercase text-slate-400 block">
                    DAILY RE-TEST CHECKLIST (TAP TO CHECK OFF TODAY'S ACTIONS):
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {cfg.dailyActionChecklist.map((item) => {
                      const isChecked = assessment.completedActionItems.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleToggleChecklistItem(item.id)}
                          className={`text-left p-3.5 rounded-xl border transition flex items-start gap-3 ${
                            isChecked
                              ? 'bg-emerald-950/30 border-emerald-500/60 text-emerald-200'
                              : 'bg-[#151C27] hover:bg-[#1A2331] border-[#232F42] text-slate-200'
                          }`}
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                          )}
                          <div className="space-y-1">
                            <span
                              className={`text-xs font-bold block ${
                                isChecked ? 'line-through text-emerald-300' : 'text-white'
                              }`}
                            >
                              {item.label}
                            </span>
                            <span className="text-[11px] text-slate-400 font-tactical block leading-snug">
                              {item.detail}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
