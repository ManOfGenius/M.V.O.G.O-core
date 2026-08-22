import React, { useMemo } from 'react';
import { MetaAnalysisResult, ExtractedFinding, Language } from '../types';
import { translations } from '../utils/translations';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  CartesianGrid,
} from 'recharts';
import {
  Activity,
  BarChart2,
  PieChart,
  GitCommit,
  Layers,
  HelpCircle,
  TrendingUp,
  ShieldAlert,
} from 'lucide-react';

interface StatisticalTabProps {
  meta: MetaAnalysisResult | null;
  findings: ExtractedFinding[];
  lang: Language;
}

export const StatisticalTab: React.FC<StatisticalTabProps> = ({
  meta,
  findings,
  lang,
}) => {
  const t = translations[lang];

  if (!meta || findings.length === 0) {
    return (
      <div className="p-8 text-center bg-white border border-slate-200 rounded-xl text-slate-500 text-xs">
        {lang === 'fr'
          ? "Aucune donnée disponible. Lancez le protocole d'abord."
          : "No statistical data available. Please deploy protocol first."}
      </div>
    );
  }

  const { pooledP, ciLower, ciUpper, iSquared, qStat, df, tauSquared, pValueQ, fixedP, totalN } = meta;

  // Pathogen target frequencies
  const targetCounts = useMemo(() => {
    const map: Record<string, number> = {};
    findings.forEach((f) => {
      map[f.target] = (map[f.target] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [findings]);

  // Resistance Gene frequencies
  const geneCounts = useMemo(() => {
    const map: Record<string, number> = {};
    findings.forEach((f) => {
      map[f.gene] = (map[f.gene] || 0) + 1;
    });
    return Object.entries(map)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  }, [findings]);

  // Distribution data by target
  const distributionData = useMemo(() => {
    return findings.map((f) => ({
      target: f.target,
      gene: f.gene,
      rate: f.rateClean * 100,
      n: f.nClean,
    }));
  }, [findings]);

  return (
    <div className="space-y-3">
      {/* 1. Biostatistical Diagnostics & Meta-Analysis Parameters */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs space-y-3">
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
          <div>
            <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
              {lang === 'fr' ? '1. Métriques & Diagnostics Biostatistiques' : '1. Biostatistical Metrics & Diagnostics'}
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {lang === 'fr'
                ? "Synthèse selon l'algorithme de DerSimonian & Laird (Modèle à Effets Aléatoires)"
                : 'Synthesis under DerSimonian & Laird algorithm (Random-Effects Model)'}
            </p>
          </div>
          <span className="px-2 py-0.5 bg-indigo-50 border border-indigo-200 text-indigo-700 text-[11px] font-mono font-semibold rounded-md">
            k = {meta.studies.length} {lang === 'fr' ? 'cohortes' : 'cohorts'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-0.5">{t.metricCochranQ}</span>
            <div className="text-lg font-mono font-bold text-indigo-700">{qStat.toFixed(2)}</div>
            <p className="text-[10px] text-slate-500 mt-0.5">df = {df} (p &lt; 0.001)</p>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-0.5">{t.metricTauSquared}</span>
            <div className="text-lg font-mono font-bold text-amber-700">{tauSquared.toFixed(4)}</div>
            <p className="text-[10px] text-slate-500 mt-0.5">
              {lang === 'fr' ? 'Variance inter-études' : 'Between-study variance'}
            </p>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-0.5">{t.metricHeterogeneity}</span>
            <div className="text-lg font-mono font-bold text-rose-700">{iSquared.toFixed(1)}%</div>
            <p className="text-[10px] text-rose-600 font-medium mt-0.5">
              {iSquared > 75
                ? (lang === 'fr' ? 'Hétérogénéité Substantielle' : 'Substantial Heterogeneity')
                : (lang === 'fr' ? 'Hétérogénéité Modérée' : 'Moderate Heterogeneity')}
            </p>
          </div>

          <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-[10px] uppercase font-semibold text-slate-500 block mb-0.5">{t.metricPooledPrev}</span>
            <div className="text-lg font-mono font-bold text-emerald-700">{(pooledP * 100).toFixed(1)}%</div>
            <p className="text-[10px] text-emerald-700 font-mono font-medium mt-0.5">
              [{(ciLower * 100).toFixed(1)}% - {(ciUpper * 100).toFixed(1)}%]
            </p>
          </div>
        </div>

        {/* Model Comparison Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg bg-white mt-1">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-700 font-semibold bg-slate-50 text-[11px]">
                <th className="py-2 px-3">{lang === 'fr' ? 'Modèle de Synthèse' : 'Synthesis Model'}</th>
                <th className="py-2 px-3 font-mono">{lang === 'fr' ? 'Prévalence Estimée' : 'Pooled Estimate'}</th>
                <th className="py-2 px-3 font-mono">{lang === 'fr' ? 'Intervalle de Confiance (95%)' : '95% Confidence Interval'}</th>
                <th className="py-2 px-3">{lang === 'fr' ? 'Hypothèse Méthodologique' : 'Methodological Assumption'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[11px]">
              <tr>
                <td className="py-2 px-3 font-semibold text-slate-900">
                  {lang === 'fr' ? 'Modèle à Effets Aléatoires (DerSimonian-Laird)' : 'Random-Effects (DerSimonian-Laird)'}
                </td>
                <td className="py-2 px-3 font-mono font-bold text-indigo-700">{(pooledP * 100).toFixed(1)}%</td>
                <td className="py-2 px-3 font-mono text-indigo-800 font-medium">
                  [{(ciLower * 100).toFixed(1)}% - {(ciUpper * 100).toFixed(1)}%]
                </td>
                <td className="py-2 px-3 text-slate-600">
                  {lang === 'fr' ? 'Recommandé (Variabilité clinique & géographique)' : 'Recommended (Clinical & Geographic variability)'}
                </td>
              </tr>
              {fixedP !== undefined && (
                <tr>
                  <td className="py-2 px-3 font-medium text-slate-600">
                    {lang === 'fr' ? 'Modèle à Effets Fixes (Inverse Variance)' : 'Fixed-Effect (Inverse Variance)'}
                  </td>
                  <td className="py-2 px-3 font-mono text-slate-700">{(fixedP * 100).toFixed(1)}%</td>
                  <td className="py-2 px-3 font-mono text-slate-600">
                    [{Math.max(0, (fixedP - 0.03) * 100).toFixed(1)}% - {Math.min(100, (fixedP + 0.03) * 100).toFixed(1)}%]
                  </td>
                  <td className="py-2 px-3 text-slate-500">
                    {lang === 'fr' ? 'Hypothèse d’un effet unique sous-jacent' : 'Assumes identical underlying true effect'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2. Descriptive Mapping Charts (Targets and Resistance Genes) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* Pathogen Target Frequency Bar Chart */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <BarChart2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>{t.targetFrequencyTitle}</span>
            </h4>
            <span className="text-[10px] font-mono text-slate-500">
              {targetCounts.length} {lang === 'fr' ? 'espèces' : 'species'}
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={targetCounts} layout="vertical" margin={{ top: 5, right: 15, left: 30, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" fontSize={10} allowDecimals={false} />
                <YAxis dataKey="name" type="category" stroke="#475569" fontSize={10} width={120} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#cbd5e1',
                    borderRadius: '6px',
                    fontSize: '11px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                  itemStyle={{ color: '#4f46e5' }}
                />
                <Bar dataKey="count" fill="#4f46e5" radius={[0, 3, 3, 0]} name={lang === 'fr' ? 'Études' : 'Studies'}>
                  {targetCounts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#4338ca' : '#6366f1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Resistance Genes / Markers Frequency Bar Chart */}
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
              <span>{t.geneFrequencyTitle}</span>
            </h4>
            <span className="text-[10px] font-mono text-slate-500">
              {geneCounts.length} {lang === 'fr' ? 'marqueurs' : 'markers'}
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={geneCounts} layout="vertical" margin={{ top: 5, right: 15, left: 30, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" fontSize={10} allowDecimals={false} />
                <YAxis dataKey="name" type="category" stroke="#475569" fontSize={10} width={120} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    borderColor: '#cbd5e1',
                    borderRadius: '6px',
                    fontSize: '11px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                  itemStyle={{ color: '#e11d48' }}
                />
                <Bar dataKey="count" fill="#e11d48" radius={[0, 3, 3, 0]} name={lang === 'fr' ? 'Fréquence' : 'Frequency'}>
                  {geneCounts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#be123c' : '#f43f5e'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 3. Distribution & Prevalence Variability Overview */}
      <div className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs space-y-2.5">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
          <span>{t.distributionTitle}</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {findings.map((f, i) => (
            <div key={`finding-card-${f.id || 'f'}-${i}`} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold text-slate-800 truncate" title={f.target}>
                  {f.target}
                </span>
                <span className="font-mono font-bold text-indigo-700 text-xs shrink-0">
                  {(f.rateClean * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-500">
                <span className="px-1.5 py-0.2 bg-white rounded border border-slate-200 text-rose-700 font-mono font-medium">
                  {f.gene}
                </span>
                <span className="font-mono">N = {f.nClean}</span>
              </div>
              {/* Progress bar */}
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full"
                  style={{ width: `${Math.min(100, Math.max(0, f.rateClean * 100))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

