import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  ShieldCheck,
  AlertTriangle,
  HeartPulse,
  Bed,
  Dumbbell,
  Activity,
  Utensils,
  Award,
  CheckCircle2,
  ArrowRight,
  Calendar,
  Stethoscope,
  RefreshCw,
  Clock,
  CheckSquare,
  Square,
  Lock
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
  highRiskClearanceRequired: boolean;
  recommendedProgramName: string;
  recommendedTab: ActiveNavTab;
  recommendedTrainingDay: TrainingDay;
  secondaryTab: ActiveNavTab;
  secondaryLabel: string;
  turnaroundDays: string;
  tacticalExplanation: string;
  complianceSafetyNote?: string;
  dailyActionChecklist: {
    id: string;
    label: string;
    detail: string;
  }[];
}

const HIGH_RISK_FLAG_IDS: DotPhysicalFailureReasonId[] = [
  'blood-pressure',
  'blood-sugar',
  'back-mobility-lifting',
  'cardio-heart-rate'
];

const FAILURE_REASON_CONFIGS: FailureReasonConfig[] = [
  {
    id: 'blood-pressure',
    title: 'High Blood Pressure / Hypertension',
    fmcsaThreshold: 'BP ≥ 140/90 mmHg Flag • Low-impact movement, breathing drills, and low-sodium cab fuel to support healthy vascular tone alongside your physician’s care plan.',
    shortBadge: 'BLOOD PRESSURE (≥140/90)',
    highRiskClearanceRequired: true,
    recommendedProgramName: 'Targeted Conditioning Plan — Day 4: Cardio Flush & Core Stability + Dock Door Drills',
    recommendedTab: 'rest-stop',
    recommendedTrainingDay: PROTOCOL_DAYS[3] || PROTOCOL_DAYS[0],
    secondaryTab: 'dock-drills',
    secondaryLabel: 'Open 5-10m Dock Door Cardio Drills',
    turnaroundDays: '14–21 DAY CARDIOVASCULAR & HYDRATION RESET',
    tacticalExplanation:
      "Rhythmic lower-body movement (brisk trailer laps, step-ups, and controlled breathing) promotes healthy circulation and supports blood pressure management alongside a <2,000mg sodium Cab-Galley reset and your doctor's guidance.",
    dailyActionChecklist: [
      {
        id: 'bp-1',
        label: 'Complete 20-Min Post-Shift Cardio & Core Decompression (Day 4 Routine)',
        detail: 'Promotes lower-extremity circulation and helps unwind physical tension after long driving blocks.'
      },
      {
        id: 'bp-2',
        label: 'Swap Roller Grill & Deli Meats for Fresh Proteins (<2,000mg Sodium/Day)',
        detail: 'Use Cab-Galley Green-Light fresh proteins, hard-boiled eggs, and unsalted nuts to help manage fluid retention.'
      },
      {
        id: 'bp-3',
        label: 'Cut Energy Drinks & Caffeine 6 Hours Before Sleeper Reset or Exam',
        detail: 'Avoiding late-shift stimulants supports calmer resting vascular tone and deeper off-duty sleep.'
      },
      {
        id: 'bp-4',
        label: '5-Minute Box Breathing Wind-Down (4s In • 4s Hold • 6s Out)',
        detail: 'Supports nervous system relaxation and helps reduce stress before stepping into the clinic.'
      }
    ]
  },
  {
    id: 'blood-sugar',
    title: 'High Blood Sugar / A1C / Glucose Flag',
    fmcsaThreshold:
      "Elevated A1C or Glucose Flag • Post-meal walking and low-glycemic cab nutrition to support steady blood sugar alongside your physician's care plan.",
    shortBadge: 'BLOOD SUGAR / A1C',
    highRiskClearanceRequired: true,
    recommendedProgramName: 'Targeted Conditioning Plan — Day 1: Lower Body & Hip Decompression Routine',
    recommendedTab: 'rest-stop',
    recommendedTrainingDay: PROTOCOL_DAYS[0],
    secondaryTab: 'nutrition',
    secondaryLabel: 'Open Cab-Galley Low-Glycemic Nutrition',
    turnaroundDays: '14–30 DAY METABOLIC & NUTRITION CONDITIONING PLAN',
    tacticalExplanation:
      "Consistent lower-body movement—such as brisk post-meal walking, squats, and cab-step lunges—activates large leg muscle groups to support healthy glucose utilization and steady energy alongside your physician's care plan.",
    dailyActionChecklist: [
      {
        id: 'bg-1',
        label: '10-Minute Post-Meal Trailer Walk',
        detail: 'Light walking after meals supports healthy digestion and steady post-meal energy before climbing back into the cab.'
      },
      {
        id: 'bg-2',
        label: 'Swap Sugary Sodas for Electrolytes/Water',
        detail: 'Replacing sweet tea, soda, and sugary coffee drinks with water and zero-sugar electrolytes eliminates unnecessary refined sugar.'
      },
      {
        id: 'bg-3',
        label: 'Run 15-Minute Lower-Body Conditioning Routine (Rest Stop Day 1)',
        detail: 'Engages glutes, quads, and hamstrings with controlled bodyweight or resistance-band movement.'
      },
      {
        id: 'bg-4',
        label: 'Anchor Every Meal with 35g+ Lean Protein & Fiber First',
        detail: 'Pairing lean protein and vegetables ahead of complex carbs supports steady, sustained fuel on the road.'
      }
    ]
  },
  {
    id: 'bmi-sleep-apnea',
    title: 'BMI / Neck Circumference / Sleep Apnea Flag',
    fmcsaThreshold:
      'BMI ≥ 35 or Neck Circumference Flag • Sustainable weight management and conditioning. Does not replace prescribed CPAP therapy or sleep study compliance.',
    shortBadge: 'BMI / NECK / SLEEP APNEA',
    highRiskClearanceRequired: false,
    recommendedProgramName: 'Light DB In-Cab Anywhere — Day 1: Full-Body Metabolic Conditioning Routine',
    recommendedTab: 'light-db',
    recommendedTrainingDay: LIGHT_DB_DAYS[0],
    secondaryTab: 'hos-recovery',
    secondaryLabel: 'Open HOS Sleeper Berth Recovery',
    turnaroundDays: '30-DAY METABOLIC CONDITIONING & WEIGHT MANAGEMENT PLAN',
    tacticalExplanation:
      'Combining regular dumbbell conditioning circuits with high-protein Cab-Galley cooking and daily step targets supports sustainable weight management, core stamina, and long-haul vitality.',
    complianceSafetyNote:
      'Keep using your CPAP as prescribed—weight loss supports long-term health but does not automatically waive FMCSA sleep apnea compliance.',
    dailyActionChecklist: [
      {
        id: 'osa-1',
        label: 'Complete 25-Min Light DB Conditioning Routine 4x/Week',
        detail: 'Builds full-body muscular endurance and supports daily calorie expenditure right from your cab or rest stop.'
      },
      {
        id: 'osa-2',
        label: 'Prioritize High-Protein, Whole-Food 12V Cab-Galley Meals',
        detail: 'Cooking whole proteins and vegetables in the cab helps manage daily calorie intake and reduce excess sodium.'
      },
      {
        id: 'osa-3',
        label: 'Follow Prescribed CPAP Therapy & Elevate Sleeper Bunk Pillow',
        detail: 'Maintain your required nightly CPAP usage hours for your medical examiner while optimizing sleeper berth comfort.'
      },
      {
        id: 'osa-4',
        label: 'Hit 7,500–8,000+ Daily Steps via Dock Door Drills & Rest Area Laps',
        detail: 'Consistent daily walking across rest stops and staging lots supports steady, sustainable body-composition progress.'
      }
    ]
  },
  {
    id: 'back-mobility-lifting',
    title: 'Back, Spine, Joint Mobility, or Grip / Lifting Screen',
    fmcsaThreshold:
      'Postural Stiffness, Core Stability & Grip/Climb Strength • Low-impact decompression and functional mobility (requires doctor clearance for acute disc injuries).',
    shortBadge: 'BACK / SPINE / MOBILITY',
    highRiskClearanceRequired: true,
    recommendedProgramName: 'Flatbed Ready OTR — Day 1: Posterior Chain & Core Conditioning Plan (or Rest Stop Day 3)',
    recommendedTab: 'flatbed-ready',
    recommendedTrainingDay: FLATBED_READY_DAYS[0],
    secondaryTab: 'rest-stop',
    secondaryLabel: 'Open Rest Stop Mobility & Core Split',
    turnaroundDays: '14-DAY MOBILITY, CORE & GRIP CONDITIONING PLAN',
    tacticalExplanation:
      'Gentle hip-flexor opening, glute activation, and controlled grab-rail holds help relieve road stiffness, support core stability, and build functional strength for 3-point cab entry and cargo handling.',
    dailyActionChecklist: [
      {
        id: 'msk-1',
        label: '5-Minute Cab Thoracic & Hip Decompression Every Stop',
        detail: 'Gently opens tight hip flexors and upper-back posture after hours in the air-ride seat.'
      },
      {
        id: 'msk-2',
        label: 'Run Low-Impact Posterior Chain & Core Stability Routine 3x/Week',
        detail: 'Builds supportive glute, hamstring, and abdominal endurance with controlled, pain-free range of motion.'
      },
      {
        id: 'msk-3',
        label: 'Practice Strict 3-Point Contact Cab Entry & Exit (Never Jump From Steps)',
        detail: 'Stepping down with 3 points of contact protects your knees, hips, and lower back from sudden landing impact.'
      },
      {
        id: 'msk-4',
        label: '2-Minute Grab-Rail Isometric Grip & Shoulder Hold',
        detail: 'Supports forearm, grip, and shoulder endurance for daily rig operation and functional movement.'
      }
    ]
  },
  {
    id: 'cardio-heart-rate',
    title: 'Resting Heart Rate / Cardiovascular Conditioning',
    fmcsaThreshold:
      'Elevated Resting Pulse or Conditioning Flag • Gradual aerobic base building and recovery breathing (requires physician clearance if on a cardiac hold).',
    shortBadge: 'HEART RATE / CARDIO',
    highRiskClearanceRequired: true,
    recommendedProgramName: 'Road Warrior 3-Day Gym Plan — Day 3: Lower Body & Aerobic Conditioning Routine',
    recommendedTab: 'road-warrior',
    recommendedTrainingDay: ROAD_WARRIOR_DAYS[2] || ROAD_WARRIOR_DAYS[0],
    secondaryTab: 'hydration',
    secondaryLabel: 'Open Hydration & Stop Timing Calculator',
    turnaroundDays: '14–21 DAY AEROBIC BASE & HYDRATION CONDITIONING PLAN',
    tacticalExplanation:
      "Steady hydration combined with gradual, conversational-pace walking or cycling supports cardiovascular endurance and overall recovery stamina alongside your physician's guidance.",
    dailyActionChecklist: [
      {
        id: 'hr-1',
        label: '20 Minutes Conversational-Pace (Zone-2) Brisk Walking or Cardio 4x/Week',
        detail: 'Gradually builds aerobic endurance at a steady, comfortable pace where you can still speak in full sentences.'
      },
      {
        id: 'hr-2',
        label: 'Hit Daily Water & Electrolyte Target in Hydration Calculator',
        detail: 'Staying properly hydrated throughout your shift supports healthy circulation and reduces road fatigue.'
      },
      {
        id: 'hr-3',
        label: 'Skip Pre-Exam Energy Drinks, Excess Caffeine, & Nicotine',
        detail: 'Avoiding stimulants before your appointment helps ensure your resting pulse is measured in a calm baseline state.'
      }
    ]
  },
  {
    id: 'fatigue-vision-sleep',
    title: 'Fatigue, HOS Sleep Debt, or Alertness Flag',
    fmcsaThreshold:
      'Off-Duty Recovery & Shift Energy • Light mobility and wind-down drills to support deeper sleeper-berth rest. Never substitute workouts for mandatory FMCSA Hours of Service rest.',
    shortBadge: 'FATIGUE / SLEEP DEBT',
    highRiskClearanceRequired: false,
    recommendedProgramName: 'Targeted Conditioning Plan — Day 3: Light Mobility & Post-Shift Wind-Down Routine',
    recommendedTab: 'rest-stop',
    recommendedTrainingDay: PROTOCOL_DAYS[2] || PROTOCOL_DAYS[0],
    secondaryTab: 'hos-recovery',
    secondaryLabel: 'Open HOS Sleep & Vibration Recovery Planner',
    turnaroundDays: '7–14 DAY OFF-DUTY WIND-DOWN & MOBILITY PLAN',
    tacticalExplanation:
      'Light post-shift stretching and nasal breathing drills help release physical road tension after long driving blocks so you can transition smoothly into your 10-hour off-duty sleeper berth rest.',
    complianceSafetyNote:
      'If you are experiencing acute drowsiness, pull over and take full off-duty rest in compliance with FMCSA HOS regulations.',
    dailyActionChecklist: [
      {
        id: 'fat-1',
        label: '10-Minute Post-Shift Neck, Shoulder & Hip Wind-Down Before Bunk',
        detail: 'Releases upper-body steering tension to help you unwind before going off duty.'
      },
      {
        id: 'fat-2',
        label: 'Use Blackout Sleeper Curtains & White Noise Buffer Against Lot Vibration',
        detail: 'Helps shield your sleeper berth from adjacent reefer noise and terminal lighting during your 10-hour break.'
      },
      {
        id: 'fat-3',
        label: 'Schedule Physical Exams After a Full 10-Hour Off-Duty Reset',
        detail: 'Arriving well-rested after a full off-duty break supports optimal focus and baseline vitals.'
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

  // Medical clearance checkbox state for high-risk flags (defaults to unchecked)
  const [hasConfirmedMedicalClearance, setHasConfirmedMedicalClearance] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setAssessment(saved ? (JSON.parse(saved) as DotPhysicalAssessment) : null);
      setHasConfirmedMedicalClearance(false);
    } catch {
      setAssessment(null);
      setHasConfirmedMedicalClearance(false);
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

    // If a newly added reason is high-risk, require fresh confirmation if not already checked
    if (!exists && HIGH_RISK_FLAG_IDS.includes(reasonId)) {
      setHasConfirmedMedicalClearance(false);
    }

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

  // Check if any selected flag is one of the 4 high-risk medical categories
  const requiresHighRiskMedicalClearance = selectedFailureConfigs.some((cfg) =>
    HIGH_RISK_FLAG_IDS.includes(cfg.id)
  );
  const isStep3LockedByClearance =
    requiresHighRiskMedicalClearance && !hasConfirmedMedicalClearance;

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
                <span>DRIVER WELLNESS & DOT PHYSICAL READINESS</span>
              </span>
              {assessment?.result === 'pass' && (
                <span className="px-2.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/50 text-[11px] font-mono font-bold uppercase">
                  STATUS: CLEARED & PASSED ({assessment.cardDurationMonths || 24}-MO CARD)
                </span>
              )}
              {assessment?.result === 'fail' && (
                <span className="px-2.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/50 text-[11px] font-mono font-bold uppercase">
                  STATUS: TURNAROUND PLAN ACTIVE
                </span>
              )}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-heading uppercase text-white tracking-wide">
              DOT Physical <span className="text-[#FF6B00]">Pass / Fail</span> Command Center
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-tactical max-w-3xl">
              Your DOT Medical Examiner’s Certificate (MEC) is your livelihood. Select whether you{' '}
              <strong className="text-emerald-400">Passed</strong> or{' '}
              <strong className="text-amber-400">Failed / Received a Short-Term Conditional Card</strong>{' '}
              below to get your tailored recovery and training plan.
            </p>
          </div>

          {assessment && (
            <button
              type="button"
              onClick={() => {
                saveAssessment(null);
                setHasConfirmedMedicalClearance(false);
              }}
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
              Log your passed DOT physical exam, lock in your 12-month or 24-month medical card renewal tracker, and get a low-stress road maintenance plan to stay ready year-round.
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
                  Cleared for the Long Haul — Great Work
                  {currentDriver?.name ? `, ${currentDriver.callsign || currentDriver.name}` : ''}!
                </h3>
                <p className="text-sm text-slate-200 font-tactical max-w-3xl leading-relaxed">
                  Passing your DOT physical means your cardiovascular, metabolic, and mobility readiness are road-certified. Keep your momentum rolling with 2–3 short rig-side conditioning sessions a week to support long-term health on the road.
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
                      {months === 24
                        ? '24-Month Standard Card'
                        : months === 12
                        ? '12-Month Annual Card'
                        : '6-Month Monitoring Card'}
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
                  Weekly Maintenance Plan
                </h4>
                <p className="text-xs text-slate-400 font-tactical">
                  Run the 4-Day Rest Stop Split or 5-Minute Dock Drills to support healthy circulation and posture year-round.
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
                <span>1. VASCULAR WELLNESS</span>
              </div>
              <h4 className="text-sm font-black font-heading uppercase text-white">
                Daily Circulation & Sodium Awareness
              </h4>
              <p className="text-xs text-slate-400 font-tactical">
                Walk 10 minutes after driving blocks and aim for &lt;2,000mg daily sodium using Cab-Galley 12V meals.
              </p>
            </div>

            <div className="bg-[#11161F] border border-[#222C3C] rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-[#FF6B00] text-xs font-mono font-bold uppercase">
                <Activity className="w-4 h-4" />
                <span>2. LUMBAR & HIP MOBILITY</span>
              </div>
              <h4 className="text-sm font-black font-heading uppercase text-white">
                Decompress After Every Shift
              </h4>
              <p className="text-xs text-slate-400 font-tactical">
                5 minutes of cab-step thoracic and hip flexor openers helps relieve air-ride seat stiffness and supports lower-back comfort.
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
                Cut caffeine 6 hours before sleeper berth shutdown to support deeper rest and steady morning energy.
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
          {/* Step 2: Select Reason(s) Why the DOT Physical Was Flagged */}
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
                    <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                      {reason.fmcsaThreshold}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mandatory High-Risk Medical Clearance Gate (Displayed directly above Step 3 whenever any of the 4 high-risk flags is selected) */}
          {requiresHighRiskMedicalClearance && (
            <div
              className={`rounded-2xl p-5 sm:p-6 border-2 transition-all shadow-xl ${
                hasConfirmedMedicalClearance
                  ? 'bg-[#121B24] border-emerald-500/70'
                  : 'bg-gradient-to-r from-[#1E1215] via-[#17131A] to-[#121620] border-[#FF6B00]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    hasConfirmedMedicalClearance
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                      : 'bg-[#FF6B00]/20 border-[#FF6B00] text-[#FF6B00]'
                  }`}
                >
                  <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div className="space-y-3 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base sm:text-lg font-black font-heading uppercase tracking-wide text-white">
                      MEDICAL CLEARANCE REQUIRED
                    </h4>
                    <span
                      className={`text-[10px] font-mono font-black px-2.5 py-0.5 rounded uppercase ${
                        hasConfirmedMedicalClearance
                          ? 'bg-emerald-500 text-[#07120C]'
                          : 'bg-[#FF6B00] text-[#0A0D12]'
                      }`}
                    >
                      {hasConfirmedMedicalClearance ? 'PHYSICIAN CLEARANCE CONFIRMED' : 'ACTION REQUIRED TO UNLOCK STEP 3'}
                    </span>
                  </div>

                  <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0D1117] border border-[#2B374B] hover:border-[#FF6B00] cursor-pointer transition select-none">
                    <input
                      type="checkbox"
                      checked={hasConfirmedMedicalClearance}
                      onChange={(e) => setHasConfirmedMedicalClearance(e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#FF6B00] rounded cursor-pointer shrink-0"
                    />
                    <span className="text-xs sm:text-sm font-tactical text-slate-200 leading-relaxed">
                      I confirm that I have been cleared by a licensed physician for physical exercise and nutrition changes, especially if I have active blood pressure ≥160/100, uncontrolled blood glucose, cardiac symptoms, or an acute disc injury.
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Custom DOT Turnaround Plan & Action Checklists */}
          <div className="space-y-5 relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#141B27] border border-[#263449] rounded-2xl p-4">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-amber-400 block">
                  STEP 3 • YOUR CUSTOM DOT TURNAROUND PLAN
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

            {/* Locked Overlay Banner if high-risk medical clearance is required but unchecked */}
            {isStep3LockedByClearance && (
              <div className="bg-[#131924] border border-[#FF6B00]/60 rounded-2xl p-4 flex items-center justify-between gap-3 text-xs font-tactical text-amber-300">
                <div className="flex items-center gap-2.5">
                  <Lock className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  <span>
                    Check the <strong>MEDICAL CLEARANCE REQUIRED</strong> box above to unlock your Step 3 routines and daily checklist.
                  </span>
                </div>
              </div>
            )}

            <div
              className={`space-y-5 transition-all duration-200 ${
                isStep3LockedByClearance
                  ? 'blur-[3px] opacity-50 pointer-events-none select-none'
                  : 'opacity-100'
              }`}
            >
              {selectedFailureConfigs.map((cfg) => (
                <div
                  key={cfg.id}
                  className="bg-[#11161F] border-2 border-[#FF6B00]/60 rounded-2xl p-5 sm:p-6 space-y-5 shadow-xl"
                >
                  {/* Header & Primary Recommended Routine Box */}
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-5 border-b border-[#1E2736]">
                    <div className="space-y-2.5 max-w-2xl">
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
                        {cfg.title} — Targeted Conditioning Plan
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 font-tactical leading-relaxed">
                        {cfg.tacticalExplanation}
                      </p>

                      {cfg.complianceSafetyNote && (
                        <div className="p-3 rounded-xl bg-[#161F2C] border border-amber-500/40 text-xs font-tactical text-amber-200 flex items-start gap-2.5">
                          <AlertTriangle className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                          <span>{cfg.complianceSafetyNote}</span>
                        </div>
                      )}
                    </div>

                    {/* Primary Routine Launch Card */}
                    <div className="bg-[#161F2D] border border-[#FF6B00]/50 rounded-xl p-4 lg:w-96 shrink-0 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-black uppercase text-[#FF6B00] flex items-center gap-1">
                          <Dumbbell className="w-3.5 h-3.5" />
                          <span>RECOMMENDED WORKOUT ROUTINE</span>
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
                          disabled={isStep3LockedByClearance}
                          onClick={() => onStartDayWorkout(cfg.recommendedTrainingDay)}
                          className="flex-1 py-2.5 px-3.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8526] text-[#0A0D12] font-tactical font-black text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5 disabled:opacity-50"
                        >
                          <span>Start Recommended Routine</span>
                          <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
                        </button>
                        <button
                          type="button"
                          disabled={isStep3LockedByClearance}
                          onClick={() => onNavigateToTab(cfg.secondaryTab)}
                          className="py-2.5 px-3 rounded-xl bg-[#0F1520] hover:bg-[#1B2536] text-slate-200 border border-[#2C3B52] font-tactical font-bold text-[11px] uppercase transition flex items-center justify-center gap-1 disabled:opacity-50"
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
                            disabled={isStep3LockedByClearance}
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

            {/* Permanent Compliance Disclaimer Footer at the very bottom of Step 3 */}
            <div className="bg-[#0E131B] border border-[#243042] rounded-xl p-4 text-xs font-tactical text-slate-400 leading-relaxed">
              DISCLAIMER: Linehaul Strong provides general fitness, mobility, and nutrition education—not medical advice, diagnosis, or treatment. This app is not affiliated with, endorsed by, or certified by the U.S. Department of Transportation (DOT) or FMCSA. Completing routines in this app does not guarantee medical certification. Always consult your primary care physician and Certified Medical Examiner (CME) before beginning any new exercise or nutrition program.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
