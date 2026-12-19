import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
  Activity,
  MapPin,
  ClipboardList,
  Award,
  Dumbbell,
  Mail,
  Zap,
  Utensils,
  Bed,
  Droplet,
  UserCheck,
  LogOut,
  LogIn,
  Upload,
  ShieldAlert,
  Lock,
  Tag,
  ChevronLeft,
  ChevronRight,
  Smartphone,
  Clock,
  Megaphone,
  Truck,
  Stethoscope,
  Compass
} from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';
import { usePWAInstall } from './usePWAInstall';
import { DriverAccount } from '../types';
import { isCoachUser, isAdminUser } from '../lib/coaching';
import { MembershipMetadata, isFeatureUnlocked, getTrialTimeRemaining } from '../lib/subscription';

export type ActiveNavTab =
  | 'rest-stop'
  | 'light-db'
  | 'road-warrior'
  | 'flatbed-ready'
  | 'dock-drills'
  | 'custom-plan'
  | 'dot-physical'
  | 'admin-center'
  | 'coach-portal'
  | 'pricing'
  | 'nutrition'
  | 'hos-recovery'
  | 'hydration'
  | 'hub-runner'
  | 'logbook'
  | 'founder'
  | 'contact';

type PrimaryCategoryId = 'workouts' | 'dot-physical' | 'fuel-recovery' | 'gps-logs' | 'plans-coaching' | 'admin';

interface BrandHeaderProps {
  activeTab: ActiveNavTab;
  onTabChange: (tab: ActiveNavTab) => void;
  completedWorkoutsCount: number;
  currentDriver: Omit<DriverAccount, 'passwordHash'> | null;
  currentMembership?: MembershipMetadata;
  onSignOut: () => void;
  onOpenAuth: () => void;
  onOpenAndroidHub?: () => void;
  onOpenDailyCheckIn?: () => void;
  onOpenFeatureTour?: () => void;
  pricingTabMode?: 'solo' | 'fleet';
  onOpenSoloPricing?: () => void;
  onOpenFleetPricing?: () => void;
}

export function getCategoryForTab(tab: ActiveNavTab): PrimaryCategoryId {
  switch (tab) {
    case 'rest-stop':
    case 'light-db':
    case 'road-warrior':
    case 'flatbed-ready':
    case 'dock-drills':
    case 'custom-plan':
      return 'workouts';
    case 'dot-physical':
      return 'dot-physical';
    case 'nutrition':
    case 'hos-recovery':
    case 'hydration':
      return 'fuel-recovery';
    case 'hub-runner':
    case 'logbook':
      return 'gps-logs';
    case 'admin-center':
    case 'coach-portal':
      return 'admin';
    case 'pricing':
    case 'contact':
    case 'founder':
    default:
      return 'plans-coaching';
  }
}

export const BrandHeader: React.FC<BrandHeaderProps> = ({
  activeTab,
  onTabChange,
  completedWorkoutsCount,
  currentDriver,
  currentMembership,
  onSignOut,
  onOpenAuth,
  onOpenDailyCheckIn,
  onOpenFeatureTour,
  pricingTabMode = 'solo',
  onOpenSoloPricing,
  onOpenFleetPricing
}) => {
  const { isInstalled } = usePWAInstall();
  const isAdmin = !!(currentDriver?.email && isAdminUser(currentDriver.email));
  const isCoach = !!(currentDriver?.email && isCoachUser(currentDriver.email));
  const userTier = isAdmin ? 'pro' : (currentMembership?.tier || 'none');
  const trialInfo = getTrialTimeRemaining(currentMembership?.trialExpiresDate);

  const isRestStopLocked = !isAdmin && !isFeatureUnlocked(userTier, 'rest-stop');
  const isLightDbLocked = !isAdmin && !isFeatureUnlocked(userTier, 'light-db');
  const isRoadWarriorLocked = !isAdmin && !isFeatureUnlocked(userTier, 'road-warrior');
  const isFlatbedReadyLocked = !isAdmin && !isFeatureUnlocked(userTier, 'flatbed-ready');
  const isDockDrillsLocked = !isAdmin && !isFeatureUnlocked(userTier, 'dock-drills');
  const isCustomPlanLocked = !isAdmin && !isFeatureUnlocked(userTier, 'custom-plan');
  const isHubRunnerLocked = !isAdmin && !isFeatureUnlocked(userTier, 'hub-runner');
  const isNutritionLocked = !isAdmin && !isFeatureUnlocked(userTier, 'nutrition');
  const isHosRecoveryLocked = !isAdmin && !isFeatureUnlocked(userTier, 'hos-recovery');
  const isHydrationLocked = !isAdmin && !isFeatureUnlocked(userTier, 'hydration');
  const isLogbookLocked = !isAdmin && !isFeatureUnlocked(userTier, 'telemetry-export');

  const activeCategory = getCategoryForTab(activeTab);

  // Scrollable top banner ref & arrows
  const topBannerScrollRef = useRef<HTMLDivElement>(null);
  const [canTopScrollLeft, setCanTopScrollLeft] = useState(false);
  const [canTopScrollRight, setCanTopScrollRight] = useState(false);

  const updateTopScrollButtons = useCallback(() => {
    const el = topBannerScrollRef.current;
    if (el) {
      setCanTopScrollLeft(el.scrollLeft > 6);
      setCanTopScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = topBannerScrollRef.current;
    if (!el) return;
    updateTopScrollButtons();
    const timer = setTimeout(updateTopScrollButtons, 150);
    el.addEventListener('scroll', updateTopScrollButtons, { passive: true });
    window.addEventListener('resize', updateTopScrollButtons);
    return () => {
      clearTimeout(timer);
      el.removeEventListener('scroll', updateTopScrollButtons);
      window.removeEventListener('resize', updateTopScrollButtons);
    };
  }, [updateTopScrollButtons, currentDriver, currentMembership]);

  const slideTopLeft = () => {
    topBannerScrollRef.current?.scrollBy({ left: -220, behavior: 'smooth' });
  };

  const slideTopRight = () => {
    topBannerScrollRef.current?.scrollBy({ left: 220, behavior: 'smooth' });
  };

  return (
    <header className="border-b border-[#222731] bg-[#0A0C0E]/95 backdrop-blur sticky top-0 z-40">
      {/* Row 1: Brand Identity + Quick Action Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div className="flex items-center justify-between gap-3">
          <div
            className="flex items-center gap-3 cursor-pointer shrink-0 group"
            onClick={() => onTabChange('rest-stop')}
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-b from-[#1A202A] to-[#0A0C0F] border-2 border-[#FF6B00] p-0.5 shadow-md shadow-[#FF6B00]/20 flex items-center justify-center transition-transform group-hover:scale-105">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_d5eb3d258e765c3b_19c48558.png"
                alt="Linehaul Strong"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-2xl font-black font-heading tracking-wider uppercase text-white leading-none whitespace-nowrap">
                  LINEHAUL <span className="text-[#FF6B00]">STRONG</span>
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-tactical font-bold bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/30 uppercase whitespace-nowrap">
                  Built for the Long Haul
                </span>
              </div>
              <p className="text-[11px] text-[#94A3B8] font-tactical mt-0.5">
                Founder: AJ Risner (ISSA Elite Trainer) • Logs: <span className="text-[#FF6B00] font-bold font-mono">{completedWorkoutsCount}</span>
              </p>
            </div>
          </div>

          {/* Mobile Sign Out / Profile pill */}
          <div className="flex lg:hidden items-center gap-2">
            {currentDriver ? (
              <button
                type="button"
                onClick={onSignOut}
                className="text-[11px] text-slate-300 hover:text-rose-400 flex items-center gap-1 border border-[#2B3545] px-2.5 py-1 rounded-lg transition"
              >
                <LogOut className="w-3 h-3" />
                <span>Sign Out</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="text-[11px] bg-[#FF6B00] text-[#0D0F12] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1"
              >
                <LogIn className="w-3 h-3" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>

        {/* Scrollable Quick Utilities Bar */}
        <div className="relative flex-1 min-w-0 flex items-center">
          <button
            type="button"
            onClick={slideTopLeft}
            disabled={!canTopScrollLeft}
            aria-label="Scroll utilities left"
            className={`absolute left-0 top-0 bottom-0 z-20 flex items-center pr-2 pl-0.5 bg-gradient-to-r from-[#0A0C0E] via-[#0A0C0E]/95 to-transparent transition-opacity ${
              canTopScrollLeft ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            <span className="w-6 h-6 rounded-md bg-[#18212E] hover:bg-[#FF6B00] text-slate-200 hover:text-black border border-[#2D3C52] flex items-center justify-center">
              <ChevronLeft className="w-3.5 h-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={slideTopRight}
            disabled={!canTopScrollRight}
            aria-label="Scroll utilities right"
            className={`absolute right-0 top-0 bottom-0 z-20 flex items-center pl-2 pr-0.5 bg-gradient-to-l from-[#0A0C0E] via-[#0A0C0E]/95 to-transparent transition-opacity ${
              canTopScrollRight ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          >
            <span className="w-6 h-6 rounded-md bg-[#18212E] hover:bg-[#FF6B00] text-slate-200 hover:text-black border border-[#2D3C52] flex items-center justify-center">
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </button>

          <div
            ref={topBannerScrollRef}
            className="flex items-center gap-2 w-full overflow-x-auto no-scrollbar scroll-smooth py-1 px-1 lg:justify-end"
          >
            {currentDriver && onOpenDailyCheckIn && (
              <button
                type="button"
                onClick={onOpenDailyCheckIn}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#161E2B] hover:bg-[#1F2A3C] border border-[#FF6B00]/50 text-xs font-tactical font-bold text-white transition shrink-0 whitespace-nowrap"
              >
                <Clock className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Shift Check-In</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (onOpenSoloPricing) {
                  onOpenSoloPricing();
                } else {
                  onTabChange('pricing');
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition border shrink-0 whitespace-nowrap ${
                activeTab === 'pricing' && pricingTabMode === 'solo'
                  ? 'bg-[#FF6B00] text-[#0D0F12] border-[#FF6B00]'
                  : 'bg-[#151D28] text-white border-emerald-500/50 hover:border-emerald-400'
              }`}
            >
              <Tag className="w-3.5 h-3.5 text-emerald-400" />
              <span>Packages & Pricing</span>
              {isAdmin ? (
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-black">
                  ADMIN PRO
                </span>
              ) : currentMembership?.tier === 'trial' ? (
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 border border-emerald-700/60 font-bold">
                  {trialInfo.daysLeft > 0 ? `${trialInfo.daysLeft}D LEFT` : `${trialInfo.hoursLeft}H LEFT`}
                </span>
              ) : currentMembership?.tier === 'pro' ? (
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/40">
                  PRO ($30)
                </span>
              ) : currentMembership?.tier === 'starter' ? (
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700">
                  $15
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => {
                if (onOpenFleetPricing) {
                  onOpenFleetPricing();
                } else {
                  onTabChange('pricing');
                }
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition border shrink-0 whitespace-nowrap ${
                activeTab === 'pricing' && pricingTabMode === 'fleet'
                  ? 'bg-[#FF6B00] text-[#0D0F12] border-[#FF6B00]'
                  : 'bg-[#151D28] text-white border-[#FF6B00]/50 hover:border-[#FF6B00]'
              }`}
              title="B2B Fleet & Carrier Pilots — Driver Retention & DOT Readiness"
            >
              <Truck
                className={`w-3.5 h-3.5 ${
                  activeTab === 'pricing' && pricingTabMode === 'fleet'
                    ? 'text-[#0D0F12]'
                    : 'text-[#FF6B00]'
                }`}
              />
              <span>FOR FLEETS</span>
              <span
                className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-black border ${
                  activeTab === 'pricing' && pricingTabMode === 'fleet'
                    ? 'bg-[#0A0D12]/20 text-[#0A0D12] border-[#0A0D12]/30'
                    : 'bg-[#FF6B00]/15 text-[#FF6B00] border-[#FF6B00]/40'
                }`}
              >
                B2B
              </span>
            </button>

            {!isInstalled && (
              <div className="shrink-0">
                <PWAInstallButton compact={true} />
              </div>
            )}

            {isAdmin && onOpenFeatureTour && (
              <button
                type="button"
                onClick={onOpenFeatureTour}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/60 text-xs font-tactical font-black text-amber-300 uppercase transition shrink-0 whitespace-nowrap"
              >
                <Megaphone className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Promo Tour</span>
              </button>
            )}

            {currentDriver ? (
              <div className="hidden lg:flex items-center gap-2 pl-2 border-l border-[#232C3B] shrink-0">
                <span className="text-xs text-slate-300 font-tactical flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-bold text-white">{currentDriver.callsign || currentDriver.name}</span>
                </span>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="text-[11px] text-slate-400 hover:text-rose-400 flex items-center gap-1 border border-[#2B3545] hover:border-rose-600/60 px-2 py-1 rounded-lg transition"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-tactical font-black uppercase bg-[#FF6B00] text-[#0D0F12] hover:bg-[#E05E00] transition shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Row 2: Clean 5-Hub Primary Navigation Bar (Uncluttered & Easy to Scan) */}
      <div className="border-t border-[#1C222B] bg-[#0E1116]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
          {/* HUB 1: WORKOUTS (6 Training Programs) */}
          <button
            type="button"
            onClick={() => {
              if (activeCategory !== 'workouts') {
                onTabChange('rest-stop');
              }
            }}
            className={`flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap border-b-2 transition-all shrink-0 ${
              activeCategory === 'workouts'
                ? 'border-[#FF6B00] text-[#FF6B00] bg-[#FF6B00]/10'
                : 'border-transparent text-slate-300 hover:text-white hover:bg-[#141A23]'
            }`}
          >
            <Dumbbell className="w-4 h-4 text-[#FF6B00]" />
            <span>1. Workouts</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#1C2432] text-slate-300">
              6 PROGRAMS
            </span>
          </button>

          {/* HUB 2: DOT PHYSICAL PASS / FAIL */}
          <button
            type="button"
            onClick={() => onTabChange('dot-physical')}
            className={`flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap border-b-2 transition-all shrink-0 ${
              activeCategory === 'dot-physical'
                ? 'border-emerald-400 text-emerald-300 bg-emerald-500/10'
                : 'border-transparent text-slate-300 hover:text-white hover:bg-[#141A23]'
            }`}
          >
            <Stethoscope className="w-4 h-4 text-emerald-400" />
            <span>2. DOT Physical</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-600/40 font-bold">
              PASS / FAIL
            </span>
          </button>

          {/* HUB 3: FUEL, SLEEP & HYDRATION */}
          <button
            type="button"
            onClick={() => {
              if (activeCategory !== 'fuel-recovery') {
                onTabChange('nutrition');
              }
            }}
            className={`flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap border-b-2 transition-all shrink-0 ${
              activeCategory === 'fuel-recovery'
                ? 'border-[#FF6B00] text-[#FF6B00] bg-[#FF6B00]/10'
                : 'border-transparent text-slate-300 hover:text-white hover:bg-[#141A23]'
            }`}
          >
            <Utensils className="w-4 h-4 text-[#FF6B00]" />
            <span>3. Fuel & Recovery</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#1C2432] text-slate-300">
              FOOD • SLEEP • WATER
            </span>
          </button>

          {/* HUB 4: GYM GPS & WORKOUT LOGBOOK */}
          <button
            type="button"
            onClick={() => {
              if (activeCategory !== 'gps-logs') {
                onTabChange('hub-runner');
              }
            }}
            className={`flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap border-b-2 transition-all shrink-0 ${
              activeCategory === 'gps-logs'
                ? 'border-[#FF6B00] text-[#FF6B00] bg-[#FF6B00]/10'
                : 'border-transparent text-slate-300 hover:text-white hover:bg-[#141A23]'
            }`}
          >
            <MapPin className="w-4 h-4 text-[#FF6B00]" />
            <span>4. Gym GPS & Logbook</span>
          </button>

          {/* HUB 5: PLANS & COACHING */}
          <button
            type="button"
            onClick={() => {
              if (activeCategory !== 'plans-coaching') {
                onTabChange('pricing');
              }
            }}
            className={`flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap border-b-2 transition-all shrink-0 ${
              activeCategory === 'plans-coaching'
                ? 'border-[#FF6B00] text-[#FF6B00] bg-[#FF6B00]/10'
                : 'border-transparent text-slate-300 hover:text-white hover:bg-[#141A23]'
            }`}
          >
            <Mail className="w-4 h-4 text-[#FF6B00]" />
            <span>5. Plans & Coach AJ</span>
          </button>

          {/* ADMIN / COACH PORTAL (Only for Admin / Coach) */}
          {isAdmin ? (
            <button
              type="button"
              onClick={() => onTabChange('admin-center')}
              className={`flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap border-b-2 transition-all shrink-0 ${
                activeTab === 'admin-center'
                  ? 'border-amber-400 text-amber-300 bg-amber-400/10'
                  : 'border-transparent text-amber-400/80 hover:text-amber-300'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Admin Center</span>
            </button>
          ) : isCoach ? (
            <button
              type="button"
              onClick={() => onTabChange('coach-portal')}
              className={`flex items-center gap-2 py-3 px-3.5 sm:px-4 text-xs sm:text-sm font-black uppercase tracking-wider whitespace-nowrap border-b-2 transition-all shrink-0 ${
                activeTab === 'coach-portal'
                  ? 'border-[#FF6B00] text-[#FF6B00] bg-[#FF6B00]/10'
                  : 'border-transparent text-slate-300 hover:text-white'
              }`}
            >
              <Upload className="w-4 h-4 text-[#FF6B00]" />
              <span>Coach Portal</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Row 3: Contextual Sub-Navigation Bar for the Active Category */}
      {activeCategory === 'workouts' && (
        <div className="bg-[#121721] border-t border-[#1D2533] py-2 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 shrink-0 mr-1">
              SELECT PROGRAM:
            </span>

            <button
              type="button"
              onClick={() => onTabChange('rest-stop')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'rest-stop'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Rest Stop Split (4-Day)</span>
              {isRestStopLocked && <Lock className="w-3 h-3 opacity-80" />}
            </button>

            <button
              type="button"
              onClick={() => onTabChange('light-db')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'light-db'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Light DB In-Cab</span>
              {isLightDbLocked && <Lock className="w-3 h-3 opacity-80" />}
            </button>

            <button
              type="button"
              onClick={() => onTabChange('road-warrior')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'road-warrior'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Road Warrior Gym (3-Day)</span>
              {isRoadWarriorLocked ? (
                <span className="text-[9px] font-mono px-1 rounded bg-amber-950 text-amber-300 border border-amber-600/50">
                  PRO
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => onTabChange('flatbed-ready')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'flatbed-ready'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Flatbed Ready (5-Wk OTR)</span>
              {isFlatbedReadyLocked ? (
                <span className="text-[9px] font-mono px-1 rounded bg-amber-950 text-amber-300 border border-amber-600/50">
                  PRO
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => onTabChange('dock-drills')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'dock-drills'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Dock Drills (5-10m)</span>
              {isDockDrillsLocked && <Lock className="w-3 h-3 opacity-80" />}
            </button>

            <button
              type="button"
              onClick={() => onTabChange('custom-plan')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'custom-plan'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>My Custom 1-on-1 Plan</span>
              {isCustomPlanLocked ? (
                <span className="text-[9px] font-mono px-1 rounded bg-amber-950 text-amber-300 border border-amber-600/50">
                  PRO
                </span>
              ) : null}
            </button>
          </div>
        </div>
      )}

      {activeCategory === 'fuel-recovery' && (
        <div className="bg-[#121721] border-t border-[#1D2533] py-2 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 shrink-0 mr-1">
              FUEL & RECOVERY TOOLS:
            </span>

            <button
              type="button"
              onClick={() => onTabChange('nutrition')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'nutrition'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Utensils className="w-3.5 h-3.5" />
              <span>Cab-Galley 12V Recipes & Truck Stop Grades</span>
              {isNutritionLocked && <Lock className="w-3 h-3 opacity-80" />}
            </button>

            <button
              type="button"
              onClick={() => onTabChange('hos-recovery')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'hos-recovery'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Bed className="w-3.5 h-3.5" />
              <span>HOS Sleeper Berth & Vibration Recovery</span>
              {isHosRecoveryLocked && <Lock className="w-3 h-3 opacity-80" />}
            </button>

            <button
              type="button"
              onClick={() => onTabChange('hydration')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'hydration'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Droplet className="w-3.5 h-3.5" />
              <span>Hydration & Stop Timing Calculator</span>
              {isHydrationLocked && <Lock className="w-3 h-3 opacity-80" />}
            </button>
          </div>
        </div>
      )}

      {activeCategory === 'gps-logs' && (
        <div className="bg-[#121721] border-t border-[#1D2533] py-2 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 shrink-0 mr-1">
              ROAD GPS & LOGS:
            </span>

            <button
              type="button"
              onClick={() => onTabChange('hub-runner')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'hub-runner'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Gyms with 53' Semi Truck Parking GPS</span>
              {isHubRunnerLocked && (
                <span className="text-[9px] font-mono px-1 rounded bg-amber-950 text-amber-300 border border-amber-600/50">
                  PRO
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onTabChange('logbook')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'logbook'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Workout Logbook ({completedWorkoutsCount})</span>
              {isLogbookLocked && <Lock className="w-3 h-3 opacity-80" />}
            </button>
          </div>
        </div>
      )}

      {activeCategory === 'plans-coaching' && (
        <div className="bg-[#121721] border-t border-[#1D2533] py-2 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 shrink-0 mr-1">
              MEMBERSHIP & COACHING:
            </span>

            <button
              type="button"
              onClick={() => onTabChange('pricing')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'pricing'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Packages & Pricing (Trial / $15 / $30 / Fleet)</span>
            </button>

            <button
              type="button"
              onClick={() => onTabChange('contact')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'contact'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>1-on-1 Coach AJ Contact</span>
            </button>

            <button
              type="button"
              onClick={() => onTabChange('founder')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-tactical font-bold uppercase transition shrink-0 ${
                activeTab === 'founder'
                  ? 'bg-[#FF6B00] text-[#0A0D12] font-black shadow'
                  : 'bg-[#18202D] text-slate-300 hover:text-white border border-[#263244]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>About Coach AJ Risner</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
