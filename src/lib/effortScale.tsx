import React, { useState, useRef, useEffect } from 'react';
import { HelpCircle, X } from 'lucide-react';

export type EffortTier = 'EASY' | 'MOD' | 'HARD' | 'MAX';

export const EFFORT_TIERS: EffortTier[] = ['EASY', 'MOD', 'HARD', 'MAX'];

export interface EffortTierConfig {
  tier: EffortTier;
  label: EffortTier;
  hint: string;
  legendText: string;
  defaultRpe: number;
  topSetRpe: number;
  badgeClasses: string;
  activeOptionClasses: string;
  inactiveOptionClasses: string;
  dotClass: string;
}

export const EFFORT_CONFIG_MAP: Record<EffortTier, EffortTierConfig> = {
  EASY: {
    tier: 'EASY',
    label: 'EASY',
    hint: '4+ clean reps left',
    legendText: '4+ clean reps still in the tank',
    defaultRpe: 6,
    topSetRpe: 6,
    badgeClasses: 'bg-teal-950/60 text-teal-300 border-teal-500/40',
    activeOptionClasses: 'bg-teal-500/25 text-teal-200 border-teal-400/70',
    inactiveOptionClasses: 'bg-[#121720] text-slate-400 border-[#222C3C] hover:text-teal-300 hover:border-teal-500/40',
    dotClass: 'bg-teal-400'
  },
  MOD: {
    tier: 'MOD',
    label: 'MOD',
    hint: '~3 clean reps left',
    legendText: '~3 clean reps left, smooth bar speed',
    defaultRpe: 7,
    topSetRpe: 7,
    badgeClasses: 'bg-sky-950/60 text-sky-300 border-sky-500/45',
    activeOptionClasses: 'bg-sky-500/25 text-sky-200 border-sky-400/70',
    inactiveOptionClasses: 'bg-[#121720] text-slate-400 border-[#222C3C] hover:text-sky-300 hover:border-sky-500/40',
    dotClass: 'bg-sky-400'
  },
  HARD: {
    tier: 'HARD',
    label: 'HARD',
    hint: '1–2 clean reps left',
    legendText: '1–2 clean reps left, bar slows down',
    defaultRpe: 8.5,
    topSetRpe: 9,
    badgeClasses: 'bg-[#FF6B00]/20 text-[#FF6B00] border-[#FF6B00]/50',
    activeOptionClasses: 'bg-[#FF6B00]/25 text-amber-200 border-[#FF6B00]',
    inactiveOptionClasses: 'bg-[#121720] text-slate-400 border-[#222C3C] hover:text-[#FF6B00] hover:border-[#FF6B00]/45',
    dotClass: 'bg-[#FF6B00]'
  },
  MAX: {
    tier: 'MAX',
    label: 'MAX',
    hint: '0 reps left / failure',
    legendText: '0 reps left, could not complete another clean rep',
    defaultRpe: 10,
    topSetRpe: 10,
    badgeClasses: 'bg-rose-950/75 text-rose-300 border-rose-500/60',
    activeOptionClasses: 'bg-rose-500/30 text-rose-200 border-rose-400/80',
    inactiveOptionClasses: 'bg-[#121720] text-slate-400 border-[#222C3C] hover:text-rose-300 hover:border-rose-500/50',
    dotClass: 'bg-rose-500'
  }
};

/**
 * Display mapping (internal numeric RPE -> user-facing 4-tier effort scale).
 * - rpe <= 6        -> EASY ("4+ clean reps left")
 * - rpe === 7       -> MOD  ("~3 clean reps left")
 * - rpe === 8 || 9  -> HARD ("1–2 clean reps left")
 * - rpe === 10      -> MAX  ("0 reps left / failure")
 */
export function rpeToEffort(rpe: number | undefined | null): EffortTierConfig {
  const numeric = typeof rpe === 'number' && Number.isFinite(rpe) ? rpe : 7;
  if (numeric <= 6) return EFFORT_CONFIG_MAP.EASY;
  if (numeric < 7.5) return EFFORT_CONFIG_MAP.MOD;
  if (numeric < 9.75) return EFFORT_CONFIG_MAP.HARD;
  return EFFORT_CONFIG_MAP.MAX;
}

/**
 * Reverse mapping (user effort selection -> stored internal numeric RPE).
 * - EASY -> 6
 * - MOD  -> 7
 * - HARD -> 8.5 (or 9 for top sets)
 * - MAX  -> 10
 */
export function effortToRpe(tier: EffortTier, isTopSet: boolean = false): number {
  const cfg = EFFORT_CONFIG_MAP[tier];
  return isTopSet ? cfg.topSetRpe : cfg.defaultRpe;
}

/**
 * Parses an internal numeric target (or legacy string) into a numeric RPE value.
 */
export function parseTargetRpe(raw?: number | string | null, fallback: number = 7): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return Math.max(5, Math.min(10, raw));
  }
  if (typeof raw === 'string') {
    const upper = raw.trim().toUpperCase();
    if (upper === 'EASY') return 6;
    if (upper === 'MOD') return 7;
    if (upper === 'HARD') return 8.5;
    if (upper === 'MAX') return 10;

    const rangeMatch = raw.match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)/);
    if (rangeMatch) {
      const a = parseFloat(rangeMatch[1]);
      const b = parseFloat(rangeMatch[2]);
      if (Number.isFinite(a) && Number.isFinite(b)) {
        return Math.max(5, Math.min(10, Number(((a + b) / 2).toFixed(1))));
      }
    }
    const singleMatch = raw.match(/(\d+(?:\.\d+)?)/);
    if (singleMatch) {
      const v = parseFloat(singleMatch[1]);
      if (Number.isFinite(v)) return Math.max(5, Math.min(10, v));
    }
  }
  return fallback;
}

/**
 * Internal e1RM estimator using stored numeric RPE (never exposed as RPE numbers in UI).
 */
export function calculateEffortAdjustedE1RM(
  weightLbs: number,
  reps: number,
  actualRpe: number
): number {
  if (weightLbs <= 0 || reps <= 0) return 0;
  const repsInReserve = Math.max(0, 10 - actualRpe);
  const effectiveReps = reps + repsInReserve;
  return Math.round(weightLbs * (1 + effectiveReps / 30));
}

/**
 * Internal progression / load guidance derived silently from numeric target vs actual RPE.
 * Returns plain-English coaching text with zero RPE numbers.
 */
export function getEffortProgressionGuidance(
  targetRpe: number,
  actualRpe: number
): { deltaPercent: number; message: string } {
  const diff = actualRpe - targetRpe;
  if (diff <= -1.5) {
    return {
      deltaPercent: 5,
      message: 'Felt lighter than target — add slight load or band tension next set.'
    };
  }
  if (diff >= 1.5) {
    return {
      deltaPercent: -5,
      message: 'Higher fatigue than target — hold or lighten load to keep crisp reps.'
    };
  }
  return {
    deltaPercent: 0,
    message: 'Right on target effort — maintain current resistance and clean tempo.'
  };
}

interface EffortBadgeProps {
  rpe?: number | null;
  tier?: EffortTier;
  size?: 'xs' | 'sm';
  className?: string;
}

/**
 * Renders ONLY the plain-English effort tier ("EASY", "MOD", "HARD", "MAX").
 * Never renders "RPE" or numeric effort values.
 */
export const EffortBadge: React.FC<EffortBadgeProps> = ({
  rpe,
  tier,
  size = 'xs',
  className = ''
}) => {
  const cfg = tier ? EFFORT_CONFIG_MAP[tier] : rpeToEffort(rpe);
  const sizeClass =
    size === 'sm'
      ? 'px-2 py-0.5 text-[11px]'
      : 'px-1.5 py-0.5 text-[10px]';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded font-tactical font-black uppercase tracking-wider border whitespace-nowrap ${sizeClass} ${cfg.badgeClasses} ${className}`}
      title={`${cfg.label} — ${cfg.hint}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dotClass}`} />
      <span>{cfg.label}</span>
    </span>
  );
};

interface EffortLegendButtonProps {
  align?: 'left' | 'right';
  className?: string;
}

/**
 * Compact "?" info button that opens a slim plain-English 4-Tier Effort legend popup.
 */
export const EffortLegendButton: React.FC<EffortLegendButtonProps> = ({
  align = 'right',
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={`relative inline-flex items-center ${className}`}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        aria-label="Effort scale guide"
        title="Effort scale guide"
        className="w-4 h-4 rounded-full bg-[#18202D] hover:bg-[#232F42] border border-[#2C394E] text-slate-400 hover:text-white flex items-center justify-center transition"
      >
        <HelpCircle className="w-3 h-3" />
      </button>

      {isOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`absolute top-full mt-1.5 z-50 w-64 sm:w-72 rounded-xl bg-[#0D1118] border border-[#2D3B50] shadow-2xl p-3 space-y-2 text-left animate-in fade-in duration-100 ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#1E2736] pb-1.5">
            <span className="text-[10px] font-tactical font-black uppercase tracking-wider text-white">
              EFFORT SCALE GUIDE
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-0.5 rounded"
              aria-label="Close effort guide"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-1.5">
            {EFFORT_TIERS.map((tierKey) => {
              const item = EFFORT_CONFIG_MAP[tierKey];
              return (
                <div key={tierKey} className="flex items-start gap-2 text-[11px] font-tactical">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-black uppercase border shrink-0 w-12 text-center ${item.badgeClasses}`}
                  >
                    {item.label}
                  </span>
                  <span className="text-slate-300 leading-snug">{item.legendText}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

interface SetEffortPillProps {
  currentRpe: number;
  isTopSet?: boolean;
  onSelect: (numericRpe: number, tier: EffortTier) => void;
  align?: 'left' | 'right';
}

/**
 * Compact, thumb-friendly effort pill for an individual set row.
 * Tapping opens a slim inline horizontal popover with EASY | MOD | HARD | MAX.
 */
export const SetEffortPill: React.FC<SetEffortPillProps> = ({
  currentRpe,
  isTopSet = false,
  onSelect,
  align = 'right'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const currentCfg = rpeToEffort(currentRpe);

  useEffect(() => {
    if (!isOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [isOpen]);

  return (
    <div ref={wrapperRef} className="relative inline-flex items-center">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        className={`inline-flex items-center justify-center gap-1 px-2 py-1 rounded-md font-tactical text-[10px] font-black uppercase tracking-wider border transition active:scale-95 min-w-[56px] ${currentCfg.badgeClasses} hover:brightness-110`}
        title={`Effort: ${currentCfg.label} (${currentCfg.hint}) — Tap to adjust`}
      >
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${currentCfg.dotClass}`} />
        <span>{currentCfg.label}</span>
      </button>

      {isOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`absolute bottom-full mb-1.5 z-50 rounded-lg bg-[#0A0E15] border border-[#2F3E54] shadow-2xl p-1 flex items-center gap-1 animate-in fade-in duration-100 ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {EFFORT_TIERS.map((tierKey) => {
            const opt = EFFORT_CONFIG_MAP[tierKey];
            const isSelected = currentCfg.tier === tierKey;
            return (
              <button
                key={tierKey}
                type="button"
                onClick={() => {
                  const mappedNumeric = effortToRpe(tierKey, isTopSet);
                  onSelect(mappedNumeric, tierKey);
                  setIsOpen(false);
                }}
                className={`px-2 py-1 rounded font-tactical text-[10px] font-black uppercase tracking-wider border transition whitespace-nowrap ${
                  isSelected ? opt.activeOptionClasses : opt.inactiveOptionClasses
                }`}
                title={`${opt.label} — ${opt.hint}`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
