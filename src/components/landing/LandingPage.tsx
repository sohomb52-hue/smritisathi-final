import React, { useState } from 'react';
import type { UserProfile } from '../../types';
import { LANDING_COPY } from './landingCopy';
import { HalftoneBirdHero } from './HalftoneBirdHero';
import { signInWithGoogle } from '../../firebase';
import { storeService } from '../../services/storeService';
import {
  ArrowRight,
  Brain,
  Heart,
  LogIn,
  Radar,
  Shield,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

interface LandingPageProps {
  user: UserProfile | null;
  onNavigateTab: (tab: string) => void;
  onOpenLegalModal: (type: 'privacy' | 'terms' | 'contact') => void;
}

const PORTAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  games: Brain,
  carecompass: Radar,
  caregiver: UserCheck,
};

export const LandingPage: React.FC<LandingPageProps> = ({
  user,
  onNavigateTab,
  onOpenLegalModal,
}) => {
  const [signingIn, setSigningIn] = useState(false);

  const handleSignInClick = async () => {
    if (user?.isGoogleLinked) {
      onNavigateTab('dashboard');
      return;
    }
    setSigningIn(true);
    try {
      const res = await signInWithGoogle();
      if (res.success && res.googleUser) {
        storeService.setAuthenticatedSession(res.googleUser);
      }
      if (res.success) {
        onNavigateTab('dashboard');
      }
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="smriti-landing relative min-h-[100dvh] lg:h-[100dvh] lg:overflow-hidden flex flex-col justify-between">
      {/* Skip to Main Content */}
      <a
        href="#landing-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#002045] focus:text-white focus:px-4 focus:py-2.5 focus:rounded-xl focus:text-sm focus:font-bold focus:border-2 focus:border-[#FF6321]"
      >
        Skip to content
      </a>

      {/* Full-bleed Bird Background with Interactive Halftone Lens */}
      <HalftoneBirdHero />

      {/* Compact Top Bar */}
      <header className="relative z-10 w-full">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-[#FF6321] flex items-center justify-center shadow-md">
              <Heart className="w-5 h-5 text-white fill-current" />
            </div>
            <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white">
              {LANDING_COPY.brand}
            </span>
          </div>

          <nav
            aria-label="Quick portal navigation"
            className="hidden md:flex items-center gap-6 text-sm font-bold text-sky-100/90"
          >
            <button
              type="button"
              onClick={() => onNavigateTab('saathi-chat')}
              className="hover:text-[#F8BC4B] transition-colors cursor-pointer whitespace-nowrap"
            >
              Saathi AI
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('carecompass')}
              className="hover:text-[#F8BC4B] transition-colors cursor-pointer whitespace-nowrap"
            >
              CareCompass
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('caregiver')}
              className="hover:text-[#F8BC4B] transition-colors cursor-pointer whitespace-nowrap"
            >
              Caregiver Portal
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleSignInClick}
              disabled={signingIn}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors min-h-[40px] inline-flex items-center gap-1.5 backdrop-blur-xs cursor-pointer whitespace-nowrap"
            >
              <LogIn className="w-3.5 h-3.5 text-[#F8BC4B]" />
              <span>
                {user?.isGoogleLinked
                  ? user.name.split(' ')[0]
                  : signingIn
                  ? 'Signing in...'
                  : 'Sign In'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('dashboard')}
              className="px-4 py-2 rounded-xl bg-[#FF6321] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-extrabold shadow-md transition-colors min-h-[40px] cursor-pointer whitespace-nowrap"
            >
              Open App
            </button>
          </div>
        </div>
      </header>

      {/* Single-Screen Center Hero */}
      <main
        id="landing-main"
        className="relative z-10 flex-1 flex items-center w-full py-6 sm:py-8"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 w-full">
          <div className="max-w-2xl space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs sm:text-sm font-bold text-emerald-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{LANDING_COPY.statusBadge}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight text-white">
              {LANDING_COPY.headlineLead}{' '}
              <span className="text-[#F8BC4B]">
                {LANDING_COPY.headlineHighlight}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-sky-100/90 leading-relaxed max-w-xl font-normal">
              {LANDING_COPY.lead}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('dashboard')}
                className="px-6 py-3.5 rounded-2xl bg-[#FF6321] hover:bg-[#EA580C] active:scale-98 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-orange-950/30 transition-all min-h-[50px] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>{LANDING_COPY.primaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('saathi-chat')}
                className="px-5 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-sm sm:text-base backdrop-blur-xs active:scale-98 transition-all min-h-[50px] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Heart className="w-4 h-4 text-[#F8BC4B]" />
                <span>{LANDING_COPY.secondaryCta}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateTab('patient-mode')}
                className="px-5 py-3.5 rounded-2xl bg-[#F8BC4B] hover:bg-[#f2ae32] text-[#002045] font-extrabold text-sm sm:text-base active:scale-98 transition-all min-h-[50px] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <Shield className="w-4 h-4" />
                <span>{LANDING_COPY.elderCta}</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Quick-Launch Cards & Slim Footer */}
      <footer className="relative z-10 w-full pb-4 sm:pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {LANDING_COPY.quickPortals.map((item) => {
              const IconComp = PORTAL_ICONS[item.tab] || Brain;
              return (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => onNavigateTab(item.tab)}
                  className="group text-left p-3.5 sm:p-4 rounded-2xl bg-[#002045]/65 hover:bg-[#092954]/85 border border-white/15 hover:border-[#F8BC4B]/60 backdrop-blur-md transition-all flex items-center gap-3.5 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/10 text-[#F8BC4B] flex items-center justify-center shrink-0 group-hover:bg-[#FF6321] group-hover:text-white transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-extrabold text-white truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-sky-100/75 truncate">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-sky-200/70 group-hover:text-[#F8BC4B] group-hover:translate-x-0.5 transition-all shrink-0" />
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs text-sky-100/70">
            <p>
              SmritiSaathi Cognitive Health Labs · Elder Helpline{' '}
              <a href="tel:14567" className="text-white font-bold underline">
                14567
              </a>{' '}
              · Emergency{' '}
              <a href="tel:112" className="text-white font-bold underline">
                112
              </a>
            </p>
            <div className="flex items-center gap-4 font-bold">
              <button
                type="button"
                onClick={() => onOpenLegalModal('privacy')}
                className="hover:text-[#F8BC4B] transition-colors cursor-pointer"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalModal('terms')}
                className="hover:text-[#F8BC4B] transition-colors cursor-pointer"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={() => onOpenLegalModal('contact')}
                className="hover:text-[#F8BC4B] transition-colors cursor-pointer"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
