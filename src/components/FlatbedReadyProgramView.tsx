import React, { useState, useMemo } from 'react';
import {
  Play,
  Truck,
  Clock,
  Flame,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  ChevronDown,
  ChevronUp,
  FileText,
  Calendar,
  AlertTriangle,
  RefreshCw,
  Dumbbell,
  Award
} from 'lucide-react';
import { TrainingDay, WorkoutLogEntry } from '../types';
import {
  FLATBED_READY_PROTOCOLS,
  FLATBED_READY_WEEKS,
  FLATBED_READY_RULES,
  FLATBED_READY_PDF_URL,
  getFlatbedDayForWeek
} from '../data/protocols';
import {
  DifficultyToggle,
  ExerciseDifficultyLevel,
  getAdjustedExercise,
  buildAdjustedTrainingDay
} from '../lib/workoutDifficulty';
import {
  useSetProgressStore,
  calculateRoutineProgress,
  WorkoutCardProgressBar,
  RoutineHeaderProgressBar,
  ExerciseCardSetProgress
} from '../lib/setProgress';
import { EffortBadge, EffortLegendButton } from '../lib/effortScale';

interface FlatbedReadyProgramViewProps {
  onStartDayWorkout: (day: TrainingDay) => void;
  loggedWorkouts: WorkoutLogEntry[];
  onContactCoach: () => void;
}

export const FlatbedReadyProgramView: React.FC<FlatbedReadyProgramViewProps> = ({
  onStartDayWorkout,
  loggedWorkouts,
  onContactCoach
}) => {
  const [selectedWeek, setSelectedWeek] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedDayId, setSelectedDayId] = useState<string>('fb-1');
  const [showDailyReset, setShowDailyReset] = useState<boolean>(true);
  const [completedResetSteps, setCompletedResetSteps] = useState<Record<number, boolean>>({});
  const [globalDifficulty, setGlobalDifficulty] = useState<ExerciseDifficultyLevel>('Intermediate (As listed)');
  const [exerciseDifficultyMap, setExerciseDifficultyMap] = useState<Record<string, ExerciseDifficultyLevel>>({});
  const setProgressStore = useSetProgressStore();

  const activeWeekConfig =
    FLATBED_READY_WEEKS.find((w) => w.weekNumber === selectedWeek) || FLATBED_READY_WEEKS[0];

  const baseSelectedDay =
    FLATBED_READY_PROTOCOLS.find((d) => d.id === selectedDayId) || FLATBED_READY_PROTOCOLS[0];

  // Apply the selected 5-Week OTR Roadmap progression to the active day
  const weekProgressedDay = useMemo(
    () => getFlatbedDayForWeek(baseSelectedDay, selectedWeek),
    [baseSelectedDay, selectedWeek]
  );

  const isMetconDay = baseSelectedDay.id === 'fb-4';

  const getDifficultyForEx = (exId: string): ExerciseDifficultyLevel => {
    return exerciseDifficultyMap[exId] || globalDifficulty;
  };

  const getDayTargetsForWeek = (day: TrainingDay) => {
    const progressed = getFlatbedDayForWeek(day, selectedWeek);
    return progressed.exercises.map((ex) => ({
      id: ex.id,
      targetSets: getAdjustedExercise(ex, getDifficultyForEx(ex.id)).sets
    }));
  };

  const isDayLoggedInHistory = (day: TrainingDay) =>
    loggedWorkouts.some((w) => w.title.toLowerCase().includes(day.title.toLowerCase()));

  const selectedDayTargets = getDayTargetsForWeek(baseSelectedDay);
  const selectedDayProgress = calculateRoutineProgress(
    weekProgressedDay.id,
    selectedDayTargets,
    isDayLoggedInHistory(baseSelectedDay),
    setProgressStore
  );

  const handleExerciseDifficultyChange = (exId: string, level: ExerciseDifficultyLevel) => {
    setExerciseDifficultyMap((prev) => ({
      ...prev,
      [exId]: level
    }));
  };

  const handleGlobalDifficultyChange = (level: ExerciseDifficultyLevel) => {
    setGlobalDifficulty(level);
    const updated: Record<string, ExerciseDifficultyLevel> = {};
    weekProgressedDay.exercises.forEach((ex) => {
      updated[ex.id] = level;
    });
    setExerciseDifficultyMap(updated);
  };

  const handleStartWorkout = () => {
    const adjustedDay = buildAdjustedTrainingDay(
      weekProgressedDay,
      exerciseDifficultyMap,
      globalDifficulty
    );
    onStartDayWorkout(adjustedDay);
  };

  const toggleResetStep = (idx: number) => {
    setCompletedResetSteps((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Mission Intro Banner */}
      <div className="bg-[#12161E] border-l-4 border-[#FF6B00] border-y border-r border-[#202733] rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B00]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-tactical font-black bg-[#FF6B00] text-[#0D0F12] uppercase tracking-wider">
                LINEHAUL STRONG · FLATBED CONDITIONING
              </span>
              <span className="px-2.5 py-0.5 rounded text-[11px] font-tactical font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 uppercase tracking-wider">
                PRO ($30) &amp; 14-DAY TRIAL
              </span>
              <span className="text-xs font-tactical text-emerald-400 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                4 DAYS / WEEK (FLEXIBLE) • 25–35 MIN
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white font-heading tracking-wide">
              Flatbed Ready: 5-Week OTR Hitch Program
            </h2>

            <p className="text-xs sm:text-sm text-amber-300/90 font-tactical font-semibold">
              Road &amp; Yard Strength, Mobility, and Securement Conditioning for Flatbed Drivers
            </p>

            <p className="text-xs sm:text-sm text-[#94A3B8] max-w-3xl leading-relaxed">
              Designed for a standard 4-to-5-week over-the-road (OTR) dispatch cycle or pre-orientation preparation. This program builds the exact physical capacity required for flatbed work—heaving 80–120 lb lumber and steel tarps, cranking winch bars, throwing 4-inch straps, and climbing 5-foot decks—while reversing the hip flexor tightness and upper-back rounding caused by long hours behind the wheel.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={FLATBED_READY_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-xl bg-[#1A2330] hover:bg-[#222E40] border border-[#2D3B50] text-white text-xs font-tactical font-black uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-md"
              title="Open or download the official 3-page Flatbed Ready PDF field sheet"
            >
              <FileText className="w-4 h-4 text-[#FF6B00]" />
              <span>Official PDF Guide</span>
            </a>

            <button
              type="button"
              onClick={handleStartWorkout}
              className="px-5 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#FF8526] text-[#0A0D12] text-xs font-tactical font-black uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-lg shadow-[#FF6B00]/25"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Launch Wk {selectedWeek} · Day {baseSelectedDay.dayNumber}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Program Summary Specifications Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="p-3.5 rounded-xl bg-[#12161E] border border-[#222B38] space-y-1">
          <span className="text-[10px] font-tactical font-black text-[#FF6B00] uppercase tracking-wider block">
            SCHEDULE
          </span>
          <span className="text-xs font-bold text-white block">4 Days / Week (Flexible)</span>
          <span className="text-[11px] text-slate-400 block">Never double up missed days</span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#12161E] border border-[#222B38] space-y-1">
          <span className="text-[10px] font-tactical font-black text-[#FF6B00] uppercase tracking-wider block">
            SESSION TIME
          </span>
          <span className="text-xs font-bold text-white block">25–35 Minutes</span>
          <span className="text-[11px] text-slate-400 block">Fits tight truck-stop stops</span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#12161E] border border-[#222B38] space-y-1">
          <span className="text-[10px] font-tactical font-black text-[#FF6B00] uppercase tracking-wider block">
            GEAR REQUIRED
          </span>
          <span className="text-xs font-bold text-white block">Bodyweight, Heavy Band, Step</span>
          <span className="text-[11px] text-slate-400 block">Cab step, bumper &amp; rig rail</span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#12161E] border border-[#222B38] space-y-1">
          <span className="text-[10px] font-tactical font-black text-[#FF6B00] uppercase tracking-wider block">
            OTR CYCLE
          </span>
          <span className="text-xs font-bold text-white block">5-Week Progressive Hitch</span>
          <span className="text-[11px] text-slate-400 block">Break-In → Peak → Deload</span>
        </div>

        <div className="p-3.5 rounded-xl bg-[#12161E] border border-[#222B38] space-y-1 sm:col-span-2 lg:col-span-1">
          <span className="text-[10px] font-tactical font-black text-[#FF6B00] uppercase tracking-wider block">
            ABILITY LEVEL
          </span>
          <span className="text-xs font-bold text-white block">Beginner / Interm. / Adv.</span>
          <span className="text-[11px] text-slate-400 block">Auto-scales sets, reps &amp; rest</span>
        </div>
      </div>

      {/* Interactive 5-Week OTR Progression Roadmap */}
      <div className="bg-[#10141C] border border-[#222B38] rounded-2xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#1E2532] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#FF6B00]" />
              <span className="text-[10px] font-tactical font-black uppercase tracking-wider text-[#FF6B00]">
                INTERACTIVE 5-WEEK OTR PROGRESSION ROADMAP
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-black uppercase text-white font-heading tracking-wide">
              Select Your Active Hitch Week (Currently: {activeWeekConfig.label} — {activeWeekConfig.otrPhase})
            </h3>
            <p className="text-xs text-slate-400 font-tactical max-w-3xl">
              Follow the same 4-day exercise split each week to build muscle memory in tight truck-stop parking spaces while progressively increasing volume, tempo, and conditioning across your hitch. Tap any week below to auto-calibrate today&apos;s workout prescription.
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#161E2B] border border-[#FF6B00]/50 shrink-0 text-left md:text-right">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase inline-flex items-center gap-1 md:justify-end">
              <span>ACTIVE EFFORT</span>
              <EffortLegendButton align="right" />
            </span>
            <div className="flex items-center gap-2 md:justify-end mt-0.5">
              <EffortBadge rpe={activeWeekConfig.targetRpe} size="sm" />
              <span className="text-xs font-tactical font-black text-[#FF6B00]">
                {activeWeekConfig.setsAndVolume}
              </span>
            </div>
          </div>
        </div>

        {/* Clickable 5-Week Selector Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#222D3F] bg-[#151C27] text-slate-300 font-tactical uppercase text-[11px]">
                <th className="py-2.5 px-3 rounded-tl-lg">Week</th>
                <th className="py-2.5 px-3">OTR Phase</th>
                <th className="py-2.5 px-3">
                  <span className="inline-flex items-center gap-1">
                    <span>Effort</span>
                    <EffortLegendButton align="left" />
                  </span>
                </th>
                <th className="py-2.5 px-3">Sets &amp; Volume</th>
                <th className="py-2.5 px-3">Tempo &amp; Effort Rule</th>
                <th className="py-2.5 px-3 rounded-tr-lg">Day 4 Metcon</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A2230] font-tactical">
              {FLATBED_READY_WEEKS.map((wk) => {
                const isActive = wk.weekNumber === selectedWeek;
                return (
                  <tr
                    key={wk.weekNumber}
                    onClick={() => setSelectedWeek(wk.weekNumber)}
                    className={`cursor-pointer transition ${
                      isActive
                        ? 'bg-[#FF6B00]/15 text-white'
                        : 'hover:bg-[#161D29] text-slate-300'
                    }`}
                  >
                    <td className="py-3 px-3 font-black whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            isActive ? 'bg-[#FF6B00] shadow shadow-[#FF6B00]' : 'bg-slate-600'
                          }`}
                        />
                        <span className={isActive ? 'text-[#FF6B00]' : 'text-white'}>
                          {wk.label}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-bold text-white whitespace-nowrap">
                      {wk.otrPhase}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <EffortBadge rpe={wk.targetRpe} />
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap text-amber-300 font-semibold">
                      {wk.setsAndVolume}
                    </td>
                    <td className="py-3 px-3 text-slate-300 leading-snug min-w-[240px]">
                      {wk.tempoAndIntensityRule}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap font-mono text-emerald-400 font-bold">
                      {wk.day4MetconLabel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4-Day Split Selector Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {FLATBED_READY_PROTOCOLS.map((day) => {
          const isSelected = day.id === selectedDayId;
          const dayProgress = calculateRoutineProgress(
            day.id,
            getDayTargetsForWeek(day),
            isDayLoggedInHistory(day),
            setProgressStore
          );

          return (
            <button
              key={day.id}
              type="button"
              onClick={() => setSelectedDayId(day.id)}
              className={`p-4 rounded-xl text-left border transition relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'bg-[#18202C] border-[#FF6B00] shadow-lg shadow-[#FF6B00]/15'
                  : 'bg-[#12151B] border-[#222834] hover:border-slate-600 hover:bg-[#151921]'
              }`}
            >
              {isSelected && (
                <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden pointer-events-none">
                  <div className="w-16 h-4 bg-[#FF6B00] rotate-45 translate-x-3 translate-y-1 text-center text-[9px] font-black text-[#0D0F12]">
                    ACTIVE
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`text-xs font-tactical font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      isSelected ? 'bg-[#FF6B00] text-[#0D0F12]' : 'bg-[#1F2734] text-slate-300'
                    }`}
                  >
                    DAY 0{day.dayNumber}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-tactical">
                    <Clock className="w-3.5 h-3.5 text-[#FF6B00]" />
                    <span>
                      {day.id === 'fb-4'
                        ? `${activeWeekConfig.day4MetconRounds} RDS`
                        : `${day.durationMinutes} MIN`}
                    </span>
                  </div>
                </div>

                <h3 className="font-heading font-black text-base text-white uppercase tracking-wide leading-snug">
                  {day.title}
                </h3>
                <p className="text-[11px] text-[#94A3B8] font-tactical mt-1 line-clamp-2">
                  {day.subtitle.split('•')[0].trim()}
                </p>
              </div>

              <div className="w-full">
                <WorkoutCardProgressBar summary={dayProgress} />
                <div className="mt-2.5 pt-2.5 border-t border-[#202734] flex items-center justify-between text-xs font-tactical">
                  <span className="text-slate-400">
                    {day.id === 'fb-4' ? '5-Station Metcon' : `${day.exercises.length} Flatbed Lifts`}
                  </span>
                  {dayProgress.isComplete ? (
                    <span className="flex items-center gap-1 text-emerald-400 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>DONE</span>
                    </span>
                  ) : (
                    <span
                      className={`flex items-center gap-0.5 ${
                        isSelected ? 'text-[#FF6B00] font-bold' : 'text-slate-500'
                      }`}
                    >
                      <span>VIEW</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Selected Day Detail Stage */}
      <div className="bg-[#12161E] border border-[#232B38] rounded-2xl p-5 sm:p-7 shadow-2xl space-y-6">
        {/* Header Strip & Launch Button */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#1E2532]">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/40 text-xs font-tactical font-black uppercase">
                FLATBED DAY 0{baseSelectedDay.dayNumber} • {activeWeekConfig.label.toUpperCase()}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-tactical font-bold uppercase">
                PHASE: {activeWeekConfig.otrPhase}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <EffortBadge rpe={activeWeekConfig.targetRpe} size="sm" />
                <EffortLegendButton align="left" />
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black font-heading uppercase text-white tracking-wide">
              Day {baseSelectedDay.dayNumber}: {baseSelectedDay.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#94A3B8] max-w-3xl leading-relaxed">
              {baseSelectedDay.description}
            </p>
          </div>

          <button
            type="button"
            onClick={handleStartWorkout}
            className="self-start md:self-center shrink-0 bg-[#FF6B00] hover:bg-[#E05E00] text-[#0D0F12] font-heading font-black px-6 py-3.5 rounded-xl uppercase tracking-wider text-sm flex items-center gap-2.5 shadow-xl shadow-[#FF6B00]/25 transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>START ACTIVE TIMER ({weekProgressedDay.durationMinutes} MIN)</span>
          </button>
        </div>

        {/* Daily Routine Completion Progress Bar */}
        <RoutineHeaderProgressBar
          summary={selectedDayProgress}
          exercises={selectedDayTargets}
          routineLabel={`FLATBED DAY 0${baseSelectedDay.dayNumber} (${activeWeekConfig.label.toUpperCase()}) COMPLETION`}
        />

        {/* Active Week Rule Callout */}
        <div className="p-3.5 rounded-xl bg-[#161D29] border border-[#FF6B00]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-tactical">
          <div className="flex items-start gap-2.5">
            <Zap className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
            <div>
              <span className="text-amber-300 font-black uppercase tracking-wider">
                {activeWeekConfig.label} Rule ({activeWeekConfig.otrPhase}):{' '}
              </span>
              <span className="text-slate-200">{activeWeekConfig.tempoAndIntensityRule}</span>
            </div>
          </div>
          {isMetconDay && (
            <span className="px-2.5 py-1 rounded-lg bg-emerald-950/90 border border-emerald-600/50 text-emerald-300 font-mono font-bold whitespace-nowrap shrink-0">
              METCON: {activeWeekConfig.day4MetconLabel}
            </span>
          )}
        </div>

        {/* Master Ability Level Calibration Bar */}
        <div className="bg-[#121620] border-2 border-[#263346] rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-md">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-heading font-black text-white uppercase tracking-wider">
                Ability Level &amp; Volume Calibration
              </span>
              <span className="text-[10px] font-tactical px-2 py-0.5 rounded bg-[#1C2535] text-amber-400 border border-[#2B394E] font-bold">
                Beginner • Intermediate • Advanced
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-tactical">
              Scale the entire {activeWeekConfig.label} workout to your current ability level, or adjust individual movements below.
            </p>
          </div>
          <div className="w-full md:w-auto md:min-w-[300px] shrink-0">
            <DifficultyToggle
              currentLevel={globalDifficulty}
              onChange={handleGlobalDifficultyChange}
              size="md"
            />
          </div>
        </div>

        {/* Exercise / Metcon Circuit Blueprint */}
        <div className="space-y-4 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-heading font-black text-lg text-white uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#FF6B00]" />
              <span>
                {isMetconDay
                  ? `Metcon Circuit Blueprint (${activeWeekConfig.day4MetconRounds} Rounds • ${activeWeekConfig.day4MetconRestSeconds}s Rest Between Rounds)`
                  : `Flatbed Exercise Blueprint (${weekProgressedDay.exercises.length} Movements)`}
              </span>
            </h4>
            <span className="text-xs font-tactical text-slate-400">
              {activeWeekConfig.label} • {activeWeekConfig.setsAndVolume}
            </span>
          </div>

          <div className="space-y-3.5">
            {weekProgressedDay.exercises.map((ex, index) => {
              const currentExDiff = getDifficultyForEx(ex.id);
              const adjusted = getAdjustedExercise(ex, currentExDiff);
              const exLoggedSets = selectedDayProgress.exerciseBreakdown[ex.id]?.logged || 0;

              return (
                <div
                  key={ex.id}
                  className="bg-[#151A23] border border-[#252E3C] hover:border-[#38465B] rounded-xl p-4 sm:p-5 transition space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 h-6 rounded-lg bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/30 font-tactical font-black text-xs flex items-center justify-center shrink-0">
                        0{index + 1}
                      </span>
                      <div>
                        <h5 className="font-heading font-black text-base text-white uppercase tracking-wide">
                          {ex.name}
                        </h5>
                        <span className="text-xs font-tactical text-[#FF6B00] font-semibold">
                          TARGET: {ex.targetArea}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                      <span className="px-2.5 py-1 rounded-md bg-[#1D2533] border border-[#2C384C] text-xs font-tactical font-black text-white">
                        {isMetconDay
                          ? `${adjusted.sets} ROUNDS × ${adjusted.repsOrDuration}`
                          : `${adjusted.sets} SETS × ${adjusted.repsOrDuration}`}
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-[#1D2533] border border-[#2C384C] text-xs font-tactical text-slate-300">
                        {adjusted.restSeconds === 0
                          ? 'REST: — (CONTINUOUS)'
                          : isMetconDay
                          ? `ROUND REST: ${adjusted.restSeconds}s`
                          : `REST: ${adjusted.restSeconds}s`}
                      </span>
                    </div>
                  </div>

                  {/* Individual Ability Level Toggle Strip */}
                  <div className="bg-[#0B0E14] p-2.5 rounded-lg border border-[#1E2533] flex flex-col md:flex-row md:items-center justify-between gap-2.5 w-full min-w-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[10px] font-tactical uppercase font-bold text-slate-400 shrink-0">
                        Ability Level:
                      </span>
                      <span
                        className={`text-[10px] font-tactical font-bold px-2 py-0.5 rounded border truncate ${adjusted.levelBadge.colorClasses}`}
                      >
                        {adjusted.levelBadge.label} • {adjusted.levelBadge.sublabel}
                      </span>
                    </div>
                    <div className="w-full md:w-auto md:min-w-[270px] shrink-0">
                      <DifficultyToggle
                        currentLevel={currentExDiff}
                        onChange={(lvl) => handleExerciseDifficultyChange(ex.id, lvl)}
                        size="sm"
                      />
                    </div>
                  </div>

                  {/* Visual Progress Bar & Set/Round Logger for this Movement */}
                  <ExerciseCardSetProgress
                    dayId={weekProgressedDay.id}
                    exerciseId={ex.id}
                    targetSets={adjusted.sets}
                    loggedSets={exLoggedSets}
                    allRoutineExercises={selectedDayTargets}
                    unitLabel={isMetconDay ? 'Round' : 'Set'}
                    targetRpe={adjusted.targetRpe}
                  />

                  {/* Rig Setup & Tempo Parameters */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-tactical pt-1">
                    <div className="p-2.5 rounded-lg bg-[#0F131A] border border-[#1E2530] text-slate-300">
                      <span className="text-[10px] text-slate-500 uppercase block font-bold">
                        RIG / YARD SETUP:
                      </span>
                      <span className="text-white font-medium">{ex.rigAnchor}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#0F131A] border border-[#1E2530] text-slate-300">
                      <span className="text-[10px] text-slate-500 uppercase block font-bold">
                        {isMetconDay ? 'CIRCUIT PACE & EFFORT:' : `${activeWeekConfig.label.toUpperCase()} TEMPO & EFFORT:`}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 mt-0.5">
                        <EffortBadge rpe={adjusted.targetRpe} />
                        <span className="text-emerald-400 font-bold">{adjusted.tempo}</span>
                      </div>
                    </div>
                  </div>

                  {/* Ability Level Intensity Note */}
                  <div className="text-[11px] font-tactical text-slate-400 bg-[#0E1218] px-3 py-1.5 rounded-lg border border-[#1C2330] break-words">
                    <span className="text-slate-300 font-bold uppercase text-[10px] mr-1.5 shrink-0">
                      ABILITY NOTE:
                    </span>
                    <span>{adjusted.intensityNote}</span>
                  </div>

                  {/* Flatbed Carryover & Form Cue */}
                  <div className="p-3 rounded-lg bg-[#1B222E]/80 border-l-2 border-[#FF6B00] text-xs font-tactical space-y-1">
                    <span className="text-[10px] font-black text-[#FF6B00] uppercase tracking-wider block">
                      FLATBED CARRYOVER &amp; FORM CUE:
                    </span>
                    <p className="text-slate-200 italic leading-relaxed">{adjusted.coachingCue}</p>
                  </div>

                  {/* Postural Benefit + Hazard Note */}
                  <div className="space-y-1.5">
                    <div className="text-xs font-tactical text-slate-300 flex items-start gap-2 pt-0.5">
                      <span className="text-[#FF6B00] font-bold shrink-0">FLATBED BENEFIT:</span>
                      <span className="text-slate-300 leading-normal">{ex.posturalBenefit}</span>
                    </div>
                    {ex.hazardNote && (
                      <div className="text-[11px] font-tactical text-amber-300/90 flex items-start gap-1.5 bg-amber-950/20 border border-amber-800/40 rounded-lg px-3 py-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>Yard Safety:</strong> {ex.hazardNote}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Step-by-Step Guide */}
                  {ex.stepGuide && ex.stepGuide.length > 0 && (
                    <div className="pt-2 border-t border-[#1F2734]">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {ex.stepGuide.map((step, sIdx) => (
                          <div
                            key={sIdx}
                            className="text-[11px] font-tactical text-slate-400 flex items-start gap-1.5"
                          >
                            <span className="text-[#FF6B00] font-bold">•</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Launcher Bar */}
        <div className="pt-4 border-t border-[#1E2532] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-tactical text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Interactive runner tracks your {activeWeekConfig.label} volume, ability level, rest clocks, and logs straight to your driver logbook.
            </span>
          </div>

          <button
            type="button"
            onClick={handleStartWorkout}
            className="w-full sm:w-auto bg-[#FF6B00] hover:bg-[#E05E00] text-[#0D0F12] font-heading font-black px-8 py-3 rounded-xl uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#FF6B00]/25 transition"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>
              START WK {selectedWeek} · DAY 0{baseSelectedDay.dayNumber} IN RUNNER
            </span>
          </button>
        </div>
      </div>

      {/* OTR Schedule Rules & Daily 5-Minute Pre/Post-Trip Reset */}
      <div className="bg-[#10141C] border border-[#222B38] rounded-2xl overflow-hidden shadow-xl">
        <button
          type="button"
          onClick={() => setShowDailyReset(!showDailyReset)}
          className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-[#141A24] transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-tactical font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                  EVERY DRIVING DAY • FUEL ISLAND OR PRE-BUNK
                </span>
                <span className="text-xs text-slate-400 font-tactical font-bold">5 MINUTES</span>
              </div>
              <h3 className="text-sm sm:text-base font-heading font-black uppercase text-white tracking-wide mt-0.5">
                OTR Schedule Rules &amp; Daily 5-Minute Pre/Post-Trip Reset
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-tactical text-slate-400">
            <span>{showDailyReset ? 'Hide Reset' : 'View Reset'}</span>
            {showDailyReset ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </button>

        {showDailyReset && (
          <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-2 border-t border-[#1C2330] bg-[#0E1218] space-y-4">
            {/* Missed Days & Live Unloads Rule */}
            <div className="p-4 rounded-xl bg-[#151C28] border-l-4 border-amber-400 border-y border-r border-[#242F42] space-y-1">
              <span className="text-xs font-heading font-black uppercase text-amber-300 tracking-wider block">
                {FLATBED_READY_RULES.missedDaysRule.title}
              </span>
              <p className="text-xs text-slate-200 font-tactical leading-relaxed">
                {FLATBED_READY_RULES.missedDaysRule.detail}
              </p>
            </div>

            {/* Daily 5-Minute Reset Checklist */}
            <div className="space-y-2">
              <p className="text-xs text-slate-300 font-tactical leading-relaxed">
                <strong className="text-white">{FLATBED_READY_RULES.dailyReset.title}:</strong>{' '}
                {FLATBED_READY_RULES.dailyReset.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                {FLATBED_READY_RULES.dailyReset.steps.map((step, idx) => {
                  const isChecked = !!completedResetSteps[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleResetStep(idx)}
                      className={`p-3.5 rounded-xl border transition cursor-pointer flex flex-col justify-between ${
                        isChecked
                          ? 'bg-emerald-950/30 border-emerald-600/50 text-white'
                          : 'bg-[#141A24] border-[#242E3E] hover:border-slate-500'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[10px] font-tactical font-black text-[#FF6B00] uppercase tracking-wider">
                            {step.prescription}
                          </span>
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center border ${
                              isChecked
                                ? 'bg-emerald-500 border-emerald-400 text-black'
                                : 'border-slate-600'
                            }`}
                          >
                            {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                        </div>
                        <h4 className="text-xs font-bold text-white font-tactical uppercase tracking-wide">
                          {step.name}
                        </h4>
                        <p className="text-[11px] text-slate-300 font-tactical mt-1 leading-normal">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Coaching & Orientation Support Strip */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#171E2B] via-[#141A24] to-[#171E2B] border border-[#263345] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/15 border border-[#FF6B00]/30 flex items-center justify-center text-[#FF6B00] shrink-0">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-tactical uppercase tracking-wide">
                    Prepping for Flatbed Orientation or Heavy Lumber/Steel Hitches?
                  </h4>
                  <p className="text-[11px] text-slate-400 font-tactical">
                    Need custom tarp-lifting or shoulder/back modifications for your rig? Reach out to Coach AJ Risner directly.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onContactCoach}
                className="shrink-0 px-4 py-2.5 rounded-lg bg-[#FF6B00] hover:bg-[#FF8526] text-[#0A0D12] text-xs font-tactical font-black uppercase tracking-wider flex items-center gap-1.5 transition shadow"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Message Coach AJ</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
