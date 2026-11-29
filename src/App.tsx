/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrandHeader, ActiveNavTab } from './components/BrandHeader';
import { RestStopSplitView } from './components/RestStopSplitView';
import { LightDbProgramView } from './components/LightDbProgramView';
import { RoadWarriorProgramView } from './components/RoadWarriorProgramView';
import { FlatbedReadyProgramView } from './components/FlatbedReadyProgramView';
import { DockDoorDrillsView } from './components/DockDoorDrillsView';
import { CabGalleyNutritionView } from './components/CabGalleyNutritionView';
import { HosRecoveryView } from './components/HosRecoveryView';
import { HydrationStrategyView } from './components/HydrationStrategyView';
import { CoachContactView } from './components/CoachContactView';
import { DriverCustomPlanView } from './components/DriverCustomPlanView';
import { CoachPortalView } from './components/CoachPortalView';
import { AdminPortalView } from './components/AdminPortalView';
import { HubRunnerMap } from './components/HubRunnerMap';
import { LogsAndTelemetryView } from './components/LogsAndTelemetryView';
import { FounderDoctrine } from './components/FounderDoctrine';
import { WorkoutRunner } from './components/WorkoutRunner';
import { DriverAuthModal } from './components/DriverAuthModal';
import { PricingPackagesView } from './components/PricingPackagesView';
import { TacticalPaywallCard } from './components/TacticalPaywallCard';
import { PWAInstallButton } from './components/PWAInstallButton';
import { usePWAInstall } from './components/usePWAInstall';
import { AndroidBottomNav } from './components/AndroidBottomNav';
import { AndroidAppHubModal } from './components/AndroidAppHubModal';
import { 
  getCurrentDriver, 
  getDriverWorkoutLogs, 
  saveDriverWorkoutLogs, 
  logoutDriver,
  subscribeToAuthState,
  subscribeToDriverWorkoutLogs,
  shouldShowTourForDriver,
  markDriverTourCompleted,
  getTodayShiftCheckIn,
  needsDailyShiftCheckIn,
  saveDailyShiftCheckIn
} from './lib/auth';
import { 
  getActiveMembership, 
  saveActiveMembership, 
  MembershipMetadata, 
  isFeatureUnlocked,
  getTrialTimeRemaining
} from './lib/subscription';
import { TrainingDay, WorkoutLogEntry, DriverAccount, DailyShiftCheckIn } from './types';
import { isCoachUser, isAdminUser } from './lib/coaching';
import { checkAndTriggerDueReminder } from './lib/notifications';
import { ShieldCheck, Truck, Award, Mail, Dumbbell, Zap, Utensils, Bed, Droplet, UserPlus, LogIn, Download, Tag, Lock, Smartphone, ArrowRight, Clock, Sun, Moon, Megaphone, Edit3 } from 'lucide-react';
import { ActivateTrialOnboardingScreen } from './components/ActivateTrialOnboardingScreen';
import { DriverFeatureTourModal } from './components/DriverFeatureTourModal';
import { DailyShiftCheckInModal } from './components/DailyShiftCheckInModal';

export default function App() {
  const { isInstalled } = usePWAInstall();

  // Active Membership State (14-Day Free Trial, $15 Starter, $30 Pro, Fleet)
  const [currentDriver, setCurrentDriver] = useState<Omit<DriverAccount, 'passwordHash'> | null>(() => getCurrentDriver());
  const [membership, setMembership] = useState<MembershipMetadata>(() => {
    const driver = getCurrentDriver();
    return getActiveMembership(driver?.id);
  });

  // Feature Tour State:
  // - Shows once for new users and never again once completed
  // - Always shows on session start / login for Admin (risneraryan@gmail.com) so he can promote it
  const [isTourOpen, setIsTourOpen] = useState<boolean>(() => {
    const driver = getCurrentDriver();
    return shouldShowTourForDriver(driver);
  });

  // Daily Shift Check-In State (1st login every day to determine plan of action before or after shift)
  const [todayShiftPlan, setTodayShiftPlan] = useState<DailyShiftCheckIn | null>(() => {
    const driver = getCurrentDriver();
    return getTodayShiftCheckIn(driver);
  });
  const [isDailyCheckInOpen, setIsDailyCheckInOpen] = useState<boolean>(() => {
    const driver = getCurrentDriver();
    if (!driver) return false;
    // If tour is showing first, wait until tour finishes before popping the daily check-in modal
    if (shouldShowTourForDriver(driver)) return false;
    return needsDailyShiftCheckIn(driver);
  });

  // Direct visitor to Activate Free Trial & Sign Up screen as soon as they visit the app:
  // "As soon as someone visits the app direct them to an activate free trial and sign up screen."
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(() => {
    const driver = getCurrentDriver();
    const meta = getActiveMembership(driver?.id);
    if (!driver && meta.tier === 'none' && !meta.trialExpiresDate) {
      return true;
    }
    return false;
  });

  // If trial has ended, direct driver to subscription packages tab:
  const [activeTab, setActiveTab] = useState<ActiveNavTab>(() => {
    const driver = getCurrentDriver();
    const meta = getActiveMembership(driver?.id);
    if (meta.tier === 'none' && meta.trialExpiresDate) {
      return 'pricing';
    }
    return 'rest-stop';
  });

  const [activeWorkoutDay, setActiveWorkoutDay] = useState<TrainingDay | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isAndroidHubOpen, setIsAndroidHubOpen] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(() => typeof navigator !== 'undefined' ? navigator.onLine : true);

  // Load driver's isolated workout logs (starts clean and fresh for new drivers)
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLogEntry[]>(() => {
    const driver = getCurrentDriver();
    if (driver) {
      return getDriverWorkoutLogs(driver.id);
    }
    return [];
  });

  // Synchronize Firebase auth state across tabs and on app restore
  useEffect(() => {
    const unsubscribeAuth = subscribeToAuthState((driver) => {
      if (driver) {
        setCurrentDriver(driver);
        setMembership(getActiveMembership(driver.id));
        setTodayShiftPlan(getTodayShiftCheckIn(driver));
      }
    });
    return () => unsubscribeAuth();
  }, []);

  // Synchronize workout logs and membership when switching driver accounts
  useEffect(() => {
    if (currentDriver?.id) {
      setMembership(getActiveMembership(currentDriver.id));
      setTodayShiftPlan(getTodayShiftCheckIn(currentDriver));
      const driverLogs = getDriverWorkoutLogs(currentDriver.id);
      setWorkoutLogs(driverLogs);

      const unsubscribeLogs = subscribeToDriverWorkoutLogs(currentDriver.id, (remoteLogs) => {
        setWorkoutLogs(remoteLogs);
      });
      return () => unsubscribeLogs();
    } else {
      setWorkoutLogs([]);
      setMembership(getActiveMembership());
      setTodayShiftPlan(null);
    }
  }, [currentDriver?.id]);

  // Monitor trial expiration (checks on load and every 30s) and automatically redirect to purchase a subscription when expired.
  // Admin (risneraryan@gmail.com) is excluded from trial expiration and always retains full Pro access.
  useEffect(() => {
    if (!currentDriver || isAdminUser(currentDriver.email)) {
      return;
    }

    const checkExpiration = () => {
      if (membership.trialExpiresDate && (membership.tier === 'trial' || membership.tier === 'none')) {
        const remaining = getTrialTimeRemaining(membership.trialExpiresDate);
        if (remaining.isExpired) {
          if (membership.tier !== 'none') {
            const expiredMeta: MembershipMetadata = {
              ...membership,
              tier: 'none'
            };
            setMembership(expiredMeta);
            saveActiveMembership(expiredMeta, currentDriver.id);
            setActiveTab('pricing');
            showToast('Your 14-Day Free Trial has expired. Redirecting to subscription packages.');
          } else if (activeTab !== 'pricing' && activeTab !== 'contact' && activeTab !== 'founder') {
            setActiveTab('pricing');
          }
        }
      }
    };

    checkExpiration();
    const timer = setInterval(checkExpiration, 30000);
    return () => clearInterval(timer);
  }, [membership.trialExpiresDate, membership.tier, currentDriver, activeTab]);

  // Background 24-Hour Training Consistency Check across all tabs
  useEffect(() => {
    if (workoutLogs.length > 0) {
      checkAndTriggerDueReminder(workoutLogs);
      const interval = setInterval(() => {
        checkAndTriggerDueReminder(workoutLogs);
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [workoutLogs]);

  const isAdmin = !!(currentDriver?.email && isAdminUser(currentDriver.email));
  const isCoach = !!(currentDriver?.email && isCoachUser(currentDriver.email));
  const effectiveTier = isAdmin ? 'pro' : membership.tier;
  const trialInfo = getTrialTimeRemaining(membership.trialExpiresDate);

  // Strictly enforce security: If activeTab is admin or coach portal and user lacks clearance, auto-redirect to rest-stop
  useEffect(() => {
    const hasAdminAccess = !!(currentDriver?.email && isAdminUser(currentDriver.email));
    if (!hasAdminAccess && (activeTab === 'admin-center' || activeTab === 'coach-portal')) {
      setActiveTab('rest-stop');
    }
  }, [activeTab, currentDriver?.email]);

  // Online/Offline Network Status Tracking for In-Cab resilience
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      showToast('Network restored: Cloud sync active.');
    };
    const handleOffline = () => {
      setIsOnline(false);
      showToast('0-Bars Signal: Running in local offline cab mode.');
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Android Back Gesture & Hardware Back Button Integration
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!window.history.state?.tab) {
      window.history.replaceState({ tab: activeTab }, '');
    }

    const handlePopState = (event: PopStateEvent) => {
      // 1. If modals or runners are open, close them first
      if (isAndroidHubOpen) {
        setIsAndroidHubOpen(false);
        return;
      }
      if (isAuthModalOpen) {
        setIsAuthModalOpen(false);
        return;
      }
      if (activeWorkoutDay) {
        setActiveWorkoutDay(null);
        return;
      }
      // 2. Otherwise navigate to previous tab
      if (event.state?.tab) {
        setActiveTab(event.state.tab);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isAndroidHubOpen, isAuthModalOpen, activeWorkoutDay, activeTab]);

  const handleTabChangeWithHistory = (newTab: ActiveNavTab) => {
    if (effectiveTier === 'none' && !isAdmin && ['rest-stop', 'light-db', 'road-warrior', 'flatbed-ready', 'dock-drills', 'custom-plan', 'hub-runner', 'nutrition', 'hos-recovery', 'hydration', 'logbook'].includes(newTab)) {
      if (membership.trialExpiresDate) {
        showToast('14-Day Free Trial expired. Redirecting to subscription packages.');
        setActiveTab('pricing');
        return;
      }
    }
    if (newTab !== activeTab) {
      if (typeof window !== 'undefined' && window.history) {
        window.history.pushState({ tab: newTab }, '');
      }
      setActiveTab(newTab);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handleLogWorkout = (newLog: WorkoutLogEntry) => {
    setWorkoutLogs((prev) => {
      const updated = [newLog, ...prev];
      if (currentDriver) {
        saveDriverWorkoutLogs(currentDriver.id, updated);
      }
      return updated;
    });
    setActiveWorkoutDay(null);
    showToast(`Logged session: ${newLog.title}`);
  };

  const handleClearWorkoutLogs = () => {
    setWorkoutLogs([]);
    if (currentDriver) {
      saveDriverWorkoutLogs(currentDriver.id, []);
    }
    showToast('Workout logbook cleared.');
  };

  const handleSignOut = async () => {
    await logoutDriver();
    setCurrentDriver(null);
    setWorkoutLogs([]);
    setMembership(getActiveMembership());
    setTodayShiftPlan(null);
    setIsTourOpen(false);
    setIsDailyCheckInOpen(false);
    setActiveTab('rest-stop');
    showToast('Signed out of driver account.');
  };

  const handleAuthSuccess = (driver: Omit<DriverAccount, 'passwordHash'>, updatedMeta?: MembershipMetadata) => {
    setCurrentDriver(driver);
    const activeMeta = updatedMeta || (isAdminUser(driver.email) ? { tier: 'pro' as const } : getActiveMembership(driver.id));
    setMembership(activeMeta);
    const logs = getDriverWorkoutLogs(driver.id);
    setWorkoutLogs(logs);
    setTodayShiftPlan(getTodayShiftCheckIn(driver));
    setIsAuthModalOpen(false);

    // If non-admin driver has not activated their trial yet, keep them on the Activate Free Trial screen
    if (!isAdminUser(driver.email) && activeMeta.tier === 'none' && !activeMeta.trialExpiresDate) {
      return;
    }

    // If non-admin driver's trial is expired, automatically redirect to purchase a subscription
    if (!isAdminUser(driver.email) && activeMeta.tier === 'none' && activeMeta.trialExpiresDate) {
      setActiveTab('pricing');
      showToast('Your 14-Day Free Trial has ended. Please select a subscription package.');
      return;
    }

    // 1. Check if Feature Tour should open (Always true for Admin risneraryan@gmail.com, once for new users)
    const showTour = shouldShowTourForDriver(driver);
    if (showTour) {
      setIsTourOpen(true);
      setIsDailyCheckInOpen(false);
    } else if (needsDailyShiftCheckIn(driver)) {
      // 2. Otherwise if this is their 1st login today, open the Daily Shift Check-In
      setIsDailyCheckInOpen(true);
    }

    if (!isAdminUser(driver.email) && (activeTab === 'admin-center' || activeTab === 'coach-portal')) {
      setActiveTab('rest-stop');
    }
    showToast(
      isAdminUser(driver.email)
        ? `Welcome back, Coach ${driver.callsign || driver.name}! (Full Admin Pro Access)`
        : `14-Day Free Trial Active! Welcome, Driver ${driver.callsign || driver.name}!`
    );
  };

  const handleCompleteTour = async (navigateToTab?: ActiveNavTab) => {
    setIsTourOpen(false);
    if (currentDriver) {
      await markDriverTourCompleted(currentDriver);
      if (!isAdminUser(currentDriver.email)) {
        setCurrentDriver({ ...currentDriver, hasCompletedTour: true });
      }
      if (navigateToTab) {
        setActiveTab(navigateToTab);
      }
      // After finishing the tour, if they haven't completed today's 1st login shift check-in yet, trigger it
      if (needsDailyShiftCheckIn(currentDriver)) {
        setIsDailyCheckInOpen(true);
      }
    }
  };

  const handleSaveDailyCheckIn = async (plan: DailyShiftCheckIn, launchProtocolNow: boolean) => {
    setTodayShiftPlan(plan);
    setIsDailyCheckInOpen(false);
    if (currentDriver) {
      await saveDailyShiftCheckIn(currentDriver, plan);
      setCurrentDriver({
        ...currentDriver,
        lastDailyCheckInDate: plan.date,
        activeDailyPlan: plan
      });
    }
    if (launchProtocolNow) {
      handleTabChangeWithHistory(plan.recommendedTab);
      showToast(`Daily Shift Plan Locked: ${plan.recommendedTitle}`);
    } else {
      showToast('Daily Shift Plan saved to your command dashboard.');
    }
  };

  // Require authentication AND free trial activation before granting any access to the app (excluding Admin risneraryan@gmail.com)
  const requiresTrialActivationBeforeAccess =
    !currentDriver || (!isAdmin && membership.tier === 'none' && !membership.trialExpiresDate);

  if (requiresTrialActivationBeforeAccess) {
    return (
      <ActivateTrialOnboardingScreen
        currentDriver={currentDriver}
        onTrialActivated={handleAuthSuccess}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#080A0C] text-[#E2E8F0] flex flex-col justify-between selection:bg-[#FF6B00] selection:text-[#0D0F12]">
      {/* Brand Header */}
      <BrandHeader
        activeTab={activeTab}
        onTabChange={handleTabChangeWithHistory}
        completedWorkoutsCount={workoutLogs.length}
        currentDriver={currentDriver}
        currentMembership={membership}
        onSignOut={handleSignOut}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onOpenAndroidHub={() => setIsAndroidHubOpen(true)}
        onOpenDailyCheckIn={() => setIsDailyCheckInOpen(true)}
        onOpenFeatureTour={() => setIsTourOpen(true)}
      />

      {/* Floating Tactical Toast */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 bg-[#141922] border-2 border-[#FF6B00] text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B00] animate-ping" />
          <span className="text-xs font-tactical font-bold uppercase">{toastMessage}</span>
        </div>
      )}

      {/* Main Content Body - pb-28 ensures content scrolls above Android Bottom Navigation */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 pb-28 md:pb-8 flex-1 space-y-6">
        {/* Today's Active Driving Shift Plan of Action Card */}
        {todayShiftPlan ? (
          <div className="bg-gradient-to-r from-[#111722] via-[#151D2B] to-[#0F141E] border border-[#FF6B00]/60 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded bg-[#FF6B00] text-[#090C10] text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1">
                  <Clock className="w-3 h-3 stroke-[2.5]" />
                  <span>TODAY'S SHIFT PLAN • {todayShiftPlan.estimatedShiftHours}H DRIVE DAY</span>
                </span>
                <span className="px-2.5 py-0.5 rounded bg-emerald-950/90 text-emerald-400 border border-emerald-600/50 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                  {todayShiftPlan.workoutTiming === 'before-shift' ? (
                    <>
                      <Sun className="w-3 h-3 text-amber-400" />
                      <span>WORKOUT BEFORE SHIFT ({todayShiftPlan.recommendedDurationMinutes}M)</span>
                    </>
                  ) : todayShiftPlan.workoutTiming === 'after-shift' ? (
                    <>
                      <Moon className="w-3 h-3 text-sky-400" />
                      <span>WORKOUT AFTER SHIFT ({todayShiftPlan.recommendedDurationMinutes}M)</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-3 h-3 text-emerald-400" />
                      <span>MID-SHIFT DOCK DRILL ({todayShiftPlan.recommendedDurationMinutes}M)</span>
                    </>
                  )}
                </span>
                <span className="px-2.5 py-0.5 rounded bg-sky-950/80 text-sky-300 border border-sky-700/50 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                  <Droplet className="w-3 h-3" />
                  <span>TARGET: {todayShiftPlan.hydrationTargetOz} OZ WATER</span>
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-black text-white font-heading uppercase tracking-wide">
                Recommended Action: <span className="text-[#FF6B00]">{todayShiftPlan.recommendedTitle}</span>
              </h3>
              <p className="text-xs text-slate-300 font-tactical max-w-3xl leading-relaxed">
                {todayShiftPlan.tacticalDirective}
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => handleTabChangeWithHistory(todayShiftPlan.recommendedTab)}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8526] text-[#0A0D12] font-tactical font-black text-xs uppercase tracking-wider shadow-lg shadow-[#FF6B00]/20 transition flex items-center justify-center gap-1.5"
              >
                <span>Go To Protocol</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
              </button>
              <button
                type="button"
                onClick={() => setIsDailyCheckInOpen(true)}
                className="px-3.5 py-2.5 rounded-xl bg-[#182130] hover:bg-[#222E42] text-slate-300 hover:text-white border border-[#2C3A52] font-tactical font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                title="Adjust today's shift duration or before/after workout timing"
              >
                <Edit3 className="w-3.5 h-3.5 text-[#FF6B00]" />
                <span>Adjust Shift</span>
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setIsTourOpen(true)}
                  className="px-3.5 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/50 font-tactical font-black text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5"
                  title="Open Feature Tour for Promoting"
                >
                  <Megaphone className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>Promo Tour</span>
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-r from-[#131A26] to-[#0E131C] border border-[#FF6B00]/50 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/15 border border-[#FF6B00]/40 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-[#FF6B00]" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black text-white uppercase font-heading tracking-wide">
                  Daily Driving Shift Check-In Ready
                </h4>
                <p className="text-[11px] text-slate-400 font-tactical">
                  Estimate your shift hours today to lock in your Pre-Shift or Post-Shift workout plan of action.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setIsDailyCheckInOpen(true)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8526] text-[#0A0D12] font-tactical font-black text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5"
              >
                <span>Start Daily Check-In</span>
                <ArrowRight className="w-3.5 h-3.5 stroke-[3]" />
              </button>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setIsTourOpen(true)}
                  className="px-3.5 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/50 font-tactical font-black text-xs uppercase tracking-wider transition flex items-center justify-center gap-1.5 shrink-0"
                >
                  <Megaphone className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>Promo Tour</span>
                </button>
              )}
            </div>
          </div>
        )}
        {/* Offline Ready PWA Download Banner - Completely removed once app is downloaded/installed */}
        {!isInstalled && (
          <div className="bg-gradient-to-r from-[#151C26] via-[#10141C] to-[#151C26] border border-[#263244] rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/15 border border-[#FF6B00]/40 flex items-center justify-center shrink-0">
                <Download className="w-5 h-5 text-[#FF6B00]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs sm:text-sm font-black text-white uppercase font-heading tracking-wide">
                    Download Linehaul Strong to Your Phone or Laptop
                  </h4>
                  <span className="hidden xs:inline-block px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 text-[9px] font-mono font-bold">
                    OFFLINE READY
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-tactical">
                  Run standalone without browser bars • 100% functional with 0 bars cell signal in rural rest stops
                </p>
              </div>
            </div>
            <div className="shrink-0 w-full sm:w-auto">
              <PWAInstallButton variant="banner" />
            </div>
          </div>
        )}

        {/* Active 14-Day Free Trial Countdown Status Bar (Visible to all standard users on their active trial) */}
        {!isAdmin && membership.tier === 'trial' && trialInfo.hasActivated && !trialInfo.isExpired && (
          <div className="bg-gradient-to-r from-emerald-950/90 via-[#121A26] to-[#0E131D] border border-emerald-500/60 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-mono font-black uppercase tracking-wider">
                    14-DAY FREE TRIAL ACTIVE
                  </span>
                  <span className="text-xs font-mono font-black text-amber-300 uppercase">
                    {trialInfo.displayText.toUpperCase()}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 font-tactical mt-0.5">
                  All road, bunk, and 53' commercial gym protocols unlocked • Once your 14-day trial expires, you'll be directed to select a subscription ($15 Starter or $30 Pro).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleTabChangeWithHistory('pricing')}
              className="shrink-0 w-full sm:w-auto px-3.5 py-2 rounded-xl bg-[#182334] hover:bg-[#FF6B00] text-emerald-300 hover:text-[#0A0D12] border border-emerald-500/40 hover:border-[#FF6B00] text-xs font-tactical font-black uppercase tracking-wider transition flex items-center justify-center gap-1.5"
            >
              <span>View Subscription Plans</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        )}

        {/* Trial Expired / Not Activated Alert Banner - Directs drivers to select a subscription or activate trial */}
        {effectiveTier === 'none' && !isAdmin && (
          membership.trialExpiresDate ? (
            <div className="bg-gradient-to-r from-rose-950/90 via-[#161B24] to-rose-950/90 border-2 border-rose-500 rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-tactical font-black uppercase tracking-wider flex items-center gap-1 shadow">
                    <Lock className="w-3 h-3 stroke-[3]" />
                    <span>14-DAY FREE TRIAL ENDED</span>
                  </span>
                  <span className="text-xs font-tactical text-amber-300 font-bold">ALL PROTOCOLS LOCKED</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white font-heading uppercase tracking-wide">
                  Subscribe to Unlock In-Cab Workouts, Gym Splits, & GPS Tools
                </h3>
                <p className="text-xs text-slate-300 font-tactical max-w-2xl leading-relaxed">
                  Your 14-day free trial has completed. Choose between the <strong>$15/mo Driver Starter</strong> (core in-cab & rest-stop) or <strong>$30/mo Road Warrior Pro</strong> (commercial gym split, 53' semi parking GPS, and priority custom coach intake).
                </p>
              </div>
              <button
                onClick={() => handleTabChangeWithHistory('pricing')}
                className="shrink-0 w-full sm:w-auto px-5 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#FF8526] text-[#0A0D12] text-xs font-tactical font-black uppercase tracking-wider shadow-xl shadow-[#FF6B00]/30 transition flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <span>Get a Subscription ($15 / $30)</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-emerald-950/90 via-[#161B24] to-[#0D1016] border-2 border-emerald-500/80 rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-tactical font-black uppercase tracking-wider flex items-center gap-1 shadow">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>14-DAY FREE TRIAL READY</span>
                  </span>
                  <span className="text-xs font-tactical text-emerald-400 font-bold">ZERO COST • NO CREDIT CARD</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-white font-heading uppercase tracking-wide">
                  Activate Your 14-Day Free Trial To Unlock Rig & Gym Protocols
                </h3>
                <p className="text-xs text-slate-300 font-tactical max-w-2xl leading-relaxed">
                  Get full unrestricted access to Road Warrior gym split, 53' semi parking GPS, rest-stop routines, and cab nutrition. Activate in 15 seconds to begin your 14-day test drive.
                </p>
              </div>
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="shrink-0 w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-[#FF6B00] hover:from-emerald-400 hover:to-[#FF8526] text-white font-tactical font-black text-xs uppercase tracking-wider shadow-xl shadow-emerald-500/20 transition flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <span>Activate 14-Day Free Trial</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          )
        )}

        {activeTab === 'rest-stop' && (
          isFeatureUnlocked(effectiveTier, 'rest-stop') ? (
            <RestStopSplitView
              onStartDayWorkout={(day) => setActiveWorkoutDay(day)}
              loggedWorkouts={workoutLogs}
              onSwitchToLightDb={() => setActiveTab('light-db')}
              onContactCoach={() => setActiveTab('contact')}
            />
          ) : (
            <TacticalPaywallCard
              feature="rest-stop"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'light-db' && (
          isFeatureUnlocked(effectiveTier, 'light-db') ? (
            <LightDbProgramView
              onStartDayWorkout={(day) => setActiveWorkoutDay(day)}
              loggedWorkouts={workoutLogs}
              onContactCoach={() => setActiveTab('contact')}
            />
          ) : (
            <TacticalPaywallCard
              feature="light-db"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'road-warrior' && (
          isFeatureUnlocked(effectiveTier, 'road-warrior') ? (
            <RoadWarriorProgramView
              onStartDayWorkout={(day) => setActiveWorkoutDay(day)}
              loggedWorkouts={workoutLogs}
              onNavigateToGymMap={() => setActiveTab('hub-runner')}
              onContactCoach={() => setActiveTab('contact')}
            />
          ) : (
            <TacticalPaywallCard
              feature="road-warrior"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'flatbed-ready' && (
          isFeatureUnlocked(effectiveTier, 'flatbed-ready') ? (
            <FlatbedReadyProgramView
              onStartDayWorkout={(day) => setActiveWorkoutDay(day)}
              loggedWorkouts={workoutLogs}
              onContactCoach={() => setActiveTab('contact')}
            />
          ) : (
            <TacticalPaywallCard
              feature="flatbed-ready"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'dock-drills' && (
          isFeatureUnlocked(effectiveTier, 'dock-drills') ? (
            <DockDoorDrillsView
              onLogWorkout={handleLogWorkout}
              onContactCoach={() => setActiveTab('contact')}
            />
          ) : (
            <TacticalPaywallCard
              feature="dock-drills"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'custom-plan' && (
          isFeatureUnlocked(effectiveTier, 'custom-plan') ? (
            <DriverCustomPlanView
              currentDriver={currentDriver}
              onOpenAuth={() => setIsAuthModalOpen(true)}
              onStartCustomWorkout={(day) => setActiveWorkoutDay(day)}
              onContactCoach={() => setActiveTab('contact')}
              loggedWorkouts={workoutLogs}
            />
          ) : (
            <TacticalPaywallCard
              feature="custom-plan"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'pricing' && (
          <PricingPackagesView
            currentDriver={currentDriver}
            currentMembership={membership}
            onMembershipUpdated={(newMeta) => {
              setMembership(newMeta);
              showToast(`Membership set to ${newMeta.tier === 'trial' ? '14-Day Free Trial' : newMeta.tier === 'starter' ? '$15 Starter' : '$30 Road Warrior Pro'}.`);
            }}
            onNavigateToWorkout={(tab) => setActiveTab(tab)}
            onOpenAuth={() => setIsAuthModalOpen(true)}
          />
        )}

        {activeTab === 'admin-center' && isAdmin && (
          <AdminPortalView
            currentDriver={currentDriver}
            onAdminAuthenticated={(admin) => {
              handleAuthSuccess(admin);
              showToast('Signed in with Super Admin clearance.');
            }}
            onNavigateToDriverPlan={() => setActiveTab('custom-plan')}
          />
        )}

        {activeTab === 'coach-portal' && isCoach && (
          <CoachPortalView
            currentDriver={currentDriver}
            onNavigateToDriverPlan={() => setActiveTab('custom-plan')}
          />
        )}

        {activeTab === 'nutrition' && (
          isFeatureUnlocked(effectiveTier, 'nutrition') ? (
            <CabGalleyNutritionView
              onContactCoach={() => setActiveTab('contact')}
            />
          ) : (
            <TacticalPaywallCard
              feature="nutrition"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'hos-recovery' && (
          isFeatureUnlocked(effectiveTier, 'hos-recovery') ? (
            <HosRecoveryView
              onSelectProtocol={(p) => setActiveTab(p.includes('Light DB') ? 'light-db' : 'rest-stop')}
              onContactCoach={() => setActiveTab('contact')}
            />
          ) : (
            <TacticalPaywallCard
              feature="hos-recovery"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'hydration' && (
          isFeatureUnlocked(effectiveTier, 'hydration') ? (
            <HydrationStrategyView
              onContactCoach={() => setActiveTab('contact')}
            />
          ) : (
            <TacticalPaywallCard
              feature="hydration"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'hub-runner' && (
          isFeatureUnlocked(effectiveTier, 'hub-runner') ? (
            <HubRunnerMap
              onLogWorkout={handleLogWorkout}
              onNavigateToContact={() => setActiveTab('contact')}
            />
          ) : (
            <TacticalPaywallCard
              feature="hub-runner"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'logbook' && (
          isFeatureUnlocked(effectiveTier, 'telemetry-export') ? (
            <LogsAndTelemetryView
              logs={workoutLogs}
              onAddWorkoutLog={handleLogWorkout}
              onClearLogs={handleClearWorkoutLogs}
            />
          ) : (
            <TacticalPaywallCard
              feature="logbook"
              currentTier={effectiveTier}
              trialExpiresDate={membership.trialExpiresDate}
              onUpgradeToPro={() => setActiveTab('pricing')}
              onNavigateToUnlocked={(tab) => setActiveTab(tab)}
              onActivateTrial={() => setIsAuthModalOpen(true)}
            />
          )
        )}

        {activeTab === 'founder' && (
          <FounderDoctrine onOpenContact={() => setActiveTab('contact')} />
        )}

        {activeTab === 'contact' && (
          <CoachContactView onNavigateToCustomPlan={() => setActiveTab('custom-plan')} />
        )}
      </main>

      {/* Active Workout Runner Fullscreen Modal */}
      {activeWorkoutDay && (
        <WorkoutRunner
          day={activeWorkoutDay}
          onClose={() => setActiveWorkoutDay(null)}
          onWorkoutComplete={handleLogWorkout}
        />
      )}

      {/* Driver Private Vault & Auth Modal */}
      <DriverAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      {/* Interactive New User Feature Tour (Once for regular drivers, always shown to Admin for promotion) */}
      <DriverFeatureTourModal
        isOpen={isTourOpen}
        isAdmin={isAdmin}
        driverName={currentDriver?.callsign || currentDriver?.name}
        onCompleteTour={handleCompleteTour}
      />

      {/* Daily Driving Shift & Workout Timing Check-In (1st login every day) */}
      {currentDriver && (
        <DailyShiftCheckInModal
          isOpen={isDailyCheckInOpen && !isTourOpen}
          driver={currentDriver}
          existingPlan={todayShiftPlan}
          onSavePlan={handleSaveDailyCheckIn}
          onClose={() => setIsDailyCheckInOpen(false)}
        />
      )}

      {/* Rugged Tactical Footer with Direct Contact */}
      <footer className="border-t border-[#1B212B] bg-[#07090C] py-8 text-xs text-[#94A3B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-[#171D27]">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-b from-[#1C222D] to-[#0A0D12] border border-[#FF6B00]/70 p-1 flex items-center justify-center shadow-md shadow-[#FF6B00]/20">
                <img src="/icon.svg" alt="Linehaul Strong" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              </div>
              <div>
                <span className="font-heading font-black text-white uppercase tracking-wider text-base">
                  LINEHAUL <span className="text-[#FF6B00]">STRONG</span>
                </span>
                <p className="text-xs text-slate-400 font-tactical">Built for the Long Haul</p>
              </div>
            </div>

            {/* Direct Coach Contact Banner in Footer */}
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#111620] border border-[#202938] px-4 py-3 rounded-xl text-center sm:text-left">
              <Mail className="w-5 h-5 text-[#FF6B00] shrink-0" />
              <div>
                <span className="text-[10px] font-tactical text-slate-400 uppercase tracking-wider block">
                  COACHING INQUIRIES & QUESTIONS
                </span>
                <a
                  href="mailto:risnerathletics@gmail.com"
                  className="text-xs font-mono font-bold text-white hover:text-[#FF6B00] transition"
                >
                  risnerathletics@gmail.com
                </a>
              </div>
              <button
                onClick={() => setActiveTab('contact')}
                className="mt-2 sm:mt-0 px-3 py-1.5 rounded-lg bg-[#FF6B00] text-[#0D0F12] font-tactical font-black uppercase text-[11px] hover:bg-[#E05E00] transition"
              >
                Inquire
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] font-tactical text-slate-400">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-4">
              <button onClick={() => setActiveTab('rest-stop')} className="hover:text-white transition">Rest Stop Protocol</button>
              <button onClick={() => setActiveTab('light-db')} className="hover:text-white transition">Light DB Anywhere</button>
              <button onClick={() => setActiveTab('road-warrior')} className="hover:text-white transition text-amber-300 font-semibold">Road Warrior Gym</button>
              <button onClick={() => setActiveTab('flatbed-ready')} className="hover:text-white transition text-amber-300 font-semibold">Flatbed Ready 5-Wk OTR</button>
              <button onClick={() => setActiveTab('dock-drills')} className="hover:text-white transition">Dock Door Drills</button>
              <button onClick={() => setActiveTab('custom-plan')} className="text-[#FF6B00] font-bold hover:underline">My Custom Plan</button>
              {Boolean(currentDriver?.email && isAdminUser(currentDriver.email)) && (
                <button onClick={() => setActiveTab('admin-center')} className="text-amber-400 font-bold hover:underline">Admin Center</button>
              )}
              {Boolean(currentDriver?.email && isCoachUser(currentDriver.email)) && (
                <button onClick={() => setActiveTab('coach-portal')} className="text-emerald-400 font-bold hover:underline">Coach Portal</button>
              )}
              <button onClick={() => setActiveTab('nutrition')} className="hover:text-white transition">Cab-Galley & Fuel</button>
              <button onClick={() => setActiveTab('hos-recovery')} className="hover:text-white transition">HOS Sleep & Recovery</button>
              <button onClick={() => setActiveTab('hydration')} className="hover:text-white transition">Hydration Calculator</button>
              <button onClick={() => setActiveTab('hub-runner')} className="hover:text-white transition">Gyms & Truck Parking GPS</button>
              <button onClick={() => setActiveTab('logbook')} className="hover:text-white transition">Workout Logbook</button>
              <button onClick={() => setActiveTab('pricing')} className="text-emerald-400 font-bold hover:underline">Packages & Pricing</button>
              <button onClick={() => setActiveTab('contact')} className="text-[#FF6B00] font-bold hover:underline">Contact Coach</button>
              <button onClick={() => setIsAndroidHubOpen(true)} className="text-[#FF6B00] font-bold flex items-center gap-1 hover:underline">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Android App Hub</span>
              </button>
              {!isInstalled && (
                <div className="inline-block pl-2 border-l border-slate-700">
                  <PWAInstallButton compact={true} />
                </div>
              )}
            </div>

            <div className="text-center md:text-right">
              <p>Founded by <span className="text-white font-semibold">AJ Risner</span> • ISSA Elite Trainer, CPT</p>
              <p className="text-slate-500 mt-0.5">Commercial heavy haul & hazmat linehaul performance engineering.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Android Mobile Navigation Bar */}
      <AndroidBottomNav
        activeTab={activeTab}
        onTabChange={handleTabChangeWithHistory}
        currentDriver={currentDriver}
        currentMembership={membership}
        completedWorkoutsCount={workoutLogs.length}
        onOpenAndroidHub={() => setIsAndroidHubOpen(true)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onSignOut={handleSignOut}
        isOnline={isOnline}
        isInstalled={isInstalled}
      />

      {/* Android App Specifications & WebAPK/Capacitor Hub Modal */}
      <AndroidAppHubModal
        isOpen={isAndroidHubOpen}
        onClose={() => setIsAndroidHubOpen(false)}
        currentDriver={currentDriver}
      />
    </div>
  );
}
