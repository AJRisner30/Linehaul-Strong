/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Exercise, TrainingDay } from '../types';
import { Shield, Zap, Flame, Check } from 'lucide-react';

export type ExerciseDifficultyLevel =
  | 'Beginner (Reduced volume)'
  | 'Intermediate (As listed)'
  | 'Advanced (Added intensity)';

export const DIFFICULTY_LEVELS: ExerciseDifficultyLevel[] = [
  'Beginner (Reduced volume)',
  'Intermediate (As listed)',
  'Advanced (Added intensity)'
];

export interface AdjustedExerciseDetails {
  sets: number;
  repsOrDuration: string;
  restSeconds: number;
  tempo: string;
  /** Hidden internal numeric RPE target mapped to 4-tier Effort scale in UI */
  targetRpe: number;
  coachingCue: string;
  intensityNote: string;
  levelBadge: {
    label: string;
    sublabel: string;
    colorClasses: string;
  };
}

/**
 * Calculates modified sets, reps, rest, and plain-English "Slow and Controlled" cues
 * for each difficulty setting without any technical fitness jargon.
 */
export function getAdjustedExercise(
  exercise: Exercise,
  difficulty: ExerciseDifficultyLevel
): AdjustedExerciseDetails {
  const baseSets = exercise.sets || 3;
  const baseRest = typeof exercise.restSeconds === 'number' ? exercise.restSeconds : 60;
  const baseReps = (exercise.repsOrDuration || '10-12 reps').trim();
  const normalizedBase = baseReps.replace(/[–—]/g, '-');

  const baseTargetRpe = typeof exercise.targetRpe === 'number' ? exercise.targetRpe : 7;

  // Keep explicit tempo prescriptions (e.g. 3-sec eccentric, 2-sec pause, Continuous) if present,
  // otherwise use plain-English "Slow and controlled".
  const hasSpecificTempo =
    exercise.tempo &&
    /eccentric|pause|continuous|crisp|rest after|deload|brisk|controlled/i.test(exercise.tempo);
  const pace = hasSpecificTempo
    ? exercise.tempo
    : exercise.tempo?.toLowerCase().includes('hold')
    ? 'Slow and controlled hold'
    : 'Slow and controlled';

  const scaleVolumeString = (mode: 'beginner' | 'advanced'): string => {
    const lower = normalizedBase.toLowerCase();

    // Minutes range or single (e.g., "10-15 min")
    if (/\bmin(s|utes?)?\b/.test(lower)) {
      const rangeMatch = normalizedBase.match(/(\d+)\s*-\s*(\d+)/);
      if (rangeMatch) {
        const lo = parseInt(rangeMatch[1], 10);
        const hi = parseInt(rangeMatch[2], 10);
        return mode === 'beginner'
          ? `${Math.max(5, lo - 3)}–${Math.max(8, hi - 3)} min (steady pace)`
          : `${lo + 3}–${hi + 5} min (brisk pace)`;
      }
      const numMatch = normalizedBase.match(/(\d+)/);
      if (numMatch) {
        const val = parseInt(numMatch[1], 10);
        return mode === 'beginner'
          ? `${Math.max(5, val - 3)} min (steady pace)`
          : `${val + 5} min (brisk pace)`;
      }
    }

    // Seconds (e.g., "45 sec", "30 seconds", "30-45 seconds")
    if (/\bsec(s|onds?)?\b/.test(lower)) {
      const rangeMatch = normalizedBase.match(/(\d+)\s*-\s*(\d+)/);
      if (rangeMatch) {
        const lo = parseInt(rangeMatch[1], 10);
        const hi = parseInt(rangeMatch[2], 10);
        return mode === 'beginner'
          ? `${Math.max(15, lo - 10)}–${Math.max(20, hi - 10)} sec (controlled hold)`
          : `${lo + 10}–${hi + 15} sec (extended hold)`;
      }
      const numMatch = normalizedBase.match(/(\d+)/);
      if (numMatch) {
        const sec = parseInt(numMatch[1], 10);
        return mode === 'beginner'
          ? `${Math.max(15, sec - 15)} sec (controlled hold)`
          : `${sec + 15} sec (extended hold)`;
      }
      return mode === 'beginner' ? '20–30 sec' : '45–60 sec (extended hold)';
    }

    // Distance in yards (e.g., "20 yards")
    if (/\byards?\b/.test(lower)) {
      const numMatch = normalizedBase.match(/(\d+)/);
      if (numMatch) {
        const val = parseInt(numMatch[1], 10);
        return mode === 'beginner'
          ? `${Math.max(10, val - 5)} yards (controlled)`
          : `${val + 10} yards (strict form)`;
      }
    }

    // Unilateral / per-side / total suffix (e.g., "12 / leg", "10 / arm", "12 / side", "20 total")
    const unitMatch = normalizedBase.match(/(\d+)\s*-\s*(\d+)\s*(\/\s*(?:leg|arm|side)|per\s+(?:leg|arm|side)|total)?/i);
    if (unitMatch) {
      const lo = parseInt(unitMatch[1], 10);
      const hi = parseInt(unitMatch[2], 10);
      const unit = unitMatch[3] ? ` ${unitMatch[3].trim()}` : ' reps';
      return mode === 'beginner'
        ? `${Math.max(5, lo - 2)}–${Math.max(6, hi - 2)}${unit} (lighter load)`
        : `${lo + 2}–${hi + 3}${unit} (2s squeeze)`;
    }

    const singleUnitMatch = normalizedBase.match(/(\d+)\s*(\/\s*(?:leg|arm|side)|per\s+(?:leg|arm|side)|total|reps?)?/i);
    if (singleUnitMatch) {
      const val = parseInt(singleUnitMatch[1], 10);
      const rawUnit = singleUnitMatch[2]?.trim();
      const unit = rawUnit ? ` ${rawUnit}` : ' reps';
      const delta = rawUnit?.toLowerCase() === 'total' ? 4 : 2;
      return mode === 'beginner'
        ? `${Math.max(5, val - delta)}${unit} (lighter load)`
        : `${val + delta}${unit} (peak control)`;
    }

    return baseReps;
  };

  if (difficulty === 'Beginner (Reduced volume)') {
    const reducedSets = Math.max(1, baseSets - 1);
    const increasedRest = baseRest === 0 ? 0 : baseRest + 20;
    const reducedReps = scaleVolumeString('beginner');
    const beginnerRpe = baseTargetRpe <= 7 ? 6 : 7;

    const rawCue = exercise.coachingCue ? exercise.coachingCue.replace('AJ Risner: ', '').replace(/^"|"$/g, '') : '';

    return {
      sets: reducedSets,
      repsOrDuration: reducedReps,
      restSeconds: increasedRest,
      tempo: pace,
      targetRpe: beginnerRpe,
      coachingCue: `Beginner Calibration: ${rawCue ? `${rawCue} ` : ''}Use lighter band tension or elevated incline, keep steady breathing, and stop well shy of fatigue.`,
      intensityNote: 'Beginner Ability Level: Reduced volume (-1 set, lighter resistance/incline) with extra recovery rest.',
      levelBadge: {
        label: 'Beginner',
        sublabel: 'Reduced vol',
        colorClasses: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
      }
    };
  }

  if (difficulty === 'Advanced (Added intensity)') {
    const addedSets = baseSets === 1 && /\bmin\b/i.test(normalizedBase) ? 1 : baseSets + 1;
    const reducedRest = baseRest === 0 ? 0 : Math.max(30, baseRest - 15);
    const increasedReps = scaleVolumeString('advanced');
    const advancedRpe = baseTargetRpe >= 8.5 ? 9 : 8.5;

    const rawCue = exercise.coachingCue ? exercise.coachingCue.replace('AJ Risner: ', '').replace(/^"|"$/g, '') : '';

    return {
      sets: addedSets,
      repsOrDuration: increasedReps,
      restSeconds: reducedRest,
      tempo: pace,
      targetRpe: advancedRpe,
      coachingCue: `Advanced Calibration: ${rawCue ? `${rawCue} ` : ''}Increase heavy band tension or load, hold a crisp 2-second peak squeeze, and honor strict rest clocks.`,
      intensityNote: 'Advanced Ability Level: Added intensity (+1 set, higher tension/reps, shorter rest discipline).',
      levelBadge: {
        label: 'Advanced',
        sublabel: '+Intensity',
        colorClasses: 'bg-[#FF6B00]/20 text-[#FF6B00] border-[#FF6B00]/40'
      }
    };
  }

  // Intermediate (As listed)
  const rawCue = exercise.coachingCue ? exercise.coachingCue.replace('AJ Risner: ', '').replace(/^"|"$/g, '') : '';
  const intermediateCue = rawCue || 'Slow and controlled. Move with smooth posture and continuous control.';

  return {
    sets: baseSets,
    repsOrDuration: baseReps,
    restSeconds: baseRest,
    tempo: pace,
    targetRpe: baseTargetRpe,
    coachingCue: intermediateCue,
    intensityNote: 'Intermediate Ability Level: Standard volume and plan as listed by Coach AJ Risner.',
    levelBadge: {
      label: 'Intermediate',
      sublabel: 'As listed',
      colorClasses: 'bg-sky-500/20 text-sky-400 border-sky-500/40'
    }
  };
}

/**
 * Creates a modified clone of a TrainingDay where each exercise
 * is updated according to the driver's chosen difficulty settings.
 */
export function buildAdjustedTrainingDay(
  day: TrainingDay,
  difficultyMap: Record<string, ExerciseDifficultyLevel>,
  defaultLevel: ExerciseDifficultyLevel = 'Intermediate (As listed)'
): TrainingDay {
  return {
    ...day,
    exercises: day.exercises.map((ex) => {
      const level = difficultyMap[ex.id] || defaultLevel;
      const adjusted = getAdjustedExercise(ex, level);
      return {
        ...ex,
        sets: adjusted.sets,
        repsOrDuration: adjusted.repsOrDuration,
        restSeconds: adjusted.restSeconds,
        tempo: adjusted.tempo,
        targetRpe: adjusted.targetRpe,
        coachingCue: adjusted.coachingCue
      };
    })
  };
}

interface DifficultyToggleProps {
  currentLevel: ExerciseDifficultyLevel;
  onChange: (level: ExerciseDifficultyLevel) => void;
  size?: 'sm' | 'md';
}

/**
 * Reusable Difficulty Toggle UI component for switching between
 * 'Beginner (Reduced volume)', 'Intermediate (As listed)', and 'Advanced (Added intensity)'
 * Designed with a rigid 3-column grid so no intensity level button can break or overflow the box.
 */
export const DifficultyToggle: React.FC<DifficultyToggleProps> = ({
  currentLevel,
  onChange,
  size = 'md'
}) => {
  const isSm = size === 'sm';

  return (
    <div className="w-full max-w-full overflow-hidden bg-[#0B0E14] p-1 rounded-xl border border-[#202735] shadow-inner">
      <div className="grid grid-cols-3 gap-1 w-full min-w-0">
        {/* Beginner */}
        <button
          type="button"
          onClick={() => onChange('Beginner (Reduced volume)')}
          className={`w-full min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 rounded-lg font-tactical transition font-bold truncate text-center ${
            isSm ? 'px-1.5 sm:px-2 py-1 text-[10px] sm:text-[11px]' : 'px-2 sm:px-3 py-1.5 text-xs'
          } ${
            currentLevel === 'Beginner (Reduced volume)'
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#161D27]'
          }`}
          title="Beginner (Reduced volume): 1 fewer set, lighter resistance, longer rest"
        >
          <Shield className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${currentLevel === 'Beginner (Reduced volume)' ? 'text-emerald-400' : 'text-slate-500'}`} />
          <span className="truncate">Beginner</span>
          {currentLevel === 'Beginner (Reduced volume)' && (
            <Check className="w-3 h-3 shrink-0 text-emerald-400 hidden xs:inline" />
          )}
        </button>

        {/* Intermediate */}
        <button
          type="button"
          onClick={() => onChange('Intermediate (As listed)')}
          className={`w-full min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 rounded-lg font-tactical transition font-bold truncate text-center ${
            isSm ? 'px-1.5 sm:px-2 py-1 text-[10px] sm:text-[11px]' : 'px-2 sm:px-3 py-1.5 text-xs'
          } ${
            currentLevel === 'Intermediate (As listed)'
              ? 'bg-sky-500/20 text-sky-300 border border-sky-500/50 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#161D27]'
          }`}
          title="Intermediate (As listed): Standard sets, reps, and rest as prescribed"
        >
          <Zap className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${currentLevel === 'Intermediate (As listed)' ? 'text-sky-400' : 'text-slate-500'}`} />
          <span className="truncate">Intermediate</span>
          {currentLevel === 'Intermediate (As listed)' && (
            <Check className="w-3 h-3 shrink-0 text-sky-400 hidden xs:inline" />
          )}
        </button>

        {/* Advanced */}
        <button
          type="button"
          onClick={() => onChange('Advanced (Added intensity)')}
          className={`w-full min-w-0 flex items-center justify-center gap-1 sm:gap-1.5 rounded-lg font-tactical transition font-bold truncate text-center ${
            isSm ? 'px-1.5 sm:px-2 py-1 text-[10px] sm:text-[11px]' : 'px-2 sm:px-3 py-1.5 text-xs'
          } ${
            currentLevel === 'Advanced (Added intensity)'
              ? 'bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/50 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#161D27]'
          }`}
          title="Advanced (Added intensity): +1 set, peak hold, strict rest"
        >
          <Flame className={`w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 ${currentLevel === 'Advanced (Added intensity)' ? 'text-[#FF6B00]' : 'text-slate-500'}`} />
          <span className="truncate">Advanced</span>
          {currentLevel === 'Advanced (Added intensity)' && (
            <Check className="w-3 h-3 shrink-0 text-[#FF6B00] hidden xs:inline" />
          )}
        </button>
      </div>
    </div>
  );
};
