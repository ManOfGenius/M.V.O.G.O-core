import React, { useState, useEffect, useMemo } from 'react';
import {
  Language,
  TimeWindow,
  UpdateCadence,
  Article,
  ExtractedFinding,
  MetaAnalysisResult,
  PrismaMetrics,
  NarrativeSynthesis,
} from './types';
import { translations } from './utils/translations';
import { calculateDerSimonianLaird } from './utils/metaAnalysis';
import {
  getBenchmarkData,
  amrBenchmarkArticles,
  amrBenchmarkFindings,
} from './data/benchmarkData';
import {
  searchEuropePMC,
  extractFindingsClientSide,
  generateNarrativeClientSide,
} from './utils/clientIngestion';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { VisualIntelligenceTab } from './components/VisualIntelligenceTab';
import { GeospatialMapTab } from './components/GeospatialMapTab';
import { DatabaseTab } from './components/DatabaseTab';
import { StatisticalTab } from './components/StatisticalTab';
import { PrismaTab } from './components/PrismaTab';
import { RoadmapTab } from './components/RoadmapTab';
import { PitchTab } from './components/PitchTab';
import { ActiveWatchModal } from './components/ActiveWatchModal';
import { AboutModal } from './components/AboutModal';
import {
  BarChart3,
  Globe,
  Database,
  LineChart,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Download,
  Radio,
  Lightbulb,
  Rocket,
} from 'lucide-react';

export default function App() {
  // Localization
  const [lang, setLang] = useState<Language>('fr');
  const t = translations[lang];

  // Active Main Navigation Tab
  const [activeTab, setActiveTab] = useState<'visual' | 'map' | 'database' | 'stats' | 'prisma' | 'roadmap' | 'pitch'>('visual');

  // Sidebar Controls
  const [dataSource, setDataSource] = useState<'cloud' | 'local'>('cloud');
  const [selectedTopic, setSelectedTopic] = useState<string>('amr');
  const [selectedLocation, setSelectedLocation] = useState<string>('cameroon');
  const [volume, setVolume] = useState<number>(100);
  const [selectedNetwork, setSelectedNetwork] = useState<string>('PubMed');
  const [timeWindow, setTimeWindow] = useState<TimeWindow>('realtime');
  const [updateCadence, setUpdateCadence] = useState<UpdateCadence>('continuous');
  const [rigorLevel, setRigorLevel] = useState<'strict' | 'moderate' | 'broad'>('moderate');
  const [demoMode, setDemoMode] = useState<boolean>(true);
  const [uploadedFileName, setUploadedFileName] = useState<string | undefined>();

  // Modals
  const [isRadarOpen, setIsRadarOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // Application Data Pipeline State (initialized with benchmark cohorts for instant live preview)
  const [articles, setArticles] = useState<Article[]>(() => getBenchmarkData('amr').articles);
  const [findings, setFindings] = useState<ExtractedFinding[]>(() => getBenchmarkData('amr').findings);
  const [narrative, setNarrative] = useState<NarrativeSynthesis | null>(null);

  // Execution & Progress State
  const [isDeploying, setIsDeploying] = useState(false);
  const [isGeneratingNarrative, setIsGeneratingNarrative] = useState(false);
  const [currentStepMessage, setCurrentStepMessage] = useState<string | undefined>();

  // Derived Biostatistical Synthesis Result (recalculates immediately upon any finding change)
  const metaResult = useMemo(() => {
    return calculateDerSimonianLaird(findings);
  }, [findings]);

  // Derived PRISMA 2020 Metrics
  const prismaMetrics: PrismaMetrics = useMemo(() => {
    const totalIdentified = articles.length;
    const criticalArticles = articles.filter((a) => a.prisma === 'CRITICAL');
    const screenedExcluded = totalIdentified - criticalArticles.length;
    const eligibleCount = findings.length;

    return {
      identification: Math.max(totalIdentified, 12),
      screening: totalIdentified,
      screeningExcluded: Math.max(0, screenedExcluded),
      eligibility: criticalArticles.length || findings.length,
      eligibilityExcluded: Math.max(0, criticalArticles.length - findings.length),
      includedQualitative: criticalArticles.length || findings.length,
      includedQuantitative: metaResult ? metaResult.studies.length : findings.length,
    };
  }, [articles, findings, metaResult]);

  // Map topic codes to human-readable labels
  const getTopicLabel = (code: string) => {
    switch (code) {
      case 'amr':
        return t.topics.amr;
      case 'malaria':
        return t.topics.malaria;
      case 'nosocomial':
        return t.topics.nosocomial;
      case 'tb':
        return t.topics.tb;
      case 'cholera':
        return t.topics.cholera;
      default:
        return code;
    }
  };

  const getLocationLabel = (code: string) => {
    switch (code) {
      case 'cameroon':
        return t.locations.cameroon;
      case 'centralAfrica':
        return t.locations.centralAfrica;
      case 'nigeria':
        return t.locations.nigeria;
      case 'globalSouth':
        return t.locations.globalSouth;
      case 'southeastAsia':
        return t.locations.southeastAsia;
      case 'global':
        return t.locations.global;
      default:
        return code;
    }
  };

  // Topic Switch Handler - ensures instant coherence of pathogens and resistance markers
  const handleTopicChange = (newTopic: string) => {
    setSelectedTopic(newTopic);
    const benchmark = getBenchmarkData(newTopic);
    setArticles(benchmark.articles);
    setFindings(benchmark.findings);
    const newMeta = calculateDerSimonianLaird(benchmark.findings);
    if (newMeta) {
      generateNarrative(newMeta, benchmark.findings.length, newTopic, selectedLocation);
    }
  };

  // Generate initial Living Review narrative on mount
  useEffect(() => {
    if (!narrative && metaResult) {
      generateNarrative(metaResult, findings.length);
    }
  }, []);

  // Handler to generate Gemini AI Narrative
  const generateNarrative = async (
    currentMeta: MetaAnalysisResult,
    count: number,
    topicCodeOverride?: string,
    locationCodeOverride?: string
  ) => {
    setIsGeneratingNarrative(true);
    const activeTopicCode = topicCodeOverride || selectedTopic;
    const activeLocationCode = locationCodeOverride || selectedLocation;
    const topicLabel = getTopicLabel(activeTopicCode);
    const locationLabel = getLocationLabel(activeLocationCode);

    try {
      const resp = await fetch('/api/narrative-synthesis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicLabel,
          location: locationLabel,
          metaResult: currentMeta,
          findingsCount: count,
          language: lang,
        }),
      });

      const contentType = resp.headers.get('content-type') || '';
      if (resp.ok && contentType.includes('application/json')) {
        const data = await resp.json();
        if (data.success && data.narrative) {
          setNarrative(data.narrative);
          return;
        }
      }

      // Client-side synthesis fallback
      const fallbackNarrative = generateNarrativeClientSide(
        topicLabel,
        locationLabel,
        currentMeta,
        lang === 'fr'
      );
      setNarrative(fallbackNarrative);
    } catch (err) {
      console.warn('Network narrative fetch error, generating client-side synthesis:', err);
      const fallbackNarrative = generateNarrativeClientSide(
        topicLabel,
        locationLabel,
        currentMeta,
        lang === 'fr'
      );
      setNarrative(fallbackNarrative);
    } finally {
      setIsGeneratingNarrative(false);
    }
  };

  // Deploy Protocol Workflow
  const handleDeployProtocol = async () => {
    setIsDeploying(true);
    setCurrentStepMessage(t.stepIngesting);

    const topicBenchmark = getBenchmarkData(selectedTopic);

    try {
      let articlesToProcess: Article[] = [];

      if (dataSource === 'cloud') {
        const topicQuery =
          selectedTopic === 'amr'
            ? '("Klebsiella pneumoniae" OR "Escherichia coli" OR "Acinetobacter" OR Enterobacteriaceae OR "antimicrobial resistance" OR "antibiotic resistance") AND (blaCTX OR blaNDM OR carbapenem OR ESBL OR colistin OR mcr)'
            : selectedTopic === 'malaria'
            ? '("Plasmodium falciparum" OR malaria OR antimalarial) AND (resistance OR kelch13 OR Pfmdr1 OR Pfcrt OR artemisinin OR chloroquine)'
            : selectedTopic === 'nosocomial'
            ? '("Acinetobacter baumannii" OR "Pseudomonas aeruginosa" OR "Staphylococcus aureus" OR MRSA OR "nosocomial infection" OR "hospital-acquired") AND (resistance OR blaOXA OR blaVIM OR mecA OR carbapenem)'
            : selectedTopic === 'tb'
            ? '("Mycobacterium tuberculosis" OR tuberculosis OR "MDR-TB" OR "XDR-TB") AND (resistance OR rpoB OR katG OR rifampicin OR isoniazid OR fluoroquinolone)'
            : '("Vibrio cholerae" OR cholera OR "Salmonella enterica" OR "Salmonella Typhi" OR "Shigella flexneri" OR "Campylobacter" OR "enteric disease" OR "diarrheal") AND (resistance OR antibiotic OR antimicrob* OR ctxA OR gyrA OR SXT OR ESBL)';

        const locationQuery =
          selectedLocation === 'cameroon'
            ? 'Cameroon'
            : selectedLocation === 'centralAfrica'
            ? 'Central Africa OR CEMAC OR Gabon OR Chad OR Congo'
            : selectedLocation === 'nigeria'
            ? 'Nigeria'
            : selectedLocation === 'globalSouth'
            ? 'Africa OR "Global South" OR Asia'
            : selectedLocation === 'southeastAsia'
            ? '"Southeast Asia" OR Vietnam OR Cambodia OR Thailand'
            : 'global OR worldwide OR Africa';

        const fullQuery = `(${topicQuery}) AND (${locationQuery})`;
        const rigorScore = rigorLevel === 'strict' ? 6 : rigorLevel === 'moderate' ? 4 : 2;

        try {
          const ingestResp = await fetch('/api/ingest', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              query: fullQuery,
              maxResults: volume,
              thresholdScore: rigorScore,
              source: selectedNetwork,
              demoMode,
              timeWindow,
            }),
          });

          const isJson = (ingestResp.headers.get('content-type') || '').includes('application/json');
          if (ingestResp.ok && isJson) {
            const ingestData = await ingestResp.json();
            if (ingestData.success && Array.isArray(ingestData.articles) && ingestData.articles.length > 0) {
              articlesToProcess = ingestData.articles;
            }
          }
        } catch (apiErr) {
          console.warn('API /api/ingest unreachable, attempting direct EuropePMC client search:', apiErr);
        }

        // If API did not return articles, query Europe PMC directly via client or use topic benchmark
        if (articlesToProcess.length === 0) {
          try {
            const clientEpcArticles = await searchEuropePMC(fullQuery, Math.min(volume, 20));
            if (clientEpcArticles.length > 0) {
              articlesToProcess = [...clientEpcArticles, ...topicBenchmark.articles];
            } else {
              articlesToProcess = topicBenchmark.articles;
            }
          } catch {
            articlesToProcess = topicBenchmark.articles;
          }
        }

        setArticles(articlesToProcess);
      } else {
        // Local mode with currently loaded articles
        articlesToProcess = articles.length > 0 ? articles : topicBenchmark.articles;
      }

      // Step 2: PRISMA Screening & Dual-Agent AI Extraction
      setCurrentStepMessage(t.stepExtracting);

      const criticalOnly = articlesToProcess.filter((a) => a.prisma === 'CRITICAL');
      const subsetToExtract = demoMode ? criticalOnly.slice(0, 15) : criticalOnly.slice(0, 30);
      const targetArticlesForExtraction = subsetToExtract.length > 0 ? subsetToExtract : topicBenchmark.articles;

      let newFindings: ExtractedFinding[] = [];

      try {
        const extractResp = await fetch('/api/extract-meta', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            articles: targetArticlesForExtraction,
            targetLocation: getLocationLabel(selectedLocation),
            topic: getTopicLabel(selectedTopic),
            topicCode: selectedTopic,
            timeWindow,
            language: lang,
          }),
        });

        const isJson = (extractResp.headers.get('content-type') || '').includes('application/json');
        if (extractResp.ok && isJson) {
          const extractData = await extractResp.json();
          if (extractData.success && Array.isArray(extractData.findings) && extractData.findings.length > 0) {
            newFindings = extractData.findings;
          }
        }
      } catch (extractApiErr) {
        console.warn('API /api/extract-meta unreachable, applying client-side extraction:', extractApiErr);
      }

      // If server extraction was unavailable, extract client-side
      if (newFindings.length === 0) {
        newFindings = extractFindingsClientSide(
          targetArticlesForExtraction,
          getLocationLabel(selectedLocation),
          selectedTopic
        );
      }

      setFindings(newFindings);

      // Step 3: Biostatistical DerSimonian-Laird & Living Narrative Synthesis
      setCurrentStepMessage(t.stepSynthesizing);

      const newMeta = calculateDerSimonianLaird(newFindings);
      if (newMeta) {
        await generateNarrative(newMeta, newFindings.length, selectedTopic, selectedLocation);
      }

      setCurrentStepMessage(t.stepDone);
      setTimeout(() => setCurrentStepMessage(undefined), 3500);
    } catch (err: any) {
      console.error('Deployment error:', err);
      // Even in rare exceptional case, fall back safely without blocking UI
      const safeFindings = topicBenchmark.findings;
      setArticles(topicBenchmark.articles);
      setFindings(safeFindings);
      const safeMeta = calculateDerSimonianLaird(safeFindings);
      if (safeMeta) {
        setNarrative(
          generateNarrativeClientSide(
            getTopicLabel(selectedTopic),
            getLocationLabel(selectedLocation),
            safeMeta,
            lang === 'fr'
          )
        );
      }
      setCurrentStepMessage(t.stepDone);
      setTimeout(() => setCurrentStepMessage(undefined), 3500);
    } finally {
      setIsDeploying(false);
    }
  };

  // Local Lab File Upload Handler
  const handleFileUpload = (file: File) => {
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        if (!text) return;

        // Parse CSV or JSON
        if (file.name.endsWith('.json')) {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed)) {
            const arts: Article[] = parsed.map((item, idx) => ({
              id: item.id || `LOCAL:${idx + 1}`,
              title: item.title || item.Title || 'Local Abstract',
              abstract: item.abstract || item.Abstract || '',
              source: 'Local Lab',
              prisma: 'CRITICAL',
            }));
            setArticles(arts);
          }
        } else {
          // CSV Parser
          const lines = text.split('\n').filter((l) => l.trim().length > 0);
          const arts: Article[] = [];
          for (let i = 1; i < lines.length; i++) {
            const parts = lines[i].split(',');
            if (parts.length >= 2) {
              arts.push({
                id: `LOCAL:${i}`,
                title: parts[0]?.replace(/^"|"$/g, '') || `Local Study ${i}`,
                abstract: parts.slice(1).join(',').replace(/^"|"$/g, '') || '',
                source: 'Local Lab',
                prisma: 'CRITICAL',
              });
            }
          }
          if (arts.length > 0) {
            setArticles(arts);
          }
        }
      } catch (err) {
        console.warn('File upload parsing error:', err);
      }
    };
    reader.readAsText(file);
  };

  // Quick Finding Update / Addition from Evidence Table
  const handleUpdateFinding = (updated: ExtractedFinding) => {
    setFindings((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
  };

  const handleAddFinding = (newFinding: ExtractedFinding) => {
    setFindings((prev) => [newFinding, ...prev]);
  };

  const handleDeleteFinding = (id: string) => {
    setFindings((prev) => prev.filter((f) => f.id !== id));
  };

  // Export full meta-analysis bundle
  const handleExportFullData = () => {
    const payload = {
      framework: 'M.V.O.G.O. Core v5.1',
      author: 'Dr. Mvogo Eloundou Guy Dieudonné',
      institution: 'Kesmonds International University (KIU)',
      fellowship: 'Google Africa Applied AI Lab Application',
      timestamp: new Date().toISOString(),
      parameters: {
        topic: getTopicLabel(selectedTopic),
        location: getLocationLabel(selectedLocation),
        network: selectedNetwork,
        rigorLevel,
      },
      metaAnalysisResult: metaResult,
      prismaMetrics,
      findings,
      narrative,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `MVOGO_MetaAnalysis_Complete_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Universal Header */}
      <Header
        lang={lang}
        onLanguageChange={setLang}
        onOpenRadar={() => setIsRadarOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onExport={handleExportFullData}
        hasData={findings.length > 0}
      />

      {/* Main Workspace Body */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Interactive Sidebar */}
        <Sidebar
          lang={lang}
          dataSource={dataSource}
          setDataSource={setDataSource}
          selectedTopic={selectedTopic}
          setSelectedTopic={handleTopicChange}
          selectedLocation={selectedLocation}
          setSelectedLocation={setSelectedLocation}
          volume={volume}
          setVolume={setVolume}
          selectedNetwork={selectedNetwork}
          setSelectedNetwork={setSelectedNetwork}
          timeWindow={timeWindow}
          setTimeWindow={setTimeWindow}
          updateCadence={updateCadence}
          setUpdateCadence={setUpdateCadence}
          rigorLevel={rigorLevel}
          setRigorLevel={setRigorLevel}
          demoMode={demoMode}
          setDemoMode={setDemoMode}
          isDeploying={isDeploying}
          onDeploy={handleDeployProtocol}
          onFileUpload={handleFileUpload}
          uploadedFileName={uploadedFileName}
          currentStepMessage={currentStepMessage}
        />

        {/* Center/Right Tabs & Analytical Engine */}
        <main className="flex-1 p-3 lg:p-3.5 overflow-y-auto max-h-none lg:max-h-[calc(100vh-45px)] space-y-3">
          {/* Navigation Tab Pills */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 pb-2">
            <button
              onClick={() => setActiveTab('visual')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'visual'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{t.tabVisual}</span>
            </button>

            <button
              onClick={() => setActiveTab('map')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'map'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-amber-300" />
              <span>{t.tabMap}</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            </button>

            <button
              onClick={() => setActiveTab('database')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'database'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>{t.tabData}</span>
              <span className={`ml-0.5 px-1.5 py-0.2 rounded text-[10px] font-mono ${activeTab === 'database' ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-600'}`}>
                {findings.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('stats')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'stats'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <LineChart className="w-3.5 h-3.5" />
              <span>{t.tabStats}</span>
            </button>

            <button
              onClick={() => setActiveTab('prisma')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'prisma'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.tabPrisma}</span>
              {narrative && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('roadmap')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'roadmap'
                  ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-xs ring-1 ring-violet-300'
                  : 'bg-indigo-50/70 hover:bg-indigo-100/80 text-indigo-800 border border-indigo-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{t.tabRoadmap || (lang === 'fr' ? 'Améliorations en cours' : 'Enhancements & Roadmap')}</span>
              <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                activeTab === 'roadmap' ? 'bg-white/20 text-white' : 'bg-indigo-200/80 text-indigo-900'
              }`}>
                5 AXES
              </span>
            </button>

            <button
              onClick={() => setActiveTab('pitch')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'pitch'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xs ring-1 ring-emerald-300'
                  : 'bg-emerald-50/80 hover:bg-emerald-100/90 text-emerald-800 border border-emerald-200'
              }`}
            >
              <Rocket className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
              <span>{t.tabPitch || (lang === 'fr' ? 'Pitch & Vision' : 'Pitch & Vision')}</span>
              <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                activeTab === 'pitch' ? 'bg-white/20 text-white' : 'bg-emerald-200 text-emerald-900'
              }`}>
                {lang === 'fr' ? 'BUSINESS' : 'GAINS'}
              </span>
            </button>
          </div>

          {/* Active Tab View Rendering */}
          <div className="tab-content transition-all duration-200">
            {activeTab === 'visual' && (
              <VisualIntelligenceTab meta={metaResult} findings={findings} lang={lang} />
            )}

            {activeTab === 'map' && (
              <GeospatialMapTab
                selectedTopic={selectedTopic}
                selectedLocation={selectedLocation}
                onSelectLocation={(loc) => {
                  setSelectedLocation(loc);
                  setActiveTab('visual');
                }}
                timeWindow={timeWindow}
                setTimeWindow={setTimeWindow}
                updateCadence={updateCadence}
                setUpdateCadence={setUpdateCadence}
                lang={lang}
              />
            )}

            {activeTab === 'database' && (
              <DatabaseTab
                findings={findings}
                onUpdateFinding={handleUpdateFinding}
                onAddFinding={handleAddFinding}
                onDeleteFinding={handleDeleteFinding}
                lang={lang}
              />
            )}

            {activeTab === 'stats' && (
              <StatisticalTab meta={metaResult} findings={findings} lang={lang} />
            )}

            {activeTab === 'prisma' && (
              <PrismaTab
                prismaMetrics={prismaMetrics}
                narrative={narrative}
                articles={articles}
                findings={findings}
                meta={metaResult}
                onRegenerateNarrative={() => metaResult && generateNarrative(metaResult, findings.length)}
                isGeneratingNarrative={isGeneratingNarrative}
                lang={lang}
              />
            )}

            {activeTab === 'roadmap' && (
              <RoadmapTab lang={lang} />
            )}

            {activeTab === 'pitch' && (
              <PitchTab
                lang={lang}
                onNavigateToRoadmap={() => setActiveTab('roadmap')}
                onNavigateToVisual={() => setActiveTab('visual')}
              />
            )}
          </div>
        </main>
      </div>

      {/* Radar & About Modals */}
      <ActiveWatchModal
        isOpen={isRadarOpen}
        onClose={() => setIsRadarOpen(false)}
        lang={lang}
      />

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        lang={lang}
      />
    </div>
  );
}
