import { Language } from '../types';

export const translations = {
  fr: {
    // Header & Meta
    appTitle: "M.V.O.G.O.",
    version: "v5.1 Web Edition",
    subtitle: "Monitoring. Variability. to Objectify. Governance. Outcomes.",
    livingReviewTag: "LIVING REVIEW & MÉTA-ANALYSE",
    institution: "Kesmonds International University (KIU) • Institut des Sciences Psycho-Légales • L'OT ENTREPRISE • IQ Research",
    fellowshipBadge: "Google Africa Applied AI Lab Fellowship Candidate",
    director: "Dr. Mvogo Eloundou Guy Dieudonné",
    directorTitle: "Directeur de la Recherche",

    // Actions & Buttons
    deployProtocol: "DÉPLOYER LE PROTOCOLE",
    deploying: "Déploiement en cours...",
    exportReport: "Exporter Rapport",
    exportData: "Exporter CSV",
    activeWatch: "Veille Active",
    about: "À Propos",
    regenerate: "Régénérer la Synthèse",
    cancel: "Arrêter",
    viewSource: "Consulter 🔗",
    confidential: "Confidentiel",
    copy: "Copier",
    copied: "Copié !",
    reset: "Réinitialiser",

    // Sidebar Headings
    authSection: "Authentification & IA",
    dataArchitecture: "Architecture de Données",
    epiParameters: "Paramètres Épidémiologiques",
    aiCalibration: "Calibration IA & PRISMA",

    // Sidebar Controls
    dataSource: "Source d'Acquisition",
    sourceCloud: "Serveurs Mondiaux (Cloud Live)",
    sourceLocal: "Laboratoire Local (Upload)",
    researchAxis: "Axe de Recherche",
    geoFocus: "Foyer Géographique",
    ingestionVolume: "Volume d'ingestion (Articles)",
    databaseNetwork: "Réseau Scientifique",
    prismaRigor: "Niveau de Rigueur PRISMA",
    quickDemo: "Mode Démo Rapide",
    quickDemoDesc: "Accélère l'ingestion avec un échantillon représentatif de 20 publications clés.",
    localUploadLabel: "Importez vos articles bruts (CSV / TXT / JSON)",
    localUploadHint: "Mode Local Activé. Vos données restent sécurisées.",

    // Research Topics
    topics: {
      amr: "Résistance aux Antimicrobiens (RAM)",
      malaria: "Paludisme (Malaria)",
      nosocomial: "Infections Nosocomiales",
      tb: "Tuberculose Multirésistante (TB-MR)",
      cholera: "Maladies Entériques & Choléra",
      custom: "Requête Personnalisée"
    },

    // Geo Foci
    locations: {
      cameroon: "Cameroun",
      centralAfrica: "Afrique Centrale (CEMAC)",
      nigeria: "Nigéria",
      globalSouth: "Global South (Afrique & Asie)",
      southeastAsia: "Asie du Sud-Est",
      global: "Monde Entier"
    },

    // Rigor
    rigors: {
      strict: "🔥 Stricte (Méta-analyse approfondie)",
      moderate: "⚖️ Modérée (Recommandée PRISMA)",
      broad: "🔍 Large (Exploration & Cartographie)"
    },

    // Tabs
    tabVisual: "Intelligence Visuelle",
    tabMap: "Cartographie & Temps Réel",
    tabData: "Base de Données",
    tabStats: "Analyses Statistiques",
    tabPrisma: "Revue Systématique",
    tabRoadmap: "Améliorations en cours",
    tabPitch: "Pitch & Vision",

    // Temporal Parameters & Living Review Paradigm
    temporalSection: "Paramètres Temporels & Cadence Vivante",
    timeWindowLabel: "Fenêtre Temporelle de Surveillance",
    timeWindows: {
      realtime: "🟢 Flux Temps Réel (2025-2026)",
      last30d: "⚡ 30 Derniers Jours (Émergence)",
      last6m: "🌊 6 Derniers Mois (Vagues Épidémiques)",
      last1y: "📅 1 An (Dynamique Annuelle)",
      last5y: "⏳ 5 Ans (Tendance 2021-2026)",
      all: "📚 Ensemble Historique"
    },
    livingCadenceLabel: "Cadence de Synthèse Vivante",
    cadences: {
      continuous: "🔴 Streaming Continu (Temps Réel)",
      daily: "⏱️ Journalière (24h)",
      weekly: "📆 Hebdomadaire (7j)",
      monthly: "📅 Mensuelle (30j)"
    },
    temporalTimeline: "Curseur Temporel de la Méta-Analyse Vivante",
    playEvolution: "Lecture Temporelle",
    pauseEvolution: "Pause",
    activeTemporalYear: "Année de Surveillance",
    paradigmBannerTitle: "Changement de Paradigme : Living Review vs Méta-Analyse Traditionnelle",
    paradigmBannerDesc: "Une méta-analyse classique prend 6 à 18 mois à être rédigée, période pendant laquelle les mutations pathogènes et les dynamiques de transmission ont déjà muté. Le protocole M.V.O.G.O. recalcule la synthèse poolée en temps réel au fur et à mesure de l'apparition des données.",

    // Geospatial Map
    mapTitle: "Cartographie Mondiale & Foyers Épidémiologiques Vivants",
    mapSubtitle: "Visualisation géospatiale de l'étendue de la résistance et des dynamiques pathogènes",
    mapLegendTitle: "Niveaux d'Alerte Épidémiologique",
    mapRegions: {
      world: "Vue Mondiale",
      centralAfrica: "Afrique Centrale & Golfe de Guinée",
      subSaharan: "Afrique Subsaharienne",
      globalSouth: "Global South (Afrique & Asie)"
    },
    hotspotActive: "Foyer Émergent Actif",
    samplesTested: "Échantillons Testés",
    dominantTargetMarker: "Pathogène & Gène Dominants",
    filterThisRegion: "Filtrer cette Région",
    liveStreamSync: "Flux Vivant Connecté",
    regionalBreakdown: "Ventilation Géographique Régionale",
    alertCritical: "Alerte Critique (> 60%)",
    alertHigh: "Alerte Élevée (40-60%)",
    alertModerate: "Surveillance Modérée (20-40%)",
    alertStable: "Zone Stable (< 20%)",

    // Metrics
    metricPooledPrev: "Prévalence Synthétique (Poolée)",
    metricHeterogeneity: "Indice d'Hétérogénéité (I²)",
    metricValidatedCohorts: "Cohortes Validées",
    metricTotalN: "Effectif Clinique Cumulé (N)",
    metricCochranQ: "Statistique Q de Cochran",
    metricTauSquared: "Variance Inter-Études (Tau²)",
    metricPValueQ: "Valeur p (Test Q)",

    // Chart Titles
    forestPlotTitle: "Forest Plot Interactif (Modèle à Effets Aléatoires DerSimonian-Laird)",
    targetFrequencyTitle: "Fréquence des Cibles Pathogènes",
    geneFrequencyTitle: "Cartographie des Gènes & Marqueurs de Résistance",
    distributionTitle: "Distribution & Variabilité des Taux de Prévalence (%)",
    studiesLegend: "Études Incluses",
    pooledDiamond: "Effet Médian Global (Pooled)",
    prevRateAxis: "Taux de Prévalence (%)",

    // PRISMA Flow
    prismaIdentification: "1. Identification",
    prismaScreening: "2. Sélection",
    prismaEligibility: "3. Éligibilité",
    prismaInclusion: "4. Inclusion",
    recordsIdentified: "Publications Identifiées",
    recordsScreened: "Analysées au M-Score",
    recordsEligible: "Validées Double-Audit IA",
    recordsIncluded: "Cohortes en Méta-Analyse",

    // Narrative Living Review
    narrativeTitle: "Synthèse Systématique Vivante (Living Review)",
    narrativeExecutive: "Résumé Exécutif pour la Décision Publique",
    narrativeEpidemio: "Constats Épidémiologiques & Dynamiques Cliniques",
    narrativeMechanisms: "Mécanismes Moléculaires & Drivers de Résistance",
    narrativeBias: "Évaluation Méthodologique & Risque de Biais",
    narrativePolicy: "Recommandations Stratégiques pour les Systèmes de Santé Africains",
    narrativeSurveillance: "Priorités Opérationnelles de Veille & Surveillance",

    // Status Steps
    stepIngesting: "Ingestion lexicale des publications publiques...",
    stepScreening: "Filtrage et scoring heuristique PRISMA...",
    stepExtracting: "Déploiement des Agents IA (Extraction & Audit de Pureté)...",
    stepSynthesizing: "Calculs biostatistiques DerSimonian-Laird & Synthèse vivante...",
    stepDone: "Protocole M.V.O.G.O. terminé avec succès.",
    stepError: "Erreur lors de l'exécution du protocole.",

    // Radar
    radarTitle: "Radar Épidémiologique Mondial (Live Feed)",
    radarSubtitle: "Dernières publications indexées dans PubMed / NCBI.",
    radarEmpty: "Aucune publication récente détectée.",

    // About Modal
    aboutTitle: "À Propos du Framework M.V.O.G.O.",
    aboutBody: "M.V.O.G.O. (Monitoring. Variability. to Objectify. Governance. Outcomes.) est une plateforme de nouvelle génération conçue par le Dr. Mvogo Eloundou Guy Dieudonné en collaboration avec la Kesmonds International University (KIU), l'Institut des Sciences Psycho-Légales et L'OT ENTREPRISE. Elle automatise de bout en bout les revues systématiques vivantes et les méta-analyses pour accélérer les décisions de santé publique en Afrique.",
    aiDisclaimer: "Moteur IA propulsé par Google Gemini et architecture biostatistique DerSimonian-Laird."
  },
  en: {
    // Header & Meta
    appTitle: "M.V.O.G.O.",
    version: "v5.1 Web Edition",
    subtitle: "Monitoring. Variability. to Objectify. Governance. Outcomes.",
    livingReviewTag: "LIVING REVIEW & META-ANALYSIS",
    institution: "Kesmonds International University (KIU) • Institut des Sciences Psycho-Légales • L'OT ENTREPRISE • IQ Research",
    fellowshipBadge: "Google Africa Applied AI Lab Fellowship Candidate",
    director: "Dr. Mvogo Eloundou Guy Dieudonné",
    directorTitle: "Director of Research",

    // Actions & Buttons
    deployProtocol: "DEPLOY PROTOCOL",
    deploying: "Deploying protocol...",
    exportReport: "Export Report",
    exportData: "Export CSV",
    activeWatch: "Active Watch",
    about: "About",
    regenerate: "Regenerate Synthesis",
    cancel: "Stop",
    viewSource: "View 🔗",
    confidential: "Confidential",
    copy: "Copy",
    copied: "Copied!",
    reset: "Reset",

    // Sidebar Headings
    authSection: "Authentication & AI",
    dataArchitecture: "Data Architecture",
    epiParameters: "Epidemiological Parameters",
    aiCalibration: "AI & PRISMA Calibration",

    // Sidebar Controls
    dataSource: "Acquisition Source",
    sourceCloud: "Global Servers (Live Cloud)",
    sourceLocal: "Local Laboratory (Upload)",
    researchAxis: "Research Axis",
    geoFocus: "Geographical Focus",
    ingestionVolume: "Ingestion Volume (Articles)",
    databaseNetwork: "Scientific Network",
    prismaRigor: "PRISMA Rigor Level",
    quickDemo: "Quick Demo Mode",
    quickDemoDesc: "Accelerates ingestion using a representative benchmark of 20 key publications.",
    localUploadLabel: "Upload raw articles (CSV / TXT / JSON)",
    localUploadHint: "Local Mode Active. Your datasets remain secure.",

    // Research Topics
    topics: {
      amr: "Antimicrobial Resistance (AMR)",
      malaria: "Malaria (Plasmodium)",
      nosocomial: "Hospital-Acquired / Nosocomial",
      tb: "Multidrug-Resistant Tuberculosis",
      cholera: "Enteric Diseases & Cholera",
      custom: "Custom Query"
    },

    // Geo Foci
    locations: {
      cameroon: "Cameroon",
      centralAfrica: "Central Africa (CEMAC)",
      nigeria: "Nigeria",
      globalSouth: "Global South (Africa & Asia)",
      southeastAsia: "South East Asia",
      global: "Worldwide"
    },

    // Rigor
    rigors: {
      strict: "🔥 Strict (In-depth Meta-analysis)",
      moderate: "⚖️ Moderate (Recommended PRISMA)",
      broad: "🔍 Broad (Exploration & Mapping)"
    },

    // Tabs
    tabVisual: "Visual Intelligence",
    tabMap: "Geospatial & Real-Time",
    tabData: "Database",
    tabStats: "Statistical Analyses",
    tabPrisma: "Systematic Review",
    tabRoadmap: "Enhancements & Roadmap",
    tabPitch: "Pitch & Vision",

    // Temporal Parameters & Living Review Paradigm
    temporalSection: "Temporal Parameters & Living Cadence",
    timeWindowLabel: "Surveillance Time Window",
    timeWindows: {
      realtime: "🟢 Real-Time Stream (2025-2026)",
      last30d: "⚡ Last 30 Days (Active Outbreaks)",
      last6m: "🌊 Last 6 Months (Epidemic Waves)",
      last1y: "📅 1 Year (Annual Dynamics)",
      last5y: "⏳ 5 Years (Trend 2021-2026)",
      all: "📚 All Historical Records"
    },
    livingCadenceLabel: "Living Synthesis Cadence",
    cadences: {
      continuous: "🔴 Continuous Streaming (Real-Time)",
      daily: "⏱️ Daily (24h)",
      weekly: "📆 Weekly (7d)",
      monthly: "📅 Monthly (30d)"
    },
    temporalTimeline: "Living Meta-Analysis Temporal Slider",
    playEvolution: "Play Timeline",
    pauseEvolution: "Pause",
    activeTemporalYear: "Surveillance Year",
    paradigmBannerTitle: "Paradigm Shift: Living Systematic Review vs Traditional Meta-Analysis",
    paradigmBannerDesc: "Traditional meta-analyses take 6 to 18 months to compile, during which biological pathogens, resistance genes, and outbreak dynamics have already evolved. M.V.O.G.O. recalibrates the pooled effect in real-time as clinical literature emerges.",

    // Geospatial Map
    mapTitle: "Global Geospatial Living Map & Outbreak Hotspots",
    mapSubtitle: "Dynamic geospatial tracking of pathogen burden and resistance extent",
    mapLegendTitle: "Epidemiological Alert Levels",
    mapRegions: {
      world: "World View",
      centralAfrica: "Central Africa & Gulf of Guinea",
      subSaharan: "Sub-Saharan Africa",
      globalSouth: "Global South (Africa & Asia)"
    },
    hotspotActive: "Active Emergence Hotspot",
    samplesTested: "Clinical Samples Tested",
    dominantTargetMarker: "Dominant Pathogen & Marker",
    filterThisRegion: "Filter this Region",
    liveStreamSync: "Living Stream Connected",
    regionalBreakdown: "Regional Geographic Breakdown",
    alertCritical: "Critical Alert (> 60%)",
    alertHigh: "High Alert (40-60%)",
    alertModerate: "Moderate Surveillance (20-40%)",
    alertStable: "Stable Zone (< 20%)",

    // Metrics
    metricPooledPrev: "Synthetic Pooled Prevalence",
    metricHeterogeneity: "Heterogeneity Index (I²)",
    metricValidatedCohorts: "Validated Cohorts",
    metricTotalN: "Cumulative Clinical Sample (N)",
    metricCochranQ: "Cochran's Q Statistic",
    metricTauSquared: "Between-Study Variance (Tau²)",
    metricPValueQ: "p-Value (Q Test)",

    // Chart Titles
    forestPlotTitle: "Interactive Forest Plot (DerSimonian-Laird Random-Effects Model)",
    targetFrequencyTitle: "Pathogen Target Frequency",
    geneFrequencyTitle: "Resistance Genes & Biomarkers Mapping",
    distributionTitle: "Prevalence Rate Distribution & Variability (%)",
    studiesLegend: "Included Studies",
    pooledDiamond: "Global Pooled Effect",
    prevRateAxis: "Prevalence Rate (%)",

    // PRISMA Flow
    prismaIdentification: "1. Identification",
    prismaScreening: "2. Screening",
    prismaEligibility: "3. Eligibility",
    prismaInclusion: "4. Inclusion",
    recordsIdentified: "Records Identified",
    recordsScreened: "Screened via M-Score",
    recordsEligible: "Dual AI Audit Passed",
    recordsIncluded: "Cohorts in Meta-Analysis",

    // Narrative Living Review
    narrativeTitle: "Living Systematic Review Synthesis",
    narrativeExecutive: "Executive Decision-Making Summary",
    narrativeEpidemio: "Epidemiological Patterns & Clinical Burden",
    narrativeMechanisms: "Molecular Mechanisms & Resistance Drivers",
    narrativeBias: "Methodological Quality & Risk of Bias",
    narrativePolicy: "Strategic Recommendations for African Health Systems",
    narrativeSurveillance: "Operational Surveillance & Monitoring Priorities",

    // Status Steps
    stepIngesting: "Lexical ingestion of public literature...",
    stepScreening: "PRISMA heuristic scoring & deduplication...",
    stepExtracting: "Deploying AI Agents (Extraction & 100% Purity Audit)...",
    stepSynthesizing: "Biostatistical DerSimonian-Laird synthesis & Living Review...",
    stepDone: "M.V.O.G.O. Protocol executed successfully.",
    stepError: "Error executing protocol.",

    // Radar
    radarTitle: "Global Epidemiological Radar (Live Feed)",
    radarSubtitle: "Latest indexed publications from PubMed / NCBI.",
    radarEmpty: "No recent publications detected.",

    // About Modal
    aboutTitle: "About M.V.O.G.O. Framework",
    aboutBody: "M.V.O.G.O. (Monitoring. Variability. to Objectify. Governance. Outcomes.) is a next-generation platform engineered by Dr. Mvogo Eloundou Guy Dieudonné in collaboration with Kesmonds International University (KIU), Institut des Sciences Psycho-Légales, and L'OT ENTREPRISE. It automates end-to-end living systematic reviews and meta-analyses to accelerate evidence-informed public health decisions across Africa.",
    aiDisclaimer: "AI Engine powered by Google Gemini and DerSimonian-Laird biostatistical core."
  }
};
