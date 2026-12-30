import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, RotateCcw, Check, Layers } from 'lucide-react';
import { LoggedSetEffort } from '../types';
import { EffortLegendButton, SetEffortPill } from './effortScale';

const SET_PROGRESS_STORAGE_KEY = 'linehaul_daily_set_progress_v1';
const SET_PROGRESS_EVENT = 'linehaul-set-progress-updated';

export interface DaySetRecord {
  updatedAt: string;
  exercises: Record<string, number>;
  /** Internal numeric RPE values per exercise & set number (hidden from UI) */
  setRpes?: Record<string, Record<number, number>>;
}

export type DaySetProgressMap = Record<string, DaySetRecord>;

export interface ExerciseSetTarget {
  id: string;
  targetSets: number;
}

export interface ExerciseProgressItem {
  logged: number;
  target: number;
  percentage: number;
  isDone: boolean;
}

export interface RoutineProgressSummary {
  dayId: string;
  loggedSets: number;
  totalSets: number;
  percentage: number;
  completedExercisesCount: number;
  totalExercisesCount: number;
  isComplete: boolean;
  isInProgress: boolean;
  hasExplicitTracking: boolean;
  exerciseBreakdown: Record<string, ExerciseProgressItem>;
}

export function getSetProgressStore(): DaySetProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(SET_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveSetProgressStore(store: DaySetProgressMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SET_PROGRESS_STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent(SET_PROGRESS_EVENT));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

export function setExerciseLoggedSets(
  dayId: string,
  exerciseId: string,
  setsLogged: number
): void {
  const store = getSetProgressStore();
  const currentDay = store[dayId] || {
    updatedAt: new Date().toISOString(),
    exercises: {},
    setRpes: {}
  };
  store[dayId] = {
    ...currentDay,
    updatedAt: new Date().toISOString(),
    exercises: {
      ...currentDay.exercises,
      [exerciseId]: Math.max(0, setsLogged)
    }
  };
  saveSetProgressStore(store);
}

export function setExerciseSetRpe(
  dayId: string,
  exerciseId: string,
  setNumber: number,
  numericRpe: number
): void {
  const store = getSetProgressStore();
  const currentDay = store[dayId] || {
    updatedAt: new Date().toISOString(),
    exercises: {},
    setRpes: {}
  };
  const existingSetRpes = currentDay.setRpes || {};
  const existingExRpes = existingSetRpes[exerciseId] || {};

  store[dayId] = {
    ...currentDay,
    updatedAt: new Date().toISOString(),
    setRpes: {
      ...existingSetRpes,
      [exerciseId]: {
        ...existingExRpes,
        [setNumber]: numericRpe
      }
    }
  };
  saveSetProgressStore(store);
}

export function getExerciseSetRpe(
  dayId: string,
  exerciseId: string,
  setNumber: number,
  fallbackRpe: number = 7,
  storeOverride?: DaySetProgressMap
): number {
  const store = storeOverride || getSetProgressStore();
  const saved = store[dayId]?.setRpes?.[exerciseId]?.[setNumber];
  return typeof saved === 'number' && Number.isFinite(saved) ? saved : fallbackRpe;
}

export function getDayLoggedSetEfforts(
  dayId: string,
  exercises: { id: string; name?: string; targetSets: number; targetRpe?: number }[],
  storeOverride?: DaySetProgressMap
): { setEfforts: LoggedSetEffort[]; averageRpe?: number } {
  const store = storeOverride || getSetProgressStore();
  const dayRecord = store[dayId];
  const setEfforts: LoggedSetEffort[] = [];

  exercises.forEach((ex) => {
    const loggedCount = dayRecord?.exercises?.[ex.id] ?? 0;
    const savedExRpes = dayRecord?.setRpes?.[ex.id] || {};
    const fallbackRpe = typeof ex.targetRpe === 'number' ? ex.targetRpe : 7;

    for (let setNum = 1; setNum <= Math.max(loggedCount, ex.targetSets); setNum++) {
      const explicitRpe = savedExRpes[setNum];
      if (setNum <= loggedCount || typeof explicitRpe === 'number') {
        setEfforts.push({
          exerciseId: ex.id,
          exerciseName: ex.name,
          setNumber: setNum,
          rpe: typeof explicitRpe === 'number' ? explicitRpe : fallbackRpe
        });
      }
    }
  });

  if (setEfforts.length === 0) {
    return { setEfforts: [] };
  }

  const sum = setEfforts.reduce((acc, item) => acc + item.rpe, 0);
  const averageRpe = Number((sum / setEfforts.length).toFixed(2));
  return { setEfforts, averageRpe };
}

export function toggleExerciseSetNumber(
  dayId: string,
  exerciseId: string,
  setNumber: number,
  currentLoggedSets: number,
  allRoutineExercises?: ExerciseSetTarget[]
): number {
  const store = getSetProgressStore();
  const existingDay = store[dayId];

  // If this day wasn't explicitly tracked yet (e.g., inherited from history), seed existing counts first
  const seededExercises: Record<string, number> = existingDay
    ? { ...existingDay.exercises }
    : {};

  if (!existingDay && allRoutineExercises) {
    allRoutineExercises.forEach((ex) => {
      seededExercises[ex.id] = currentLoggedSets > 0 ? ex.targetSets : 0;
    });
  }

  const nextLogged = currentLoggedSets === setNumber ? setNumber - 1 : setNumber;
  seededExercises[exerciseId] = Math.max(0, nextLogged);

  store[dayId] = {
    updatedAt: new Date().toISOString(),
    exercises: seededExercises,
    setRpes: existingDay?.setRpes || {}
  };
  saveSetProgressStore(store);
  return seededExercises[exerciseId];
}

export function markAllRoutineSetsComplete(
  dayId: string,
  exercises: ExerciseSetTarget[]
): void {
  const store = getSetProgressStore();
  const existingDay = store[dayId];
  const nextExercises: Record<string, number> = {};
  exercises.forEach((ex) => {
    nextExercises[ex.id] = Math.max(1, ex.targetSets);
  });
  store[dayId] = {
    updatedAt: new Date().toISOString(),
    exercises: nextExercises,
    setRpes: existingDay?.setRpes || {}
  };
  saveSetProgressStore(store);
}

export function resetRoutineSetProgress(
  dayId: string,
  exercises: ExerciseSetTarget[]
): void {
  const store = getSetProgressStore();
  const resetMap: Record<string, number> = {};
  exercises.forEach((ex) => {
    resetMap[ex.id] = 0;
  });
  store[dayId] = {
    updatedAt: new Date().toISOString(),
    exercises: resetMap,
    setRpes: {}
  };
  saveSetProgressStore(store);
}

export function calculateRoutineProgress(
  dayId: string,
  exercises: ExerciseSetTarget[],
  isWorkoutLoggedInHistory: boolean = false,
  storeOverride?: DaySetProgressMap
): RoutineProgressSummary {
  const store = storeOverride || getSetProgressStore();
  const dayRecord = store[dayId];
  const hasExplicitTracking = Boolean(dayRecord);

  let loggedSets = 0;
  let totalSets = 0;
  let completedExercisesCount = 0;
  const exerciseBreakdown: Record<string, ExerciseProgressItem> = {};

  exercises.forEach((ex) => {
    const target = Math.max(1, ex.targetSets || 1);
    let logged = 0;

    if (dayRecord) {
      const raw = dayRecord.exercises[ex.id] ?? 0;
      logged = Math.max(0, Math.min(target, raw));
    } else if (isWorkoutLoggedInHistory) {
      logged = target;
    }

    const exPct = Math.round((logged / target) * 100);
    const isDone = logged >= target;

    if (isDone) {
      completedExercisesCount += 1;
    }

    loggedSets += logged;
    totalSets += target;
    exerciseBreakdown[ex.id] = {
      logged,
      target,
      percentage: exPct,
      isDone
    };
  });

  const percentage = totalSets > 0 ? Math.round((loggedSets / totalSets) * 100) : 0;
  const isComplete = totalSets > 0 && loggedSets >= totalSets;
  const isInProgress = loggedSets > 0 && loggedSets < totalSets;

  return {
    dayId,
    loggedSets,
    totalSets,
    percentage,
    completedExercisesCount,
    totalExercisesCount: exercises.length,
    isComplete,
    isInProgress,
    hasExplicitTracking,
    exerciseBreakdown
  };
}

export function useSetProgressStore(): DaySetProgressMap {
  const [store, setStore] = useState<DaySetProgressMap>(() => getSetProgressStore());

  const refresh = useCallback(() => {
    setStore(getSetProgressStore());
  }, []);

  useEffect(() => {
    window.addEventListener(SET_PROGRESS_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(SET_PROGRESS_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  return store;
}

interface SvgProgressTrackProps {
  percentage: number;
  isComplete: boolean;
  heightClass?: string;
}

export const SvgProgressTrack: React.FC<SvgProgressTrackProps> = ({
  percentage,
  isComplete,
  heightClass = 'h-2'
}) => {
  const clamped = Math.max(0, Math.min(100, percentage));

  return (
    <div
      className={`w-full ${heightClass} rounded-full bg-[#090C11] border border-[#1F2735] overflow-hidden relative`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <rect
          x={0}
          y={0}
          width={clamped}
          height={10}
          className={`transition-all duration-300 ${
            isComplete
              ? 'fill-emerald-400'
              : clamped > 0
              ? 'fill-[#FF6B00]'
              : 'fill-transparent'
          }`}
        />
      </svg>
    </div>
  );
};

interface WorkoutCardProgressBarProps {
  summary: RoutineProgressSummary;
  compact?: boolean;
}

/**
 * Compact visual progress bar for daily routine selector cards in training views.
 */
export const WorkoutCardProgressBar: React.FC<WorkoutCardProgressBarProps> = ({
  summary,
  compact = false
}) => {
  const { loggedSets, totalSets, percentage, isComplete, isInProgress } = summary;

  return (
    <div className={`${compact ? 'mt-2.5 pt-2.5' : 'mt-3 pt-3'} border-t border-[#1F2633] space-y-1.5`}>
      <div className="flex items-center justify-between gap-2 text-[10px] font-tactical">
        <span className="text-slate-400 uppercase font-bold tracking-wider">
          SETS LOGGED:{' '}
          <strong className={isComplete ? 'text-emerald-400' : isInProgress ? 'text-white' : 'text-slate-300'}>
            {loggedSets}/{totalSets}
          </strong>
        </span>
        <span
          className={`px-1.5 py-0.5 rounded font-mono font-black ${
            isComplete
              ? 'bg-emerald-950/90 text-emerald-400 border border-emerald-700/60'
              : isInProgress
              ? 'bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/40'
              : 'bg-[#171D27] text-slate-400 border border-[#242D3C]'
          }`}
        >
          {percentage}%
        </span>
      </div>
      <SvgProgressTrack percentage={percentage} isComplete={isComplete} heightClass="h-2" />
    </div>
  );
};

interface RoutineHeaderProgressBarProps {
  summary: RoutineProgressSummary;
  exercises: ExerciseSetTarget[];
  routineLabel?: string;
}

/**
 * Full-width Daily Routine Completion progress bar for the active routine stage card.
 */
export const RoutineHeaderProgressBar: React.FC<RoutineHeaderProgressBarProps> = ({
  summary,
  exercises,
  routineLabel = 'DAILY ROUTINE COMPLETION'
}) => {
  const {
    dayId,
    loggedSets,
    totalSets,
    percentage,
    completedExercisesCount,
    totalExercisesCount,
    isComplete,
    isInProgress
  } = summary;

  return (
    <div
      className={`rounded-xl p-4 border transition ${
        isComplete
          ? 'bg-gradient-to-r from-emerald-950/40 via-[#121923] to-[#10151E] border-emerald-500/50'
          : isInProgress
          ? 'bg-gradient-to-r from-[#171F2C] via-[#131923] to-[#10141C] border-[#FF6B00]/50'
          : 'bg-[#10141C] border-[#222B38]'
      } space-y-3 shadow-md`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-tactical font-black uppercase tracking-wider text-[#FF6B00] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>{routineLabel} • BASED ON LOGGED SETS</span>
            </span>
            {isComplete && (
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-tactical font-black uppercase flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                <span>ROUTINE 100% COMPLETE</span>
              </span>
            )}
          </div>
          <p className="text-xs text-slate-300 font-tactical">
            <strong className="text-white">{loggedSets} of {totalSets}</strong> total sets logged across{' '}
            <strong className="text-white">{completedExercisesCount}/{totalExercisesCount}</strong> movements. Tap sets on any workout card below or launch the active runner.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-center shrink-0">
          <div
            className={`px-3 py-1.5 rounded-lg border font-mono text-sm font-black ${
              isComplete
                ? 'bg-emerald-950/80 text-emerald-400 border-emerald-600/50'
                : isInProgress
                ? 'bg-[#FF6B00]/15 text-[#FF6B00] border-[#FF6B00]/40'
                : 'bg-[#161C26] text-slate-300 border-[#263040]'
            }`}
          >
            {percentage}% COMPLETE
          </div>

          {!isComplete && (
            <button
              type="button"
              onClick={() => markAllRoutineSetsComplete(dayId, exercises)}
              className="px-2.5 py-1.5 rounded-lg bg-[#1A2332] hover:bg-[#243044] text-emerald-400 border border-emerald-500/30 text-[11px] font-tactical font-bold uppercase tracking-wider transition flex items-center gap-1"
              title="Log all sets in this daily routine as complete"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Log All Sets</span>
            </button>
          )}

          {loggedSets > 0 && (
            <button
              type="button"
              onClick={() => resetRoutineSetProgress(dayId, exercises)}
              className="px-2.5 py-1.5 rounded-lg bg-[#181E29] hover:bg-rose-950/60 text-slate-300 hover:text-rose-300 border border-[#273142] hover:border-rose-700/50 text-[11px] font-tactical font-bold uppercase tracking-wider transition flex items-center gap-1"
              title="Reset logged sets for this routine to 0%"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <SvgProgressTrack percentage={percentage} isComplete={isComplete} heightClass="h-3" />
    </div>
  );
};

interface ExerciseCardSetProgressProps {
  dayId: string;
  exerciseId: string;
  targetSets: number;
  loggedSets: number;
  allRoutineExercises?: ExerciseSetTarget[];
  unitLabel?: string;
  /** Internal numeric target RPE used to pre-fill each set's plain-English Effort pill */
  targetRpe?: number;
}

/**
 * Visual progress bar + interactive set & 4-tier effort logger embedded directly inside each exercise workout card.
 */
export const ExerciseCardSetProgress: React.FC<ExerciseCardSetProgressProps> = ({
  dayId,
  exerciseId,
  targetSets,
  loggedSets,
  allRoutineExercises,
  unitLabel = 'Set',
  targetRpe = 7
}) => {
  const store = useSetProgressStore();
  const safeTarget = Math.max(1, targetSets);
  const safeLogged = Math.max(0, Math.min(safeTarget, loggedSets));
  const percentage = Math.round((safeLogged / safeTarget) * 100);
  const isComplete = safeLogged >= safeTarget;

  return (
    <div className="bg-[#0B0E14] p-2.5 rounded-lg border border-[#1E2636] space-y-2 overflow-visible">
      <div className="flex items-center justify-between gap-2 text-[11px] font-tactical">
        <span className="text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
          <CheckCircle2
            className={`w-3.5 h-3.5 ${
              isComplete ? 'text-emerald-400' : safeLogged > 0 ? 'text-[#FF6B00]' : 'text-slate-500'
            }`}
          />
          <span>
            LOGGED {unitLabel.toUpperCase()}S: <strong className="text-white">{safeLogged} / {safeTarget}</strong>
          </span>
        </span>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-[10px] font-tactical font-bold uppercase text-slate-400">
            <span>EFFORT</span>
            <EffortLegendButton align="right" />
          </div>
          <span
            className={`px-2 py-0.5 rounded font-mono text-[10px] font-black border ${
              isComplete
                ? 'bg-emerald-950/80 text-emerald-400 border-emerald-600/50'
                : safeLogged > 0
                ? 'bg-[#FF6B00]/20 text-[#FF6B00] border-[#FF6B00]/40'
                : 'bg-[#151B24] text-slate-400 border-[#232C3B]'
            }`}
          >
            {percentage}%
          </span>
        </div>
      </div>

      <SvgProgressTrack percentage={percentage} isComplete={isComplete} heightClass="h-1.5" />

      {/* Compact per-set rows with thumb-friendly Set toggle & selectable 4-Tier Effort pill */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
        {Array.from({ length: safeTarget }).map((_, idx) => {
          const setNum = idx + 1;
          const isSetLogged = setNum <= safeLogged;
          const isTopSet = setNum === safeTarget;
          const setNumericRpe = getExerciseSetRpe(dayId, exerciseId, setNum, targetRpe, store);

          return (
            <div
              key={setNum}
              className={`flex items-center justify-between gap-1.5 px-2 py-1 rounded-md border transition ${
                isSetLogged
                  ? 'bg-emerald-950/25 border-emerald-600/45'
                  : 'bg-[#121721] border-[#212B3B]'
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  toggleExerciseSetNumber(
                    dayId,
                    exerciseId,
                    setNum,
                    safeLogged,
                    allRoutineExercises
                  )
                }
                className={`flex items-center gap-1.5 text-left font-tactical text-[10px] font-black uppercase tracking-wider flex-1 py-0.5 transition ${
                  isSetLogged ? 'text-emerald-300' : 'text-slate-300 hover:text-white'
                }`}
                title={isSetLogged ? `Unlog ${unitLabel} ${setNum}` : `Log ${unitLabel} ${setNum} complete`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 transition ${
                    isSetLogged
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-300'
                      : 'bg-[#0B0E14] border-[#2C384B] text-slate-500'
                  }`}
                >
                  {isSetLogged ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : <span className="text-[9px] font-mono">{setNum}</span>}
                </span>
                <span>
                  {unitLabel} {setNum}
                </span>
              </button>

              <SetEffortPill
                currentRpe={setNumericRpe}
                isTopSet={isTopSet}
                align="right"
                onSelect={(numericRpe) => {
                  setExerciseSetRpe(dayId, exerciseId, setNum, numericRpe);
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
