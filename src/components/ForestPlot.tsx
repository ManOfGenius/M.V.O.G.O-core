import React, { useState, useMemo } from 'react';
import { MetaAnalysisResult, Language } from '../types';
import { translations } from '../utils/translations';
import { Filter, Search, Download, HelpCircle } from 'lucide-react';

interface ForestPlotProps {
  meta: MetaAnalysisResult;
  lang: Language;
}

export const ForestPlot: React.FC<ForestPlotProps> = ({ meta, lang }) => {
  const t = translations[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTarget, setSelectedTarget] = useState<string>('ALL');

  const { studies, pooledP, ciLower, ciUpper, iSquared, qStat, tauSquared, totalN } = meta;

  // Filter studies if search or target is active
  const filteredStudies = useMemo(() => {
    return studies.filter((s) => {
      const matchSearch =
        searchTerm === '' ||
        s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.gene.toLowerCase().includes(searchTerm.toLowerCase());

      const matchTarget = selectedTarget === 'ALL' || s.target === selectedTarget;

      return matchSearch && matchTarget;
    });
  }, [studies, searchTerm, selectedTarget]);

  // Unique Targets for filter pill buttons
  const uniqueTargets = useMemo(() => {
    const set = new Set<string>();
    studies.forEach((s) => set.add(s.target));
    return Array.from(set);
  }, [studies]);

  // SVG Dimensions & Scales
  const width = 880;
  const rowHeight = 36;
  const headerHeight = 44;
  const footerHeight = 65;
  const totalRows = filteredStudies.length;
  const height = headerHeight + totalRows * rowHeight + footerHeight;

  const leftMargin = 300; // Text labels area
  const rightMargin = 220; // Quantitative stats column
  const plotWidth = width - leftMargin - rightMargin;

  // Scale: 0 to 1 -> leftMargin to leftMargin + plotWidth
  const scaleX = (val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    return leftMargin + clamped * plotWidth;
  };

  // Compute weight percentage for display
  const totalRandomWeight = useMemo(() => {
    return filteredStudies.reduce((acc, s) => acc + (s.weightRandom || 1), 0) || 1;
  }, [filteredStudies]);

  // SVG Export handler
  const handleExportSvg = () => {
    const svgEl = document.getElementById('forest-plot-svg');
    if (!svgEl) return;
    const svgData = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MVOGO_ForestPlot_DerSimonianLaird_${Date.now()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
            {t.forestPlotTitle}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {lang === 'fr'
              ? "Pondération proportionnelle à l'inverse de la variance (DerSimonian & Laird)"
              : "Random-effects pooling with inverse variance weighting (DerSimonian & Laird)"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Quick Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang === 'fr' ? 'Filtrer gène, microbe...' : 'Filter gene, target...'}
              className="bg-slate-50 border border-slate-300 rounded-lg pl-8 pr-2.5 py-1 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 w-44"
            />
          </div>

          {/* Export SVG */}
          <button
            onClick={handleExportSvg}
            className="flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 text-indigo-700 rounded-lg text-xs font-semibold transition-colors shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>SVG</span>
          </button>
        </div>
      </div>

      {/* Target Category Pills */}
      {uniqueTargets.length > 1 && (
        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          <span className="text-[11px] font-semibold text-slate-500 mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3 text-indigo-600" />
            {lang === 'fr' ? 'Microbes :' : 'Targets:'}
          </span>
          <button
            onClick={() => setSelectedTarget('ALL')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
              selectedTarget === 'ALL'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
            }`}
          >
            {lang === 'fr' ? 'Tous' : 'All'} ({studies.length})
          </button>
          {uniqueTargets.map((tgt) => (
            <button
              key={tgt}
              onClick={() => setSelectedTarget(tgt)}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                selectedTarget === tgt
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {tgt}
            </button>
          ))}
        </div>
      )}

      {/* SVG Canvas Container */}
      <div className="overflow-x-auto w-full border border-slate-200 rounded-lg bg-slate-50/50 p-2">
        <svg
          id="forest-plot-svg"
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[760px] select-none font-sans"
        >
          {/* Background Grid & Axis Lines */}
          <g className="grid-lines">
            {[0, 0.25, 0.5, 0.75, 1.0].map((tick) => {
              const xPos = scaleX(tick);
              return (
                <g key={tick}>
                  <line
                    x1={xPos}
                    y1={headerHeight - 8}
                    x2={xPos}
                    y2={height - footerHeight + 8}
                    stroke="#cbd5e1"
                    strokeWidth="1"
                    strokeDasharray={tick === 0 || tick === 1 ? 'none' : '3,3'}
                  />
                  {/* Top axis text */}
                  <text
                    x={xPos}
                    y={headerHeight - 16}
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {(tick * 100).toFixed(0)}%
                  </text>
                  {/* Bottom axis text */}
                  <text
                    x={xPos}
                    y={height - footerHeight + 24}
                    textAnchor="middle"
                    fill="#475569"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {(tick * 100).toFixed(0)}%
                  </text>
                </g>
              );
            })}

            {/* Pooled Effect Vertical Dashed Reference Line */}
            <line
              x1={scaleX(pooledP)}
              y1={headerHeight - 8}
              x2={scaleX(pooledP)}
              y2={height - footerHeight + 12}
              stroke="#ef4444"
              strokeWidth="1.5"
              strokeDasharray="4,4"
              opacity="0.9"
            />
          </g>

          {/* Table Headers */}
          <g className="headers font-medium">
            <text x="12" y="20" fill="#1e293b" fontSize="11" fontWeight="700" textAnchor="start">
              {lang === 'fr' ? 'ÉTUDE / CIBLE PATHOGÈNE' : 'STUDY / PATHOGEN TARGET'}
            </text>
            <text
              x={leftMargin + plotWidth / 2}
              y="20"
              fill="#1e293b"
              fontSize="11"
              fontWeight="700"
              textAnchor="middle"
            >
              {lang === 'fr' ? 'PRÉVALENCE (%) & INTERVALLE DE CONFIANCE (95%)' : 'PREVALENCE (%) & 95% CONFIDENCE INTERVAL'}
            </text>
            <text
              x={width - 15}
              y="20"
              fill="#1e293b"
              fontSize="11"
              fontWeight="700"
              textAnchor="end"
            >
              {lang === 'fr' ? 'POIDS (%) | TAUX [IC 95%]' : 'WEIGHT (%) | RATE [95% CI]'}
            </text>
            <line x1="10" y1="30" x2={width - 10} y2="30" stroke="#cbd5e1" strokeWidth="1" />
          </g>

          {/* Individual Study Rows */}
          {filteredStudies.map((study, idx) => {
            const yPos = headerHeight + idx * rowHeight + rowHeight / 2;
            const xPoint = scaleX(study.p);
            const xCiLower = scaleX(study.ciLower);
            const xCiUpper = scaleX(study.ciUpper);

            // Weight calculation & square size
            const weightPercent = ((study.weightRandom || 1) / totalRandomWeight) * 100;
            const squareSize = Math.max(6, Math.min(14, Math.sqrt(weightPercent) * 3.2));

            return (
              <g
                key={study.id + idx}
                className="study-row group cursor-pointer"
              >
                {/* Alternate Row Shading */}
                {idx % 2 === 0 && (
                  <rect
                    x="8"
                    y={headerHeight + idx * rowHeight}
                    width={width - 16}
                    height={rowHeight}
                    fill="#ffffff"
                    opacity="0.9"
                    rx="3"
                  />
                )}

                {/* Left Label: ID + Target + Gene + N */}
                <text
                  x="14"
                  y={yPos - 2}
                  fill="#0f172a"
                  fontSize="11"
                  fontWeight="600"
                  textAnchor="start"
                >
                  {study.id}
                  <tspan fill="#4338ca" fontWeight="bold">
                    {' '}
                    ({study.target})
                  </tspan>
                </text>
                <text
                  x="14"
                  y={yPos + 11}
                  fill="#64748b"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="start"
                >
                  {study.gene} • N={study.n}
                </text>

                {/* CI Horizontal Whisker Line */}
                <line
                  x1={xCiLower}
                  y1={yPos}
                  x2={xCiUpper}
                  y2={yPos}
                  stroke="#2563eb"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* CI Left/Right End Caps */}
                <line
                  x1={xCiLower}
                  y1={yPos - 3.5}
                  x2={xCiLower}
                  y2={yPos + 3.5}
                  stroke="#2563eb"
                  strokeWidth="1.5"
                />
                <line
                  x1={xCiUpper}
                  y1={yPos - 3.5}
                  x2={xCiUpper}
                  y2={yPos + 3.5}
                  stroke="#2563eb"
                  strokeWidth="1.5"
                />

                {/* Point Estimate Square (Sized by Weight) */}
                <rect
                  x={xPoint - squareSize / 2}
                  y={yPos - squareSize / 2}
                  width={squareSize}
                  height={squareSize}
                  fill="#4f46e5"
                  stroke="#3730a3"
                  strokeWidth="1"
                  rx="1"
                />

                {/* Right Statistics: Weight % | Rate [CI] */}
                <text
                  x={width - 15}
                  y={yPos + 4}
                  fill="#0f172a"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="end"
                >
                  <tspan fill="#4338ca" fontWeight="700">
                    {weightPercent.toFixed(1)}%
                  </tspan>
                  <tspan fill="#94a3b8"> | </tspan>
                  {(study.p * 100).toFixed(1)}% [{(study.ciLower * 100).toFixed(1)}% -{' '}
                  {(study.ciUpper * 100).toFixed(1)}%]
                </text>
              </g>
            );
          })}

          {/* Divider Before Summary */}
          <line
            x1="10"
            y1={height - footerHeight + 4}
            x2={width - 10}
            y2={height - footerHeight + 4}
            stroke="#94a3b8"
            strokeWidth="1.5"
          />

          {/* DerSimonian-Laird Pooled Diamond Summary */}
          {(() => {
            const diamondY = height - footerHeight + 32;
            const diamondHalfHeight = 8;
            const xPool = scaleX(pooledP);
            const xCiL = scaleX(ciLower);
            const xCiU = scaleX(ciUpper);

            const diamondPath = `M ${xCiL} ${diamondY} L ${xPool} ${diamondY - diamondHalfHeight} L ${xCiU} ${diamondY} L ${xPool} ${diamondY + diamondHalfHeight} Z`;

            return (
              <g className="summary-diamond">
                {/* Summary Label */}
                <text
                  x="14"
                  y={diamondY - 2}
                  fill="#b91c1c"
                  fontSize="11.5"
                  fontWeight="bold"
                  textAnchor="start"
                >
                  {lang === 'fr' ? 'EFFET MÉDIAN GLOBAL (Pooled)' : 'GLOBAL POOLED EFFECT (Pooled)'}
                </text>
                <text
                  x="14"
                  y={diamondY + 11}
                  fill="#64748b"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="start"
                >
                  Modèle DerSimonian-Laird • k={filteredStudies.length} cohortes • N={totalN}
                </text>

                {/* Red Diamond */}
                <path
                  d={diamondPath}
                  fill="rgba(239, 68, 68, 0.9)"
                  stroke="#dc2626"
                  strokeWidth="1.5"
                />

                {/* Right Statistics Summary */}
                <text
                  x={width - 15}
                  y={diamondY + 4}
                  fill="#b91c1c"
                  fontSize="11"
                  fontWeight="bold"
                  fontFamily="JetBrains Mono, monospace"
                  textAnchor="end"
                >
                  100.0% | {(pooledP * 100).toFixed(1)}% [{(ciLower * 100).toFixed(1)}% -{' '}
                  {(ciUpper * 100).toFixed(1)}%]
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Forest Plot Diagnostics Footer Footnote */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-slate-700">
        <div className="flex items-center gap-4">
          <div>
            <span className="text-slate-500 mr-1">Hétérogénéité (I²):</span>
            <span className="font-mono font-bold text-indigo-700">{iSquared.toFixed(1)}%</span>
          </div>
          <div>
            <span className="text-slate-500 mr-1">Statistique Q:</span>
            <span className="font-mono font-bold text-indigo-700">{qStat.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-slate-500 mr-1">Variance (Tau²):</span>
            <span className="font-mono font-bold text-indigo-700">{tauSquared.toFixed(4)}</span>
          </div>
        </div>

        <div className="text-[11px] text-slate-500 flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
          <span>
            {iSquared > 75
              ? (lang === 'fr' ? 'Hétérogénéité substantielle (attendu en épidémiologie clinique)' : 'Substantial heterogeneity (expected in clinical epidemiology)')
              : (lang === 'fr' ? 'Hétérogénéité modérée' : 'Moderate heterogeneity')}
          </span>
        </div>
      </div>
    </div>
  );
};

