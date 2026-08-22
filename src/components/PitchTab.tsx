import React, { useState } from 'react';
import { Language } from '../types';
import {
  Rocket,
  Target,
  TrendingUp,
  DollarSign,
  Sparkles,
  ShieldCheck,
  Zap,
  Globe2,
  Users,
  Building2,
  Layers,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Award,
  Cpu,
  Coins,
  Briefcase,
  PieChart,
  Repeat,
  FileSpreadsheet,
  Activity,
  ChevronRight,
  HeartPulse,
} from 'lucide-react';

interface PitchTabProps {
  lang: Language;
  onNavigateToRoadmap?: () => void;
  onNavigateToVisual?: () => void;
}

export const PitchTab: React.FC<PitchTabProps> = ({
  lang,
  onNavigateToRoadmap,
  onNavigateToVisual,
}) => {
  const [activeSection, setActiveSection] = useState<'all' | 'vision' | 'value' | 'business' | 'future'>('all');

  return (
    <div className="space-y-6">
      {/* HERO BANNER - THE PITCH HEADLINE */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 rounded-2xl border border-indigo-800/40 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-64 h-64 bg-violet-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
              <Rocket className="w-3.5 h-3.5 text-amber-400" />
              <span>{lang === 'fr' ? 'PITCH OFFICIEL & DOSSIER DÉCIDEURS' : 'OFFICIAL PITCH & DECISION BRIEF'}</span>
            </div>

            <div className="text-xs font-mono bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-lg text-slate-300">
              <span className="text-emerald-400 font-bold">M.V.O.G.O.</span> v5.1 Web Edition
            </div>
          </div>

          <div className="max-w-3xl space-y-2">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white leading-tight">
              {lang === 'fr'
                ? "M.V.O.G.O. : L'IA Vivante au Service des Décisions de Santé Publique en Afrique"
                : 'M.V.O.G.O.: Living AI Powering Public Health Decisions Across Africa'}
            </h1>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed font-normal">
              {lang === 'fr'
                ? 'Une plateforme automatisée de bout en bout qui transforme la littérature médicale et les données de laboratoire en synthèses vivantes, méta-analyses rigoureuses et plans d’action sanitaires en temps réel.'
                : 'An end-to-end automated platform transforming medical literature and lab data into living syntheses, rigorous meta-analyses, and actionable health policy plans in real time.'}
            </p>
          </div>

          {/* Institutional promoter consortium tag */}
          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400 border-t border-slate-800">
            <div className="flex items-center gap-1.5 text-slate-300 font-medium">
              <Building2 className="w-4 h-4 text-indigo-400" />
              <span>Kesmonds International University (KIU)</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5 text-slate-300 font-medium">
              <span>Institut des Sciences Psycho-Légales (ISPL)</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5 text-slate-300 font-medium">
              <span>L'OT ENTREPRISE</span>
            </div>
            <span>•</span>
            <div className="text-indigo-300 font-semibold">Dr. Mvogo Eloundou Guy Dieudonné</div>
          </div>
        </div>
      </div>

      {/* QUICK METRICS GRID (4 CARDS) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {lang === 'fr' ? 'Temps de Synthèse' : 'Synthesis Time'}
            </span>
            <Zap className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight flex items-baseline gap-1">
            <span>&lt; 2 min</span>
            <span className="text-xs text-emerald-600 font-semibold font-mono">vs 6 à 18 mois</span>
          </div>
          <p className="text-[11px] text-slate-500">
            {lang === 'fr' ? 'Génération de méta-analyses automatisées' : 'Automated meta-analysis turnaround'}
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {lang === 'fr' ? 'Précision Biostatistique' : 'Biostat Accuracy'}
            </span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            100% PRISMA
          </div>
          <p className="text-[11px] text-slate-500">
            {lang === 'fr' ? 'DerSimonian-Laird & GRADE standard' : 'DerSimonian-Laird & GRADE compliant'}
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {lang === 'fr' ? 'Économies Réalisées' : 'Cost Reduction'}
            </span>
            <Coins className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight flex items-baseline gap-1">
            <span>- 85%</span>
            <span className="text-xs text-indigo-600 font-semibold font-mono">{lang === 'fr' ? 'des coûts d’audit' : 'of review costs'}</span>
          </div>
          <p className="text-[11px] text-slate-500">
            {lang === 'fr' ? 'Optimisation des budgets de recherche' : 'Optimized research & ministry budgets'}
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              {lang === 'fr' ? 'Impact Panafricain' : 'Pan-African Reach'}
            </span>
            <Globe2 className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            54 Pays
          </div>
          <p className="text-[11px] text-slate-500">
            {lang === 'fr' ? 'Interopérabilité DHIS2 & Africa CDC' : 'DHIS2 & Africa CDC interoperable'}
          </p>
        </div>
      </div>

      {/* 4 CORE PITCH PILLARS */}
      <div className="space-y-4">
        {/* 1. OBJECTIFS & PROBLÉMATIQUE RÉSOLUE */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <div className="p-2 bg-rose-50 text-rose-600 rounded-lg border border-rose-200">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-rose-600 uppercase tracking-wider">
                {lang === 'fr' ? 'PILIER 1 • LA PROBLÉMATIQUE & LES OBJECTIFS' : 'PILLAR 1 • THE PROBLEM & OBJECTIVES'}
              </span>
              <h2 className="text-base font-bold text-slate-900">
                {lang === 'fr'
                  ? 'Pourquoi M.V.O.G.O. est indispensable aujourd’hui ?'
                  : 'Why M.V.O.G.O. is essential today?'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-rose-50/60 p-3.5 rounded-lg border border-rose-200 space-y-2">
              <span className="font-bold text-rose-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                {lang === 'fr' ? 'Le Goulot d’Étranglement Actuel' : 'The Current Bottleneck'}
              </span>
              <ul className="space-y-1.5 text-slate-700 leading-relaxed list-disc list-inside">
                <li>
                  {lang === 'fr'
                    ? 'Une revue systématique classique prend 12 à 24 mois : les politiques sanitaires reposent sur des données obsolètes.'
                    : 'Classic systematic reviews take 12-24 months: health policies rely on outdated evidence.'}
                </li>
                <li>
                  {lang === 'fr'
                    ? 'Explosion de la résistance aux antimicrobiens (RAM) et des épidémies sans outil de veille en continu.'
                    : 'Surging antimicrobial resistance (AMR) and outbreaks with no continuous live surveillance tool.'}
                </li>
                <li>
                  {lang === 'fr'
                    ? 'Données de laboratoire africaines cloisonnées et sous-exploitées au niveau décisionnel.'
                    : 'African lab data siloed and underutilized for national health decision-making.'}
                </li>
              </ul>
            </div>

            <div className="bg-emerald-50/60 p-3.5 rounded-lg border border-emerald-200 space-y-2">
              <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                {lang === 'fr' ? 'La Solution Apportée par M.V.O.G.O.' : 'The M.V.O.G.O. Solution'}
              </span>
              <ul className="space-y-1.5 text-slate-700 leading-relaxed list-disc list-inside">
                <li>
                  {lang === 'fr'
                    ? 'Paradigme de "Living Review" : actualisation en temps réel dès parution de nouvelles études ou données de routine.'
                    : '"Living Review" paradigm: instant refresh as new studies or routine clinical data appear.'}
                </li>
                <li>
                  {lang === 'fr'
                    ? 'Calcul biostatistique DerSimonian-Laird + Cartographie SIG multi-tuiles HD + IA de synthèse Gemini.'
                    : 'DerSimonian-Laird biostatistics + HD multi-tile GIS mapping + Google Gemini synthesis.'}
                </li>
                <li>
                  {lang === 'fr'
                    ? 'Génération instantanée de rapports PRISMA 2020 et recommandations ministérielles prêtes à l’emploi.'
                    : 'Instant PRISMA 2020 reports and ready-to-use policy recommendations for ministries.'}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 2. VISION & PROPOSITION DE VALEUR */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-200">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-indigo-600 uppercase tracking-wider">
                {lang === 'fr' ? 'PILIER 2 • NOTRE VISION STRATÉGIQUE' : 'PILLAR 2 • OUR STRATEGIC VISION'}
              </span>
              <h2 className="text-base font-bold text-slate-900">
                {lang === 'fr'
                  ? 'Bâtir le Hub Panafricain de Référence en Synthèse des Preuves Vivantes'
                  : 'Building the Pan-African Flagship Hub for Living Evidence Synthesis'}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-indigo-600" />
                <span>{lang === 'fr' ? 'Souveraineté des Données' : 'Data Sovereignty'}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {lang === 'fr'
                  ? 'Donner aux institutions africaines (Ministères, KIU, ISPL, L\'OT ENTREPRISE) la maîtrise totale des algorithmes décisionnels de santé publique.'
                  : 'Empowering African institutions with full ownership of evidence-based health algorithms.'}
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <HeartPulse className="w-4 h-4 text-rose-600" />
                <span>{lang === 'fr' ? 'Approche One Health' : 'One Health Integration'}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {lang === 'fr'
                  ? 'Fédérer la santé humaine hospitalière, la santé animale (élevages) et l’environnement (WASH) dans un tableau de bord unifié.'
                  : 'Bridging hospital clinical health, animal husbandry, and environmental WASH indicators.'}
              </p>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-violet-600" />
                <span>{lang === 'fr' ? 'IA Éthique & Explicable' : 'Ethical & Explainable AI'}</span>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {lang === 'fr'
                  ? 'Zéro effet "boîte noire" : chaque conclusion IA est liée mathématiquement aux tailles d’échantillons et aux taux observés.'
                  : 'Zero black-box ambiguity: every AI takeaway is grounded in mathematical sample sizes and variance.'}
              </p>
            </div>
          </div>
        </div>

        {/* 3. AXES DE RENTABILITÉ & MODÈLE ÉCONOMIQUE (BUSINESS MODEL & GAINS) */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-200">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-600 uppercase tracking-wider">
                  {lang === 'fr' ? 'PILIER 3 • MODÈLE ÉCONOMIQUE & RENTABILITÉ' : 'PILLAR 3 • BUSINESS MODEL & REVENUE STREAMS'}
                </span>
                <h2 className="text-base font-bold text-slate-900">
                  {lang === 'fr'
                    ? 'Comment M.V.O.G.O. génère de la valeur et assure sa viabilité ?'
                    : 'How M.V.O.G.O. generates sustainable revenue & economic value?'}
                </h2>
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded border border-emerald-300">
              {lang === 'fr' ? 'B2G • B2B • SAAS' : 'B2G • B2B • SAAS'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Stream 1 */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/80 hover:bg-white hover:border-emerald-300 hover:shadow-xs transition-all space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
                  <Building2 className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-bold text-emerald-700 font-mono">B2G / Bailleurs</span>
              </div>
              <h3 className="text-xs font-bold text-slate-900">
                {lang === 'fr' ? 'Abonnements Ministères & Agences' : 'Ministry & Agency Subscriptions'}
              </h3>
              <p className="text-[11px] text-slate-600 leading-normal">
                {lang === 'fr'
                  ? 'Licences de déploiement national pour les Ministères de la Santé, Africa CDC, OMS/AFRO et instituts de recherche nationaux.'
                  : 'National enterprise licenses for Health Ministries, Africa CDC, WHO/AFRO, and national health research boards.'}
              </p>
              <div className="text-[10px] text-emerald-800 font-semibold pt-1 border-t border-slate-200">
                💰 {lang === 'fr' ? 'Revenus récurrents annuels (ARR)' : 'Annual recurring revenue (ARR)'}
              </div>
            </div>

            {/* Stream 2 */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/80 hover:bg-white hover:border-emerald-300 hover:shadow-xs transition-all space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-1.5 rounded-lg bg-blue-100 text-blue-700">
                  <Briefcase className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-bold text-blue-700 font-mono">B2B Pharma</span>
              </div>
              <h3 className="text-xs font-bold text-slate-900">
                {lang === 'fr' ? 'Veille Pharmaceutique & R&D' : 'Pharma & Biotech Surveillance'}
              </h3>
              <p className="text-[11px] text-slate-600 leading-normal">
                {lang === 'fr'
                  ? 'Accès premium aux laboratoires pharmaceutiques et fabricants de vaccins pour suivre la résistance aux molécules et identifier les besoins émergents.'
                  : 'Premium intelligence for pharmaceutical firms tracking drug resistance mutations and clinical trial efficacy.'}
              </p>
              <div className="text-[10px] text-blue-800 font-semibold pt-1 border-t border-slate-200">
                💰 {lang === 'fr' ? 'Abonnements data & insights R&D' : 'Data access & market insights'}
              </div>
            </div>

            {/* Stream 3 */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/80 hover:bg-white hover:border-emerald-300 hover:shadow-xs transition-all space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-1.5 rounded-lg bg-violet-100 text-violet-700">
                  <Layers className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-bold text-violet-700 font-mono">Universités</span>
              </div>
              <h3 className="text-xs font-bold text-slate-900">
                {lang === 'fr' ? 'SaaS Académique & Thèses' : 'Academic SaaS & Theses'}
              </h3>
              <p className="text-[11px] text-slate-600 leading-normal">
                {lang === 'fr'
                  ? 'Comptes pour universités et chercheurs (Kesmonds, facultés de médecine) pour l’automatisation de méta-analyses et publications PRISMA.'
                  : 'Tiered SaaS seats for universities, medical schools, and PhD fellows automating systematic reviews.'}
              </p>
              <div className="text-[10px] text-violet-800 font-semibold pt-1 border-t border-slate-200">
                💰 {lang === 'fr' ? 'Licences campus & par utilisateur' : 'Campus licenses & user seats'}
              </div>
            </div>

            {/* Stream 4 */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/80 hover:bg-white hover:border-emerald-300 hover:shadow-xs transition-all space-y-2">
              <div className="flex items-center justify-between">
                <span className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
                  <PieChart className="w-4 h-4" />
                </span>
                <span className="text-[10px] font-bold text-amber-700 font-mono">Expertise</span>
              </div>
              <h3 className="text-xs font-bold text-slate-900">
                {lang === 'fr' ? 'Conseil & Policy Briefs' : 'Consulting & Custom Audits'}
              </h3>
              <p className="text-[11px] text-slate-600 leading-normal">
                {lang === 'fr'
                  ? 'Prestations sur mesure de modélisation épidémique et rédaction de dossiers stratégiques pour les bailleurs (Banque Mondiale, Fonds Mondial).'
                  : 'Tailored biostatistical modeling and strategic dossiers for international donors (Global Fund, World Bank).'}
              </p>
              <div className="text-[10px] text-amber-800 font-semibold pt-1 border-t border-slate-200">
                💰 {lang === 'fr' ? 'Missions d’expertise à haute valeur' : 'High-margin consulting contracts'}
              </div>
            </div>
          </div>

          {/* ROI SUMMARY BAR */}
          <div className="p-3.5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-xl flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {lang === 'fr'
                  ? 'Gains concrets pour le système de santé : -85% de temps de rédaction, accélération des ripostes épidémiques de 18 mois à 48 heures.'
                  : 'Measurable health gains: -85% drafting time, outbreak response accelerated from 18 months to 48 hours.'}
              </span>
            </div>
            <span className="font-mono text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded shrink-0 font-bold">
              ROI IMMÉDIAT
            </span>
          </div>
        </div>

        {/* 4. AMÉLIORATIONS À VENIR (SYNERGIE AVEC LA ROADMAP) */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-violet-50 text-violet-600 rounded-lg border border-violet-200">
                <Rocket className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-violet-600 uppercase tracking-wider">
                  {lang === 'fr' ? 'PILIER 4 • PROCHAINES ÉTAPES STRATÉGIQUES' : 'PILLAR 4 • UPCOMING STRATEGIC MILESTONES'}
                </span>
                <h2 className="text-base font-bold text-slate-900">
                  {lang === 'fr'
                    ? 'Les 5 Axes d’Amélioration en Cours de Développement'
                    : 'The 5 Enhancement Pillars Under Development'}
                </h2>
              </div>
            </div>

            {onNavigateToRoadmap && (
              <button
                onClick={onNavigateToRoadmap}
                className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors"
              >
                <span>{lang === 'fr' ? 'Voir la Feuille de Route' : 'View Full Roadmap'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
            <div className="p-3 rounded-lg bg-rose-50/60 border border-rose-200 space-y-1">
              <div className="font-bold text-rose-900 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                <span>Axe 1 : Santé Publique</span>
              </div>
              <p className="text-[11px] text-slate-600">
                {lang === 'fr' ? 'Matrice GRADE & Policy briefs ministériels' : 'GRADE Matrix & Ministerial briefs'}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-indigo-50/60 border border-indigo-200 space-y-1">
              <div className="font-bold text-indigo-900 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
                <span>Axe 2 : Data Science</span>
              </div>
              <p className="text-[11px] text-slate-600">
                {lang === 'fr' ? 'Modèles prédictifs 2027-2030 & REML' : '2027-2030 Forecasting & REML'}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-violet-50/60 border border-violet-200 space-y-1">
              <div className="font-bold text-violet-900 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-600"></span>
                <span>Axe 3 : IA Agentique</span>
              </div>
              <p className="text-[11px] text-slate-600">
                {lang === 'fr' ? 'Extraction PDF sans hallucination' : 'Zero-hallucination PDF extraction'}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200 space-y-1">
              <div className="font-bold text-emerald-900 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                <span>Axe 4 : Design SIG HD</span>
              </div>
              <p className="text-[11px] text-slate-600">
                {lang === 'fr' ? 'Choroplèthes & Mode Centre de Crise' : 'Choropleths & War Room mode'}
              </p>
            </div>

            <div className="p-3 rounded-lg bg-amber-50/60 border border-amber-200 space-y-1">
              <div className="font-bold text-amber-900 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                <span>Axe 5 : Écosystème</span>
              </div>
              <p className="text-[11px] text-slate-600">
                {lang === 'fr' ? 'PROSPERO & Interopérabilité DHIS2' : 'PROSPERO & DHIS2 interoperability'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
