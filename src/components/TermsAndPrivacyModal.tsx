import React, { useState, useEffect } from 'react';
import { ShieldCheck, FileText, Lock, AlertTriangle, X, Scale, EyeOff, CreditCard } from 'lucide-react';

export type LegalModalSection = 'terms' | 'privacy';

interface TermsAndPrivacyModalProps {
  isOpen: boolean;
  initialSection?: LegalModalSection;
  onClose: () => void;
}

export const TermsAndPrivacyModal: React.FC<TermsAndPrivacyModalProps> = ({
  isOpen,
  initialSection = 'terms',
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<LegalModalSection>(initialSection);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialSection);
    }
  }, [isOpen, initialSection]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="bg-[#0F131A] border-2 border-[#263244] rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl text-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-[#1E2836] bg-[#131923] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/15 border border-[#FF6B00]/40 flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5 text-[#FF6B00]" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF6B00] block">
                LEGAL, COMPLIANCE & DRIVER DATA PROTECTION
              </span>
              <h3 className="text-lg sm:text-xl font-black font-heading uppercase text-white tracking-wide">
                Linehaul Strong Terms of Use & Privacy Policy
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#1A2230] hover:bg-[#243044] text-slate-400 hover:text-white flex items-center justify-center transition shrink-0"
            aria-label="Close legal modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Switcher Tabs */}
        <div className="px-5 sm:px-6 pt-3 pb-2 bg-[#11161F] border-b border-[#1C2533] flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`px-4 py-2 rounded-xl text-xs font-tactical font-black uppercase tracking-wider transition flex items-center gap-1.5 border ${
              activeTab === 'terms'
                ? 'bg-[#FF6B00] text-[#0A0D12] border-[#FF6B00]'
                : 'bg-[#171F2C] text-slate-300 hover:text-white border-[#263346]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Terms of Use</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`px-4 py-2 rounded-xl text-xs font-tactical font-black uppercase tracking-wider transition flex items-center gap-1.5 border ${
              activeTab === 'privacy'
                ? 'bg-[#FF6B00] text-[#0A0D12] border-[#FF6B00]'
                : 'bg-[#171F2C] text-slate-300 hover:text-white border-[#263346]'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Privacy Policy</span>
          </button>
        </div>

        {/* Scrollable Legal Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm font-tactical leading-relaxed text-slate-300">
          {activeTab === 'terms' ? (
            <div className="space-y-5">
              <div className="bg-[#141A24] border border-[#253142] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-[#FF6B00] font-mono font-bold text-xs uppercase">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>1. Educational Fitness & Wellness Only (Not Medical Advice)</span>
                </div>
                <p className="text-xs text-slate-300">
                  Linehaul Strong provides general physical fitness, strength conditioning, mobility routines, and nutritional education tailored for commercial truck drivers. Nothing within the Linehaul Strong application, workouts, checklists, or coaching communications constitutes medical advice, clinical diagnosis, physical therapy, or medical treatment. Always consult a licensed physician before starting any exercise or nutrition program, or making changes to prescribed medications or medical devices (such as CPAP therapy).
                </p>
              </div>

              <div className="bg-[#141A24] border border-[#253142] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-200 font-mono font-bold text-xs uppercase">
                  <ShieldCheck className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  <span>2. No DOT or FMCSA Affiliation & No Certification Guarantee</span>
                </div>
                <p className="text-xs text-slate-300">
                  Linehaul Strong is an independent fitness and wellness platform and is not affiliated with, endorsed by, sponsored by, or certified by the U.S. Department of Transportation (DOT), the Federal Motor Carrier Safety Administration (FMCSA), or any Certified Medical Examiner (CME). Completing workouts, turnaround plans, or checklists inside this app does not guarantee that you will pass a DOT physical examination or receive a Medical Examiner’s Certificate (MEC). Never substitute exercise or app routines for mandatory FMCSA Hours of Service (HOS) off-duty rest.
                </p>
              </div>

              <div className="bg-[#141A24] border border-[#253142] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-200 font-mono font-bold text-xs uppercase">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>3. Assumption of Risk & Rig-Side Safety</span>
                </div>
                <p className="text-xs text-slate-300">
                  Physical exercise in or around a commercial motor vehicle involves inherent risks. By using Linehaul Strong, you voluntarily assume full responsibility for your safety and confirm that you have been cleared by a licensed physician for physical activity—especially if you have a history of elevated blood pressure (≥160/100), uncontrolled blood sugar, cardiovascular symptoms, or acute spinal/disc injuries. Always park in a safe, legal staging area with tractor-trailer brakes locked before performing any routine, and maintain 3-point contact when entering or exiting your cab.
                </p>
              </div>

              <div className="bg-[#141A24] border border-[#253142] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-200 font-mono font-bold text-xs uppercase">
                  <CreditCard className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>4. Subscriptions, 14-Day Free Trial & Cancellation Terms</span>
                </div>
                <p className="text-xs text-slate-300">
                  New drivers may activate a 14-day free trial. Upon conclusion of the 14-day trial, access to premium training programs requires an active paid subscription ($15/month Driver Starter or $30/month Road Warrior Pro) or an active Carrier Fleet plan. Subscriptions renew monthly unless canceled. There are no long-term contracts, and you may cancel or modify your membership tier at any time from your account settings or by contacting support.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="bg-[#141A24] border border-[#253142] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs uppercase">
                  <EyeOff className="w-4 h-4 shrink-0" />
                  <span>1. Strict Employer & Carrier Non-Disclosure</span>
                </div>
                <p className="text-xs text-slate-300">
                  Your personal health selections, DOT Physical Pass/Fail self-assessments, flagged wellness categories, and daily check-in logs are strictly private to your personal driver vault. <strong>Linehaul Strong never shares, sells, or discloses individual driver health flags, blood pressure notes, or DOT physical self-assessment selections to your trucking carrier, employer, dispatch, or any government agency.</strong> Even if your subscription is sponsored by a Carrier Fleet discount package, fleet administrators only see aggregate participation metrics—never your personal medical flags.
                </p>
              </div>

              <div className="bg-[#141A24] border border-[#253142] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-200 font-mono font-bold text-xs uppercase">
                  <Lock className="w-4 h-4 text-[#FF6B00] shrink-0" />
                  <span>2. Health, Workout & Shift Data We Collect</span>
                </div>
                <p className="text-xs text-slate-300">
                  We store only the information necessary to operate your training account: your name/callsign, email address, membership tier, logged workout sets, daily shift check-in preferences, and optional DOT Physical Command Center checklist progress. Data is stored locally on your device for 0-bars offline functionality and synchronized over encrypted TLS connections to our secure cloud database when online.
                </p>
              </div>

              <div className="bg-[#141A24] border border-[#253142] rounded-xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-slate-200 font-mono font-bold text-xs uppercase">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>3. Payment Security & Data Deletion Rights</span>
                </div>
                <p className="text-xs text-slate-300">
                  All subscription payments are processed through PCI-DSS Level 1 compliant Square payment gateways; Linehaul Strong does not store raw credit card numbers. You may clear your local workout logbook or reset your DOT Physical assessment status at any time directly inside the app, or request complete account deletion by emailing <span className="text-white font-mono">risnerathletics@gmail.com</span>.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t border-[#1E2836] bg-[#131923] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <p className="text-[11px] font-mono text-slate-400">
            Last Updated: November 2026 • Linehaul Strong Fitness & Wellness
          </p>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#FF8526] text-[#0A0D12] font-tactical font-black text-xs uppercase tracking-wider transition"
          >
            Close & Return
          </button>
        </div>
      </div>
    </div>
  );
};
