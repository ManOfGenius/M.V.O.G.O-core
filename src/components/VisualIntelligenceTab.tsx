import React from 'react';
import { MetaAnalysisResult, ExtractedFinding, Language } from '../types';
import { translations } from '../utils/translations';
import { ForestPlot } from './ForestPlot';
import {
  Percent,
  Layers,
  Users,
  Activity,
  GitBranch,
} from 'lucide-react';

interface VisualIntelligenceTabProps {
  meta: MetaAnalysisResult | null;
  findings: ExtractedFinding[];
  lang: Language;
}

export const VisualIntelligenceTab: React.FC<VisualIntelligenceTabProps> = ({
  meta,
  findings,
  lang,
}) => {
  const t = translations[lang];

  if (!meta || meta.studies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-10 bg-white border border-slate-200 rounded-xl text-center space-y-3 shadow-xs">
        <Activity className="w-10 h-10 text-indigo-600 opacity-70 animate-pulse" />
        <h3 className="text-base font-bold text-slate-800">
          {lang === 'fr' ? 'Prêt pour le Déploiement' : 'Ready for Protocol Deployment'}
        </h3>
        <p className="text-xs text-slate-500 max-w-md">
          {lang === 'fr'
            ? "Configurez vos paramètres épidémiologiques dans la barre latérale et cliquez sur 'DÉPLOYER LE PROTOCOLE' pour lancer l'ingestion et la synthèse."
            : "Configure your epidemiological parameters in the sidebar and click 'DEPLOY PROTOCOL' to initiate ingestion and synthesis."}
        </p>
      </div>
    );
  }

  const { pooledP, ciLower, ciUpper, iSquared, totalN, qStat, tauSquared, studies } = meta;

  return (
    <div className="space-y-4">
      {/* 4 Top KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Metric 1: Pooled Prevalence */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600" />
          <div className="flex items-center justify-between text-slate-500 mb-1.5 pl-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">{t.metricPooledPrev}</span>
            <Percent className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="flex items-baseline gap-2 pl-1">
            <span className="text-2xl font-bold font-mono text-slate-900 tracking-tight">
              {(pooledP * 100).toFixed(1)}%
            </span>
          </div>
          <p className="text-[11px] text-indigo-700 font-mono font-medium mt-1 pl-1">
            IC 95%: [{(ciLower * 100).toFixed(1)}% - {(ciUpper * 100).toFixed(1)}%]
          </p>
        </div>

        {/* Metric 2: Heterogeneity I² */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-600" />
          <div className="flex items-center justify-between text-slate-500 mb-1.5 pl-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">{t.metricHeterogeneity}</span>
            <GitBranch className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex items-baseline gap-2 pl-1">
            <span className="text-2xl font-bold font-mono text-slate-900 tracking-tight">
              {iSquared.toFixed(1)}%
            </span>
          </div>
          <p className="text-[11px] text-blue-700 font-mono font-medium mt-1 pl-1">
            Q = {qStat.toFixed(2)} (Tau² = {tauSquared.toFixed(4)})
          </p>
        </div>

        {/* Metric 3: Validated Cohorts */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-600" />
          <div className="flex items-center justify-between text-slate-500 mb-1.5 pl-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">{t.metricValidatedCohorts}</span>
            <Layers className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex items-baseline gap-1.5 pl-1">
            <span className="text-2xl font-bold font-mono text-slate-900 tracking-tight">
              {studies.length}
            </span>
            <span className="text-xs text-emerald-700 font-medium">
              {lang === 'fr' ? 'incluses' : 'included'}
            </span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono mt-1 pl-1">
            {findings.length} {lang === 'fr' ? 'couples extraits' : 'extracted couples'}
          </p>
        </div>

        {/* Metric 4: Cumulative Patients/Isolates */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-violet-600" />
          <div className="flex items-center justify-between text-slate-500 mb-1.5 pl-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700">{t.metricTotalN}</span>
            <Users className="w-4 h-4 text-violet-600" />
          </div>
          <div className="flex items-baseline gap-2 pl-1">
            <span className="text-2xl font-bold font-mono text-slate-900 tracking-tight">
              {totalN.toLocaleString()}
            </span>
          </div>
          <p className="text-[11px] text-violet-700 font-medium mt-1 pl-1">
            {lang === 'fr' ? 'Échantillons cliniques totaux' : 'Clinical sample count'}
          </p>
        </div>
      </div>

      {/* Main Forest Plot Section */}
      <ForestPlot meta={meta} lang={lang} />
    </div>
  );
};

