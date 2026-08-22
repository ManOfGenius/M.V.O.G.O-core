import React from 'react';
import { ShieldCheck, Sparkles, Activity, Award, Bell, Download, Info } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../utils/translations';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenRadar: () => void;
  onOpenAbout: () => void;
  onExport: () => void;
  hasData: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onLanguageChange,
  onOpenRadar,
  onOpenAbout,
  onExport,
  hasData,
}) => {
  const t = translations[lang];

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-40 px-4 lg:px-6 py-2.5 shadow-xs">
      {/* Top Banner with Badges & Citations */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2 border-b border-slate-100 pb-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-indigo-50 border border-indigo-200/80 rounded-md text-indigo-700 text-xs font-mono font-semibold">
            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
            <span>M.V.O.G.O. CORE v5.1</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 border border-slate-200 rounded-md text-slate-700 text-xs">
            <Award className="w-3.5 h-3.5 text-indigo-600" />
            <span className="font-medium">{t.fellowshipBadge}</span>
          </div>
        </div>

        {/* Institution & Creator Citation */}
        <div className="hidden md:flex items-center gap-2 text-xs text-slate-600">
          <span className="text-slate-900 font-semibold">{t.director}</span>
          <span className="text-slate-300">•</span>
          <span className="text-indigo-600 font-medium">KIU • ISPL • L'OT ENTREPRISE</span>
        </div>

        {/* Quick Utility Actions */}
        <div className="flex items-center gap-1.5">
          {/* Language Selector */}
          <div className="flex items-center bg-slate-100 border border-slate-200 rounded-lg p-0.5">
            <button
              onClick={() => onLanguageChange('fr')}
              className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all ${
                lang === 'fr'
                  ? 'bg-white text-indigo-700 shadow-xs border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🇫🇷 FR
            </button>
            <button
              onClick={() => onLanguageChange('en')}
              className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all ${
                lang === 'en'
                  ? 'bg-white text-indigo-700 shadow-xs border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🇬🇧 EN
            </button>
          </div>

          {/* Active Watch Radar */}
          <button
            onClick={onOpenRadar}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-300 rounded-lg text-xs font-medium text-slate-700 hover:text-indigo-600 transition-all shadow-xs"
          >
            <Bell className="w-3.5 h-3.5 text-indigo-600 animate-bounce" />
            <span className="hidden sm:inline">{t.activeWatch}</span>
          </button>

          {/* About / Info */}
          <button
            onClick={onOpenAbout}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 hover:border-indigo-300 rounded-lg text-xs font-medium text-slate-700 hover:text-indigo-600 transition-all shadow-xs"
          >
            <Info className="w-3.5 h-3.5 text-indigo-600" />
            <span className="hidden sm:inline">{t.about}</span>
          </button>

          {/* Export Button */}
          {hasData && (
            <button
              onClick={onExport}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg text-xs font-semibold text-indigo-700 transition-all shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden sm:inline">{t.exportData}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Brand Title Strip */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg md:text-xl font-bold tracking-tight text-slate-900">
                M.V.O.G.O. <span className="text-xs font-extrabold text-indigo-600 align-super">v5.1</span>
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                {t.livingReviewTag}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Real-time Subtitle & Dual-AI status */}
        <div className="flex items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-amber-50/80 border border-amber-200/80 rounded-md text-amber-800 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Dual-Agent Gemini IA</span>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50/80 border border-emerald-200/80 rounded-md text-emerald-800 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>PRISMA 2020 Compliant</span>
          </div>
        </div>
      </div>
    </header>
  );
};

