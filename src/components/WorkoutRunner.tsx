import React, { useState, useEffect } from 'react';
import { Play, Pause, Check, CheckCircle2, ChevronRight, ChevronLeft, ShieldCheck, AlertCircle, Volume2, VolumeX, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TrainingDay, Exercise, WorkoutLogEntry } from '../types';
import { 
  DifficultyToggle, 
  ExerciseDifficultyLevel, 
  getAdjustedExercise 
} from '../lib/workoutDifficulty';
import {
  getSetProgressStore,
  setExerciseLoggedSets,
  setExerciseSetRpe,
  getDayLoggedSetEfforts,
  markAllRoutineSetsComplete,
  SvgProgressTrack
} from '../lib/setProgress';
import {
  EffortBadge,
  EffortLegendButton,
  SetEffortPill,
  getEffortProgressionGuidance
} from '../lib/effortScale';

interface WorkoutRunnerProps {
  day: TrainingDay;
  onClose: () => void;
  onWorkoutComplete: (log: WorkoutLogEntry) => void;
}

export const WorkoutRunner: React.FC<WorkoutRunnerProps> = ({
  day,
  onClose,
  onWorkoutComplete
}) => {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [restTimeRemaining, setRestTimeRemaining] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [completedExercises, setCompletedExercises] = useState<Record<string, number>>(() => {
    const existing = getSetProgressStore()[day.id]?.exercises;
    return existing ? { ...existing } : {};
  });
  // Internal numeric RPE per exercise -> setNumber (hidden from UI)
  const [setRpeMap, setSetRpeMap] = useState<Record<string, Record<number, number>>>(() => {
    const existing = getSetProgressStore()[day.id]?.setRpes;
    return existing ? { ...existing } : {};
  });
  const [elapsedTotalSec, setElapsedTotalSec] = useState(0);
  const [difficultyMap, setDifficultyMap] = useState<Record<string, ExerciseDifficultyLevel>>({});

  const baseExercise: Exercise = day.exercises[currentExerciseIndex];
  const currentExercise = baseExercise;
  const currentDiff = difficultyMap[baseExercise.id] || 'Intermediate (As listed)';
  const currentAdjusted = getAdjustedExercise(baseExercise, currentDiff);

  const routineTargets = day.exercises.map((ex) => {
    const diff = difficultyMap[ex.id] || 'Intermediate (As listed)';
    const adj = getAdjustedExercise(ex, diff);
    return {
      id: ex.id,
      name: ex.name,
      targetSets: adj.sets,
      targetRpe: adj.targetRpe
    };
  });

  const getSetNumericRpe = (exId: string, setNum: number, fallbackRpe: number): number => {
    const saved = setRpeMap[exId]?.[setNum];
    return typeof saved === 'number' && Number.isFinite(saved) ? saved : fallbackRpe;
  };

  const handleSetEffortChange = (exId: string, setNum: number, numericRpe: number) => {
    setSetRpeMap((prev) => ({
      ...prev,
      [exId]: {
        ...(prev[exId] || {}),
        [setNum]: numericRpe
      }
    }));
    setExerciseSetRpe(day.id, exId, setNum, numericRpe);
  };

  const totalRoutineSets = routineTargets.reduce((acc, item) => acc + Math.max(1, item.targetSets), 0);
  const totalLoggedSets = routineTargets.reduce((acc, item) => {
    const logged = completedExercises[item.id] || 0;
    return acc + Math.min(item.targetSets, logged);
  }, 0);
  const routinePercentage = totalRoutineSets > 0 ? Math.round((totalLoggedSets / totalRoutineSets) * 100) : 0;

  const handleDifficultyChange = (lvl: ExerciseDifficultyLevel) => {
    setDifficultyMap(prev => ({
      ...prev,
      [baseExercise.id]: lvl
    }));
  };

  // Sound generator using Web Audio API
  const playBeep = (freq: number = 880, durationMs: number = 150) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationMs / 1000);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + durationMs / 1000);
    } catch {
      // AudioContext could be blocked by autoplay policy until user gesture
    }
  };

  // Overall workout clock
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isPaused) {
        setElapsedTotalSec((prev) => prev + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Rest timer countdown
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isResting && !isPaused && restTimeRemaining > 0) {
      interval = setInterval(() => {
        setRestTimeRemaining((prev) => {
          if (prev <= 4 && prev > 1) {
            playBeep(600, 100);
          } else if (prev === 1) {
            playBeep(1200, 350);
          }
          if (prev <= 1) {
            setIsResting(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isResting, isPaused, restTimeRemaining]);

  const handleCompleteSet = (overrideSetNum?: number) => {
    playBeep(880, 150);
    const targetSetNum = overrideSetNum ?? currentSet;
    const newCount = Math.max(targetSetNum, (completedExercises[baseExercise.id] || 0) + 1);
    const chosenRpe = getSetNumericRpe(baseExercise.id, targetSetNum, currentAdjusted.targetRpe);

    setCompletedExercises({
      ...completedExercises,
      [baseExercise.id]: newCount
    });
    setExerciseLoggedSets(day.id, baseExercise.id, newCount);
    setExerciseSetRpe(day.id, baseExercise.id, targetSetNum, chosenRpe);

    if (targetSetNum < currentAdjusted.sets) {
      setCurrentSet(targetSetNum + 1);
      if (currentAdjusted.restSeconds > 0) {
        setIsResting(true);
        setRestTimeRemaining(currentAdjusted.restSeconds);
      }
    } else {
      // Finished all sets for this exercise
      if (currentExerciseIndex < day.exercises.length - 1) {
        setCurrentExerciseIndex((idx) => idx + 1);
        setCurrentSet(1);
        if (currentAdjusted.restSeconds > 0) {
          setIsResting(true);
          setRestTimeRemaining(currentAdjusted.restSeconds + 15);
        }
      } else {
        // Entire protocol completed!
        handleFinishEntireWorkout();
      }
    }
  };

  const handleFinishEntireWorkout = () => {
    markAllRoutineSetsComplete(day.id, routineTargets);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF6B00', '#E2E8F0', '#FFA000', '#38BDF8']
    });

    const durationMin = Math.max(1, Math.round(elapsedTotalSec / 60));
    const estimatedCals = Math.round(durationMin * 8.5);
    const { setEfforts, averageRpe } = getDayLoggedSetEfforts(day.id, routineTargets);

    const isCustomCoachingDay = day.id.startsWith('custom') || day.subtitle?.toLowerCase().includes('custom');
    const isRoadWarriorDay = day.id.startsWith('rw') || day.subtitle?.toLowerCase().includes('road warrior') || day.subtitle?.toLowerCase().includes('planet fitness');
    const isFlatbedReadyDay = day.id.startsWith('fb') || day.subtitle?.toLowerCase().includes('flatbed');
    const isLightDbDay = day.id.startsWith('db');

    let logType: WorkoutLogEntry['type'] = 'rest-stop-protocol';
    let logNote = `Completed all ${day.exercises.length} tactical rig movements under AJ Risner Rest Stop Protocol.`;

    if (isFlatbedReadyDay) {
      logType = 'flatbed-ready';
      logNote = `Completed all ${day.exercises.length} flatbed conditioning movements under Flatbed Ready: 5-Week OTR Hitch Program.`;
    } else if (isRoadWarriorDay) {
      logType = 'road-warrior';
      logNote = `Completed all ${day.exercises.length} compound lifts under Coach AJ Risner Road Warrior Gym Protocol.`;
    } else if (isLightDbDay) {
      logType = 'light-db';
      logNote = `Completed all ${day.exercises.length} light dumbbell movements under Coach AJ Risner Light DB Protocol.`;
    } else if (isCustomCoachingDay) {
      logType = 'custom-coaching';
      logNote = `Completed all ${day.exercises.length} tactical movements under Coach AJ Risner Custom 1-on-1 Coaching Protocol.`;
    }

    const logEntry: WorkoutLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      type: logType,
      title: `${day.title} (Day ${day.dayNumber})`,
      durationMinutes: durationMin,
      caloriesBurned: estimatedCals,
      averageRpe,
      setEfforts: setEfforts.length > 0 ? setEfforts : undefined,
      notes: logNote
    };

    onWorkoutComplete(logEntry);
  };

  const formatSec = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#080A0C]/95 backdrop-blur-md flex flex-col justify-between overflow-y-auto">
      {/* Top Protocol Header */}
      <div className="border-b border-[#1E2530] bg-[#0E1116] px-4 py-3 sticky top-0 z-20 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-[#FF6B00] text-[#0D0F12] font-black font-heading flex items-center justify-center text-sm shadow">
              D{day.dayNumber}
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white uppercase font-heading tracking-wide">
                {day.title}
              </h2>
              <div className="flex items-center gap-2 text-xs text-[#94A3B8] font-tactical">
                <span>ELAPSED: {formatSec(elapsedTotalSec)}</span>
                <span>•</span>
                <span className="text-[#FF6B00]">EXERCISE {currentExerciseIndex + 1} / {day.exercises.length}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-[#181D26] border border-[#252E3C] text-[10px] font-tactical font-bold uppercase text-slate-300">
              <span>EFFORT</span>
              <EffortLegendButton align="right" />
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-lg bg-[#181D26] text-[#CBD5E1] hover:text-white border border-[#252E3C]"
              title={soundEnabled ? 'Mute audio cues' : 'Enable audio cues'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-[#FF6B00]" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="p-2 rounded-lg bg-[#181D26] text-[#CBD5E1] hover:text-white border border-[#252E3C]"
              title={isPaused ? 'Resume' : 'Pause'}
            >
              {isPaused ? <Play className="w-4 h-4 text-emerald-400" /> : <Pause className="w-4 h-4 text-amber-400" />}
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-[#181D26] text-[#CBD5E1] hover:text-white border border-[#252E3C]"
              title="Exit workout"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Routine Completion Progress Bar based on Logged Sets */}
        <div className="max-w-4xl mx-auto w-full space-y-1">
          <div className="flex items-center justify-between text-[10px] font-tactical">
            <span className="text-slate-400 uppercase font-bold">
              ROUTINE SETS LOGGED: <strong className="text-white">{totalLoggedSets} / {totalRoutineSets}</strong>
            </span>
            <span className="font-mono font-black text-[#FF6B00]">
              {routinePercentage}% COMPLETE
            </span>
          </div>
          <SvgProgressTrack
            percentage={routinePercentage}
            isComplete={routinePercentage >= 100}
            heightClass="h-1.5"
          />
        </div>
      </div>

      {/* Main Exercise Viewport */}
      <div className="max-w-4xl mx-auto w-full px-4 py-4 sm:py-6 flex-1 flex flex-col justify-center">
        {/* Rest Overlay or Active View */}
        {isResting ? (
          <div className="bg-[#12161E] border-2 border-[#FF6B00] rounded-2xl p-6 sm:p-10 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 tire-tread-pattern opacity-40 pointer-events-none"></div>
            <span className="px-3 py-1 rounded-full bg-[#FF6B00]/20 text-[#FF6B00] text-xs font-tactical uppercase font-bold tracking-widest">
              REST & REHYDRATE
            </span>
            <div className="text-6xl sm:text-7xl font-black font-tactical text-white my-4 tracking-tighter">
              {formatSec(restTimeRemaining)}
            </div>
            <p className="text-sm text-[#94A3B8] max-w-md mx-auto">
              Up Next: <span className="text-white font-bold">{baseExercise.name}</span> — Set {currentSet} of {currentAdjusted.sets}
            </p>

            <div className="flex items-center justify-center gap-3 mt-6">
              <button
                onClick={() => setRestTimeRemaining((r) => r + 15)}
                className="px-4 py-2 rounded-lg bg-[#1B222D] border border-[#2A3545] text-xs uppercase font-bold text-[#E2E8F0] hover:bg-[#252E3D]"
              >
                +15s Rest
              </button>
              <button
                onClick={() => setIsResting(false)}
                className="px-6 py-2 rounded-lg bg-[#FF6B00] text-[#0D0F12] text-xs uppercase font-black tracking-wider hover:bg-[#FF8526] transition shadow-lg shadow-[#FF6B00]/20"
              >
                Skip Rest & Resume
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Rig Anchor & Exercise Title Card */}
            <div className="bg-[#12151B] border border-[#222936] rounded-2xl p-5 sm:p-6 shadow-xl relative overflow-visible">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C222C] pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/30 text-xs font-tactical font-bold uppercase">
                    RIG ANCHOR: {baseExercise.rigAnchor}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#1C232E] text-slate-300 text-xs font-tactical font-medium">
                    {baseExercise.equipment}
                  </span>
                </div>
                <div className="text-xs font-tactical text-slate-400">
                  PACE: <span className="text-emerald-400 font-bold">{currentAdjusted.tempo || 'Slow and controlled'}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black uppercase text-white font-heading tracking-wide">
                    {baseExercise.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#94A3B8] font-medium mt-1">
                    Target: <span className="text-[#CBD5E1]">{baseExercise.targetArea}</span>
                  </p>
                </div>
              </div>

              {/* Live Difficulty Toggle in Workout Runner */}
              <div className="bg-[#0B0E14] p-2.5 rounded-xl border border-[#1E2533] flex flex-col md:flex-row md:items-center justify-between gap-2.5 mt-4 w-full min-w-0">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[10px] font-tactical uppercase font-bold text-slate-400 shrink-0">
                    Difficulty Toggle:
                  </span>
                  <span className={`text-[10px] font-tactical font-bold px-2 py-0.5 rounded border truncate ${currentAdjusted.levelBadge.colorClasses}`}>
                    {currentAdjusted.levelBadge.label} • {currentAdjusted.levelBadge.sublabel}
                  </span>
                </div>
                <div className="w-full md:w-auto md:min-w-[270px] shrink-0">
                  <DifficultyToggle
                    currentLevel={currentDiff}
                    onChange={handleDifficultyChange}
                    size="sm"
                  />
                </div>
              </div>

              {/* Compact Per-Set Active Logger with Selectable 4-Tier Effort Pills */}
              <div className="mt-4 bg-[#0B0E14] rounded-xl border border-[#1E2636] overflow-visible">
                {/* Column Header Row */}
                <div className="grid grid-cols-[64px_1fr_auto_auto] items-center gap-2 px-3 py-2 border-b border-[#1A2230] text-[10px] font-tactical font-black uppercase tracking-wider text-slate-400">
                  <span>SET</span>
                  <span>TARGET</span>
                  <span className="inline-flex items-center justify-end gap-1">
                    <span>EFFORT</span>
                    <EffortLegendButton align="right" />
                  </span>
                  <span className="w-16 text-right">LOG</span>
                </div>

                {/* Tight, Thumb-Friendly Set Rows */}
                <div className="divide-y divide-[#161D29]">
                  {Array.from({ length: currentAdjusted.sets }).map((_, idx) => {
                    const setNum = idx + 1;
                    const loggedForEx = completedExercises[baseExercise.id] || 0;
                    const isDone = setNum <= loggedForEx || setNum < currentSet;
                    const isCurrent = setNum === currentSet && !isDone;
                    const isTopSet = setNum === currentAdjusted.sets;
                    const setNumericRpe = getSetNumericRpe(
                      baseExercise.id,
                      setNum,
                      currentAdjusted.targetRpe
                    );

                    return (
                      <div
                        key={setNum}
                        className={`grid grid-cols-[64px_1fr_auto_auto] items-center gap-2 px-3 py-2 transition ${
                          isCurrent
                            ? 'bg-[#FF6B00]/10'
                            : isDone
                            ? 'bg-emerald-950/20'
                            : 'bg-transparent'
                        }`}
                      >
                        <span
                          className={`font-tactical text-xs font-black uppercase ${
                            isDone
                              ? 'text-emerald-400'
                              : isCurrent
                              ? 'text-[#FF6B00]'
                              : 'text-slate-400'
                          }`}
                        >
                          Set {setNum}
                        </span>

                        <span className="text-xs font-tactical font-bold text-slate-200 truncate">
                          {currentAdjusted.repsOrDuration}
                        </span>

                        <SetEffortPill
                          currentRpe={setNumericRpe}
                          isTopSet={isTopSet}
                          align="right"
                          onSelect={(numericRpe) =>
                            handleSetEffortChange(baseExercise.id, setNum, numericRpe)
                          }
                        />

                        <div className="w-16 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleCompleteSet(setNum)}
                            className={`px-2 py-1 rounded-md font-tactical text-[10px] font-black uppercase tracking-wider border transition flex items-center gap-1 ${
                              isDone
                                ? 'bg-emerald-600/25 text-emerald-300 border-emerald-500/60'
                                : isCurrent
                                ? 'bg-[#FF6B00] text-[#0D0F12] border-[#FF6B00] shadow-sm shadow-[#FF6B00]/30'
                                : 'bg-[#161D28] text-slate-400 border-[#263143] hover:text-white hover:border-[#FF6B00]/60'
                            }`}
                          >
                            {isDone ? (
                              <>
                                <Check className="w-3 h-3 stroke-[3]" />
                                <span>DONE</span>
                              </>
                            ) : (
                              <span>LOG</span>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Active Set Action & Plain-English Progression Guidance */}
              <div className="mt-4 p-4 rounded-xl bg-[#161B23] border border-[#263140] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-tactical text-slate-400 uppercase tracking-wider">
                      SET {currentSet} TARGET:
                    </span>
                    <EffortBadge
                      rpe={getSetNumericRpe(baseExercise.id, currentSet, currentAdjusted.targetRpe)}
                    />
                  </div>
                  <span className="text-xl sm:text-2xl font-black text-[#FF6B00] font-tactical block leading-tight">
                    {currentAdjusted.repsOrDuration}
                  </span>
                  <span className="text-[11px] text-slate-400 font-tactical block">
                    {
                      getEffortProgressionGuidance(
                        currentAdjusted.targetRpe,
                        getSetNumericRpe(baseExercise.id, currentSet, currentAdjusted.targetRpe)
                      ).message
                    }
                  </span>
                </div>
                <button
                  id="complete-set-btn"
                  onClick={() => handleCompleteSet(currentSet)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FF8526] hover:from-[#FF7A1A] hover:to-[#FF9440] text-[#0D0F12] font-black uppercase text-sm tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#FF6B00]/25 active:scale-95 transition shrink-0"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#0D0F12]" />
                  <span>Log Set {currentSet}</span>
                </button>
              </div>

              {/* AJ Risner Coaching Cue */}
              <div className="mt-4 p-3.5 rounded-xl bg-[#0D1015] border-l-4 border-[#FF6B00] border-y border-r border-[#1C222C]">
                <span className="text-[10px] font-tactical uppercase font-bold text-[#FF6B00] block mb-0.5">
                  AJ RISNER INSTRUCTION (SLOW &amp; CONTROLLED):
                </span>
                <p className="text-xs sm:text-sm text-[#E2E8F0] italic leading-relaxed">
                  {currentAdjusted.coachingCue}
                </p>
              </div>

              {/* Postural Benefit & Safety Notes */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-[#141820] border border-[#222A36]">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-bold uppercase mb-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Postural & Road Benefit</span>
                  </div>
                  <p className="text-[#94A3B8]">{currentExercise.posturalBenefit}</p>
                </div>
                {currentExercise.hazardNote ? (
                  <div className="p-3 rounded-lg bg-amber-950/20 border border-amber-800/40">
                    <div className="flex items-center gap-1.5 text-amber-400 font-bold uppercase mb-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Commercial Rig Caution</span>
                    </div>
                    <p className="text-[#CBD5E1]">{currentExercise.hazardNote}</p>
                  </div>
                ) : (
                  <div className="p-3 rounded-lg bg-[#141820] border border-[#222A36]">
                    <div className="flex items-center gap-1.5 text-[#FF6B00] font-bold uppercase mb-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Zero Gym Compliance</span>
                    </div>
                    <p className="text-[#94A3B8]">Utilizes vehicle anchor points and driver bodyweight.</p>
                  </div>
                )}
              </div>

              {/* Step-by-step Tactical Guide */}
              <div className="mt-4 border-t border-[#1C232E] pt-3">
                <span className="text-[11px] font-tactical text-slate-400 uppercase tracking-wider block mb-2">
                  TACTICAL EXECUTION STEPS
                </span>
                <ol className="space-y-1.5 text-xs text-[#CBD5E1]">
                  {currentExercise.stepGuide.map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-[#1F2633] text-[#FF6B00] text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {sIdx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Exercise Navigation Bar */}
      <div className="border-t border-[#1C222C] bg-[#0A0D11] px-4 py-3 sticky bottom-0 z-20">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={() => {
              if (currentExerciseIndex > 0) {
                setCurrentExerciseIndex((i) => i - 1);
                setCurrentSet(1);
                setIsResting(false);
              }
            }}
            disabled={currentExerciseIndex === 0}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#141922] text-xs font-bold uppercase text-[#CBD5E1] hover:text-white border border-[#242D3B] disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Prev Movement</span>
          </button>

          <button
            onClick={handleFinishEntireWorkout}
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black uppercase tracking-wider"
          >
            Finish & Log Session
          </button>

          <button
            onClick={() => {
              if (currentExerciseIndex < day.exercises.length - 1) {
                setCurrentExerciseIndex((i) => i + 1);
                setCurrentSet(1);
                setIsResting(false);
              }
            }}
            disabled={currentExerciseIndex === day.exercises.length - 1}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#141922] text-xs font-bold uppercase text-[#CBD5E1] hover:text-white border border-[#242D3B] disabled:opacity-40"
          >
            <span>Next Movement</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
