import React, { useState } from 'react';
import { Language } from '../types';
import {
  Sparkles,
  Target,
  BrainCircuit,
  Calculator,
  Compass,
  FileText,
  Workflow,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  Award,
  Layers,
  BarChart4,
  Cpu,
  Share2,
  Building2,
  Activity,
  ShieldCheck,
  ChevronRight,
  Lightbulb,
  ExternalLink,
  Code2,
} from 'lucide-react';

interface RoadmapTabProps {
  lang: Language;
  onDeployDemo?: (topic: string) => void;
}

interface ImprovementPillar {
  id: string;
  pillarNumber: string;
  titleFr: string;
  titleEn: string;
  categoryFr: string;
  categoryEn: string;
  badgeFr: string;
  badgeEn: string;
  status: 'in_progress' | 'planned' | 'prototype';
  icon: any;
  color: string;
  bgLight: string;
  borderColor: string;
  summaryFr: string;
  summaryEn: string;
  deliverablesFr: string[];
  deliverablesEn: string[];
  impactFr: string;
  impactEn: string;
  scientificStandard: string;
}

export const RoadmapTab: React.FC<RoadmapTabProps> = ({ lang }) => {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('public-health');
  const [activeFilter, setActiveFilter] = useState<'all' | 'in_progress' | 'planned' | 'prototype'>('all');

  const pillars: ImprovementPillar[] = [
    {
      id: 'public-health',
      pillarNumber: '01',
      titleFr: 'Axe Santé Publique & Décision Politique (Evidence-to-Policy)',
      titleEn: 'Public Health & Policy Decision Axis (Evidence-to-Policy)',
      categoryFr: 'Épidémiologie Translationnelle',
      categoryEn: 'Translational Epidemiology',
      badgeFr: 'Haute Priorité Décisionnelle',
      badgeEn: 'High Decision Priority',
      status: 'in_progress',
      icon: Target,
      color: 'text-rose-600',
      bgLight: 'bg-rose-50',
      borderColor: 'border-rose-200',
      summaryFr:
        "Transformer instantanément les indices statistiques et méta-analytiques en plans d'action sanitaires directement actionnables par les Ministères de la Santé (MINSANTE Cameroun, etc.), Africa CDC et l'OMS/AFRO.",
      summaryEn:
        'Instantly transform statistical indices and pooled rates into actionable health action plans for Health Ministries, Africa CDC, and WHO/AFRO.',
      deliverablesFr: [
        "Matrice GRADE & Cadre d'Aide à la Décision (GRADE Evidence-to-Decision) avec score automatisé de certitude des preuves (Très faible, Faible, Modérée, Élevée).",
        "Générateur de Policy Briefs Ministériels en 1-Clic : document exécutif de 2 pages avec estimation de l'impact socio-économique et faisabilité locale.",
        "Module One Health Intégré : corrélation croisée entre résistances antimicrobiennes cliniques, usage vétérinaire des antibiotiques et indicateurs WASH (eau et assainissement).",
        "Tableaux de bord d'alerte épidémique pour comités de crise nationaux et régionaux.",
      ],
      deliverablesEn: [
        'GRADE Matrix & Decision Framework (GRADE Evidence-to-Decision) with automated evidence certainty scoring.',
        '1-Click Ministerial Policy Brief Generator: 2-page executive summary with socioeconomic impact estimates and local feasibility.',
        'Integrated One Health Module: cross-correlation between clinical AMR, veterinary antibiotic usage, and WASH sanitation indicators.',
        'Epidemic alert dashboards tailored for national and regional crisis response committees.',
      ],
      impactFr:
        "Passage direct de la recherche académique à l'application clinique et aux décrets sanitaires en moins de 48 heures.",
      impactEn:
        'Direct transition from academic literature to clinical implementation and health policies in under 48 hours.',
      scientificStandard: 'GRADE Working Group / Cochrane Handbook / WHO Evidence-Informed Guidelines',
    },
    {
      id: 'data-science',
      pillarNumber: '02',
      titleFr: 'Axe Data Science & Biostatistique Avancée',
      titleEn: 'Data Science & Advanced Biostatistics Axis',
      categoryFr: 'Modélisation Stochastique & Prédiction',
      categoryEn: 'Stochastic Modeling & Forecasting',
      badgeFr: 'Standard The Lancet / Cochrane',
      badgeEn: 'The Lancet / Cochrane Standard',
      status: 'in_progress',
      icon: Calculator,
      color: 'text-indigo-600',
      bgLight: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      summaryFr:
        "Élever l'architecture analytique aux standards des plus prestigieuses revues biomédicales grâce aux modèles prédictifs spatio-temporels et à l'inférence bayésienne.",
      summaryEn:
        'Elevate the analytical engine to premier biomedical journal standards via spatiotemporal forecasting and Bayesian inference.',
      deliverablesFr: [
        'Modélisation Prédictive & Forecasting 2027–2030 (ARIMA / Prophet / Régressions bayésiennes spatio-temporelles) pour anticiper les émergences épidémiques.',
        'Méta-Régression Multivariée : ajustement de la prévalence poolée par covariables (milieu urbain vs rural, niveau de plateau technique, tranches d’âge pédiatrique).',
        'Estimateur REML (Restricted Maximum Likelihood) et calcul systématique des Intervalles de Prédiction à 95% pour de futures études.',
        'Tests d’asymétrie avancés de Begg-Mazumdar et Peters pour diagnostics approfondis du biais de publication.',
      ],
      deliverablesEn: [
        'Spatiotemporal Forecasting 2027–2030 (ARIMA / Prophet / Bayesian models) to anticipate emerging outbreaks.',
        'Multivariable Meta-Regression: adjusting pooled rates by critical covariates (urban vs rural, hospital tier, pediatric strata).',
        'REML (Restricted Maximum Likelihood) estimator & systematic 95% Prediction Interval calculations for future settings.',
        'Begg-Mazumdar and Peters asymmetry tests for rigorous publication bias diagnostics.',
      ],
      impactFr:
        'Robustesse mathématique absolue pour des publications de rang A (The Lancet Infectious Diseases, Nature Medicine).',
      impactEn:
        'Absolute mathematical robustness for tier-1 publications (The Lancet Infectious Diseases, Nature Medicine).',
      scientificStandard: 'DerSimonian-Laird, REML, Bayesian Random-Effects, Hartung-Knapp Adjustment',
    },
    {
      id: 'ai-agents',
      pillarNumber: '03',
      titleFr: 'Axe Intelligence Artificielle & Génie Logiciel Agentique',
      titleEn: 'AI Engineering & Agentic Workflow Axis',
      categoryFr: 'LLM Médical & Zero-Hallucination',
      categoryEn: 'Medical LLM & Zero-Hallucination',
      badgeFr: 'Propulsé par Google Gemini',
      badgeEn: 'Powered by Google Gemini',
      status: 'prototype',
      icon: BrainCircuit,
      color: 'text-violet-600',
      bgLight: 'bg-violet-50',
      borderColor: 'border-violet-200',
      summaryFr:
        'Automatiser le pipeline de revue vivante avec une traçabilité intégrale, extraction structurée sans hallucination et détection automatisée des biais méthodologiques.',
      summaryEn:
        'Automate the living review pipeline with end-to-end traceability, zero-hallucination structured extraction, and automated risk-of-bias audits.',
      deliverablesFr: [
        'Auto-Extraction Multimodale sur PDF natifs avec ancrage textuel (Zero-Hallucination Grounding) et surlignage des citations probantes.',
        'Évaluation Automatisée du Risque de Biais selon les grilles RoB 2, ROBINS-I et Newcastle-Ottawa avec génération de graphiques Cochrane "Traffic Light".',
        'Agent Conversationnel "M.V.O.G.O. Copilot" : requêtage épidémiologique en langage naturel pour extraction et comparaisons transfrontalières.',
        'Détection d’anomalies et de discordances inter-études par réseau d’agents vérificateurs en double-aveugle.',
      ],
      deliverablesEn: [
        'Multimodal PDF Auto-Extraction with precise Zero-Hallucination Grounding and verbatim highlighted evidence.',
        'Automated Risk-of-Bias Audits (RoB 2, ROBINS-I, Newcastle-Ottawa) with Cochrane "Traffic Light" plot generation.',
        '"M.V.O.G.O. Copilot" Conversational Agent: natural language queries for real-time epidemiological cross-country synthesis.',
        'Dual-Agent discrepancy checking with blind adjudication for maximum screening accuracy.',
      ],
      impactFr:
        'Division par 10 du temps requis pour une revue systématique complète tout en garantissant un audit de traçabilité à 100%.',
      impactEn:
        '10x reduction in systematic review turnaround time while retaining 100% auditable evidence provenance.',
      scientificStandard: 'PRISMA 2020 AI Extensions / Cochrane RoB 2 Guidelines',
    },
    {
      id: 'design-gis',
      pillarNumber: '04',
      titleFr: 'Axe UI/UX & Design Géospatial Professionnel (SIG Santé)',
      titleEn: 'UI/UX & Professional Geospatial GIS Axis',
      categoryFr: 'Interface Tactique & Cartographie HD',
      categoryEn: 'Tactical Interface & HD Cartography',
      badgeFr: 'Ergonomie Centre de Crise',
      badgeEn: 'Crisis Room Ergonomics',
      status: 'in_progress',
      icon: Compass,
      color: 'text-emerald-600',
      bgLight: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
      summaryFr:
        'Concevoir une interface de surveillance épidémiologique digne des centres de commandement internationaux (Johns Hopkins CSSE, CDC Atlanta, OMS).',
      summaryEn:
        'Design an epidemiological surveillance interface on par with premier international command centers (Johns Hopkins CSSE, CDC, WHO).',
      deliverablesFr: [
        'Couches Choroplèthes & Heatmaps SIG : visualisation par subdivisions administratives (Régions du Cameroun, États du Nigéria, Provinces de RDC).',
        'Mode Plein Écran Tactique "War Room" pour projections en amphithéâtre et salles de crise ministérielles.',
        'Export Vectoriel Haute Résolution (SVG, PDF 300 DPI, TIFF) prêt pour insertion directe dans thèses et manuscrits.',
        'Visualisation 3D des corridors de transmission épidémique transfrontaliers le long des axes fluviaux et corridors routiers.',
      ],
      deliverablesEn: [
        'Choropleth GIS Layers & Heatmaps: regional administrative breakdowns (Cameroon Regions, Nigeria States, DRC Provinces).',
        'Tactical Full-Screen "War Room" Mode for institutional projection screens and ministry briefings.',
        'High-Resolution Vector Export (SVG, 300 DPI PDF, TIFF) tailored for academic theses and medical manuscripts.',
        '3D Visualizations of cross-border epidemic transmission along river basins and transport corridors.',
      ],
      impactFr:
        'Accessibilité immédiate de l’information critique pour les décideurs, chercheurs et équipes de terrain sans formation logicielle complexe.',
      impactEn:
        'Instant clarity for policymakers, field epidemiologists, and researchers without steep learning curves.',
      scientificStandard: 'ISO Ergonomics / GIS Standards (OGC) / WCAG 2.1 AAA Accessibility',
    },
    {
      id: 'ecosystem',
      pillarNumber: '05',
      titleFr: 'Axe Intégration Écosystème & Collaboration Académique',
      titleEn: 'Academic Collaboration & Ecosystem Axis',
      categoryFr: 'Recherche Ouverte & Partenariats',
      categoryEn: 'Open Science & Partnerships',
      badgeFr: 'KIU • ISPL • L\'OT ENTREPRISE',
      badgeEn: 'KIU • ISPL • L\'OT ENTREPRISE',
      status: 'planned',
      icon: Building2,
      color: 'text-amber-600',
      bgLight: 'bg-amber-50',
      borderColor: 'border-amber-200',
      summaryFr:
        "Renforcer le rayonnement scientifique international du consortium académique (KIU, Institut des Sciences Psycho-Légales, L'OT ENTREPRISE) et faciliter l'interopérabilité mondiale.",
      summaryEn:
        "Amplify the international scientific reach of the consortium (KIU, Institut des Sciences Psycho-Légales, L'OT ENTREPRISE) and enable global open interoperability.",
      deliverablesFr: [
        'Export Automatisé des Protocoles au Format PROSPERO / Open Science Framework (OSF) avec critères PICO pré-remplis.',
        'Espace Collaboratif Multi-Auteurs en Ligne avec workflow d’arbitrage en aveugle (Inclusion / Exclusion / Consensus).',
        'API Publique REST & GraphQL pour interfaçage direct avec les plateformes de surveillance DHIS2 des ministères africains.',
        'Générateur de citations et bibliographie automatique (EndNote, Zotero, BibTeX, RIS) conforme aux styles Vancouver et APA.',
      ],
      deliverablesEn: [
        'Automated PROSPERO / OSF Protocol Registry Exporter with pre-populated PICO search strategies.',
        'Cloud Multi-Author Collaborative Workspace with blind screening and consensus arbitration workflows.',
        'Public REST & GraphQL APIs for seamless integration with national DHIS2 surveillance instances.',
        'Automated Citation & Reference Generator (EndNote, Zotero, BibTeX, RIS) formatted to Vancouver and APA standards.',
      ],
      impactFr:
        "Création d'un hub panafricain de référence en synthèse des preuves scientifiques et transfert de compétences.",
      impactEn:
        'Establishment of a pan-African flagship hub for scientific evidence synthesis and regional capacity building.',
      scientificStandard: 'PROSPERO Guidelines / FAIR Data Principles / DHIS2 Standard',
    },
  ];

  const selectedPillar = pillars.find((p) => p.id === selectedPillarId) || pillars[0];

  const filteredPillars = pillars.filter(
    (p) => activeFilter === 'all' || p.status === activeFilter
  );

  return (
    <div className="space-y-4">
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-4 rounded-xl border border-indigo-900/50 shadow-lg relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-indigo-500/20 border border-indigo-500/30 rounded-lg text-indigo-300">
                <Sparkles className="w-5 h-5 animate-pulse text-indigo-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-bold tracking-tight text-white">
                    {lang === 'fr'
                      ? 'Feuille de Route & Axes d’Amélioration Stratégique'
                      : 'Strategic Roadmap & Enhancement Pillars'}
                  </h2>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 font-semibold">
                    {lang === 'fr' ? 'DOSSIER ÉVALUATEURS' : 'EVALUATION DOSSIER'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  {lang === 'fr'
                    ? 'Vision d’ingénierie combinant Santé Publique, Data Science Avancée, Architecture IA et Ergonomie SIG'
                    : 'Engineering vision uniting Public Health, Advanced Data Science, AI Architecture, and Geospatial GIS'}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Institutional Consortium Badge */}
          <div className="bg-slate-800/80 backdrop-blur-md border border-slate-700/80 px-3.5 py-2 rounded-xl text-xs space-y-0.5 shrink-0">
            <div className="text-[10px] text-indigo-300 font-mono flex items-center gap-1 font-semibold">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>Consortium Promoteur</span>
            </div>
            <div className="text-white font-bold text-xs">
              KIU • Institut des Sciences Psycho-Légales • L'OT ENTREPRISE
            </div>
            <div className="text-[10px] text-slate-400">Dr. Mvogo Eloundou Guy Dieudonné</div>
          </div>
        </div>
      </div>

      {/* FILTER TABS & STATUS BAR */}
      <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeFilter === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {lang === 'fr' ? 'Tous les 5 Axes' : 'All 5 Pillars'} ({pillars.length})
          </button>
          <button
            onClick={() => setActiveFilter('in_progress')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
              activeFilter === 'in_progress'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Clock className="w-3 h-3 text-amber-400" />
            <span>{lang === 'fr' ? 'En Cours d’Implémentation' : 'In Progress'}</span>
          </button>
          <button
            onClick={() => setActiveFilter('prototype')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
              activeFilter === 'prototype'
                ? 'bg-violet-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <BrainCircuit className="w-3 h-3 text-violet-300" />
            <span>{lang === 'fr' ? 'Prototypes IA & LLM' : 'AI Prototypes'}</span>
          </button>
          <button
            onClick={() => setActiveFilter('planned')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
              activeFilter === 'planned'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Layers className="w-3 h-3 text-amber-300" />
            <span>{lang === 'fr' ? 'Planifiés (Phase Suivante)' : 'Planned (Next Phase)'}</span>
          </button>
        </div>

        <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>{lang === 'fr' ? 'Architecture Conforme PRISMA 2020 & GRADE' : 'PRISMA 2020 & GRADE Compliant'}</span>
        </div>
      </div>

      {/* MAIN TWO-COLUMN WORKSPACE: INTERACTIVE PILLARS LIST + DEEP DIVE DOSSIER */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* LEFT COLUMN: PILLAR CARDS (5 COLS) */}
        <div className="lg:col-span-5 space-y-2.5">
          {filteredPillars.map((pillar) => {
            const isSelected = selectedPillarId === pillar.id;
            const Icon = pillar.icon;

            return (
              <button
                key={pillar.id}
                onClick={() => setSelectedPillarId(pillar.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all relative overflow-hidden ${
                  isSelected
                    ? 'bg-white border-2 border-indigo-600 shadow-md ring-2 ring-indigo-100'
                    : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50/80 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2 rounded-lg ${pillar.bgLight} ${pillar.color} border ${pillar.borderColor} shrink-0`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-slate-100 text-slate-600">
                          AXE {pillar.pillarNumber}
                        </span>
                        <span
                          className={`text-[9px] font-bold uppercase px-1.5 py-0.2 rounded ${
                            pillar.status === 'in_progress'
                              ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                              : pillar.status === 'prototype'
                              ? 'bg-violet-50 text-violet-700 border border-violet-200'
                              : 'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}
                        >
                          {pillar.status === 'in_progress'
                            ? lang === 'fr'
                              ? 'En cours'
                              : 'In progress'
                            : pillar.status === 'prototype'
                            ? lang === 'fr'
                              ? 'Prototype'
                              : 'Prototype'
                            : lang === 'fr'
                            ? 'Planifié'
                            : 'Planned'}
                        </span>
                      </div>
                      <h3 className="text-xs font-bold text-slate-900 mt-1 leading-snug">
                        {lang === 'fr' ? pillar.titleFr : pillar.titleEn}
                      </h3>
                    </div>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-indigo-600 translate-x-0.5' : 'text-slate-400'
                    }`}
                  />
                </div>

                <p className="text-[11px] text-slate-500 mt-2 line-clamp-2 pl-11">
                  {lang === 'fr' ? pillar.summaryFr : pillar.summaryEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* RIGHT COLUMN: EXPANDED SCIENTIFIC & TECHNICAL DOSSIER (7 COLS) */}
        <div className="lg:col-span-7">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4 sticky top-4">
            {/* DOSSIER HEADER */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div
                  className={`p-3 rounded-xl ${selectedPillar.bgLight} ${selectedPillar.color} border ${selectedPillar.borderColor}`}
                >
                  {React.createElement(selectedPillar.icon, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                      AXE {selectedPillar.pillarNumber} / 05
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {lang === 'fr' ? selectedPillar.categoryFr : selectedPillar.categoryEn}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                    {lang === 'fr' ? selectedPillar.titleFr : selectedPillar.titleEn}
                  </h3>
                </div>
              </div>

              <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-lg shrink-0">
                {lang === 'fr' ? selectedPillar.badgeFr : selectedPillar.badgeEn}
              </span>
            </div>

            {/* OBJECTIVE & EXECUTIVE SUMMARY */}
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>{lang === 'fr' ? 'Objectif Stratégique & Diagnostic' : 'Strategic Goal & Assessment'}</span>
              </div>
              <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200 leading-relaxed">
                {lang === 'fr' ? selectedPillar.summaryFr : selectedPillar.summaryEn}
              </p>
            </div>

            {/* DELIVERABLES CHECKLIST */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Workflow className="w-4 h-4 text-indigo-600" />
                  <span>{lang === 'fr' ? 'Livrables & Modules Techniques' : 'Deliverables & Technical Modules'}</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  {lang === 'fr' ? 'Spécifications v5.2+' : 'v5.2+ Specs'}
                </span>
              </div>

              <div className="space-y-2">
                {(lang === 'fr' ? selectedPillar.deliverablesFr : selectedPillar.deliverablesEn).map(
                  (item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50/50 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="text-xs text-slate-700 font-medium leading-normal">{item}</div>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* IMPACT & SCIENTIFIC STANDARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div className="bg-emerald-50/80 p-3 rounded-lg border border-emerald-200">
                <div className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{lang === 'fr' ? 'Impact Mesurable' : 'Measurable Impact'}</span>
                </div>
                <p className="text-xs text-emerald-900 font-medium mt-1">
                  {lang === 'fr' ? selectedPillar.impactFr : selectedPillar.impactEn}
                </p>
              </div>

              <div className="bg-indigo-50/80 p-3 rounded-lg border border-indigo-200">
                <div className="text-[10px] font-bold text-indigo-800 uppercase tracking-wider flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-indigo-700" />
                  <span>{lang === 'fr' ? 'Standards Scientifiques' : 'Scientific Standards'}</span>
                </div>
                <p className="text-xs text-indigo-900 font-medium mt-1">
                  {selectedPillar.scientificStandard}
                </p>
              </div>
            </div>

            {/* INSTITUTIONAL VALIDATION FOOTER */}
            <div className="p-3 bg-slate-900 text-white rounded-lg flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="text-slate-300">
                  {lang === 'fr'
                    ? 'Développé pour soumission au programme Google Africa Applied AI Lab Fellowship'
                    : 'Prepared for submission to Google Africa Applied AI Lab Fellowship'}
                </span>
              </div>
              <span className="font-mono text-[10px] text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                2026-2027 ACTIVE
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
