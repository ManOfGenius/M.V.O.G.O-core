import React from 'react';
import { Language } from '../types';
import { translations } from '../utils/translations';
import { Award, BookOpen, Building2, CheckCircle2, Globe, Shield, Sparkles, User, X } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, lang }) => {
  const t = translations[lang];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-5 space-y-4 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>M.V.O.G.O. Core Framework</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">
                  v5.1
                </span>
              </h3>
              <p className="text-[11px] text-slate-500">
                Monitoring. Variability. to Objectify. Governance. Outcomes.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Fellowship Context Highlight */}
        <div className="p-3 bg-indigo-50/70 border border-indigo-200 rounded-lg space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-900">
            <Award className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>Google Africa Applied AI Lab Application</span>
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            {lang === 'fr'
              ? "Ce projet est officiellement soumis dans le cadre du fellowship Google Africa Applied AI Lab. Il démontre l'application souveraine de l'Intelligence Artificielle générative (Gemini) combinée à la rigueur biostatistique (DerSimonian-Laird) pour combler le déficit de surveillance épidémiologique en Afrique."
              : "This project is officially submitted for the Google Africa Applied AI Lab Fellowship. It demonstrates sovereign application of Generative AI (Gemini) combined with biostatistical rigor (DerSimonian-Laird) to bridge epidemiological surveillance gaps across Africa."}
          </p>
        </div>

        {/* Lead Researcher & Institutional Credentials */}
        <div className="space-y-2 text-xs">
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5">
            <User className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-slate-500 block text-[10px]">
                {lang === 'fr' ? 'Auteur & Chercheur Principal' : 'Author & Principal Investigator'}
              </span>
              <span className="text-slate-900 font-bold text-xs">
                Dr. Mvogo Eloundou Guy Dieudonné
              </span>
              <span className="text-indigo-700 block text-[11px]">
                {t.directorTitle} • Contact: mvogoeloundouguydieu@gmail.com
              </span>
            </div>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5">
            <Building2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div className="space-y-1 w-full">
              <span className="text-slate-500 block text-[10px]">
                {lang === 'fr' ? 'Institutions Affiliées & Partenaires de Recherche' : 'Affiliated Institutions & Research Partners'}
              </span>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-900 font-semibold text-xs">
                    Kesmonds International University (KIU)
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">KRI & IQ Research</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/60 pt-1">
                  <span className="text-indigo-900 font-semibold text-xs">
                    Institut des Sciences Psycho-Légales
                  </span>
                  <span className="text-[10px] text-indigo-700 bg-indigo-50 px-1.5 py-0.2 rounded font-mono">ISPL</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/60 pt-1">
                  <span className="text-slate-900 font-semibold text-xs">
                    L'OT ENTREPRISE
                  </span>
                  <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded font-mono">Partenaire</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="space-y-1.5 pt-1 border-t border-slate-100 text-xs">
          <div className="text-slate-600 font-semibold mb-1 flex items-center gap-1.5 text-[11px]">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <span>{lang === 'fr' ? 'Piliers Méthodologiques' : 'Methodological Pillars'}</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Standard PRISMA 2020</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Modèle DerSimonian-Laird</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Double-Agent IA Gemini</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Flux Vivant (Living Review)</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
          >
            {lang === 'fr' ? 'Fermer' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
