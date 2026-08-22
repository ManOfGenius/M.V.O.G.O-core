export type Language = 'fr' | 'en';

export type TimeWindow = 'realtime' | 'last30d' | 'last6m' | 'last1y' | 'last5y' | 'all';
export type UpdateCadence = 'continuous' | 'daily' | 'weekly' | 'monthly';

export interface GeoEpidemiologyNode {
  id: string;
  country: string;
  city?: string;
  countryCode: string;
  region: string;
  lat: number;
  lng: number;
  x?: number; // Optional projected coordinate (0-1000)
  y?: number; // Optional projected coordinate (0-500)
  focalCenters?: string[];
  pooledRate: number;
  totalN: number;
  studyCount: number;
  dominantTarget: string;
  dominantGene: string;
  alertLevel: 'critical' | 'high' | 'moderate' | 'stable';
  evolution: Array<{ year: number; rate: number; n: number }>;
  lastReportDate: string;
  activeHotspot: boolean;
}

export interface Article {
  id: string;
  title: string;
  abstract: string;
  source: 'PubMed' | 'EuropePMC' | 'SemanticScholar' | 'Local Lab';
  prisma: 'CRITICAL' | 'EXCLUDED' | 'SCREENING';
  url?: string;
  doi?: string;
  pmid?: string;
  authors?: string;
  year?: string;
  journal?: string;
  score?: number;
}

export interface ExtractedFinding {
  id: string;
  articleId: string;
  title: string;
  source: string;
  target: string; // Organism / Pathogen (e.g. Klebsiella pneumoniae)
  gene: string;   // Resistance marker (e.g. blaCTX-M, blaNDM, Pfcrt, kdr)
  nClean: number; // Sample size / Isolates
  rateClean: number; // Prevalence rate (0 to 1)
  url?: string;
  auditNotes?: string;
  confidence?: number;
}

export interface StudyStat {
  id: string;
  title: string;
  target: string;
  gene: string;
  n: number;
  p: number; // prevalence 0..1
  variance: number;
  weightFixed: number;
  weightRandom: number;
  ciLower: number;
  ciUpper: number;
  url?: string;
}

export interface MetaAnalysisResult {
  studies: StudyStat[];
  pooledP: number;
  ciLower: number;
  ciUpper: number;
  iSquared: number;
  qStat: number;
  df: number;
  tauSquared: number;
  pValueQ?: number;
  totalN: number;
  fixedP?: number;
}

export interface PrismaMetrics {
  identification: number;
  screening: number;
  screeningExcluded: number;
  eligibility: number;
  eligibilityExcluded: number;
  includedQualitative: number;
  includedQuantitative: number;
}

export interface NarrativeSynthesis {
  executiveSummary: string;
  epidemiologicalFindings: string;
  resistanceMechanisms: string;
  methodologicalAssessment: string;
  policyRecommendations: string[];
  surveillancePriorities: string[];
  generatedAt: string;
}

export interface IngestRequest {
  query: string;
  maxResults: number;
  thresholdScore: number;
  source: string;
  demoMode?: boolean;
  timeWindow?: TimeWindow;
}

export interface ExtractRequest {
  articles: Article[];
  targetLocation: string;
  topic?: string;
  topicCode?: string;
  timeWindow?: TimeWindow;
  language?: Language;
}
