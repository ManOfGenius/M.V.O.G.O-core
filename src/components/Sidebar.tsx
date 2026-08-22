import React, { useState } from 'react';
import {
  Globe,
  Upload,
  Cpu,
  Zap,
  Play,
  RotateCw,
  FileSpreadsheet,
  CheckCircle2,
  Sliders,
  Database,
  MapPin,
  Clock,
  Radio,
  History,
} from 'lucide-react';
import { Language, TimeWindow, UpdateCadence } from '../types';
import { translations } from '../utils/translations';

interface SidebarProps {
  lang: Language;
  dataSource: 'cloud' | 'local';
  setDataSource: (src: 'cloud' | 'local') => void;
  selectedTopic: string;
  setSelectedTopic: (topic: string) => void;
  selectedLocation: string;
  setSelectedLocation: (loc: string) => void;
  volume: number;
  setVolume: (v: number) => void;
  selectedNetwork: string;
  setSelectedNetwork: (net: string) => void;
  timeWindow: TimeWindow;
  setTimeWindow: (w: TimeWindow) => void;
  updateCadence: UpdateCadence;
  setUpdateCadence: (c: UpdateCadence) => void;
  rigorLevel: 'strict' | 'moderate' | 'broad';
  setRigorLevel: (r: 'strict' | 'moderate' | 'broad') => void;
  demoMode: boolean;
  setDemoMode: (d: boolean) => void;
  isDeploying: boolean;
  onDeploy: () => void;
  onFileUpload: (file: File) => void;
  uploadedFileName?: string;
  currentStepMessage?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  lang,
  dataSource,
  setDataSource,
  selectedTopic,
  setSelectedTopic,
  selectedLocation,
  setSelectedLocation,
  volume,
  setVolume,
  selectedNetwork,
  setSelectedNetwork,
  timeWindow,
  setTimeWindow,
  updateCadence,
  setUpdateCadence,
  rigorLevel,
  setRigorLevel,
  demoMode,
  setDemoMode,
  isDeploying,
  onDeploy,
  onFileUpload,
  uploadedFileName,
  currentStepMessage,
}) => {
  const t = translations[lang];
  const [dragOver, setDragOver] = useState(false);

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <aside className="w-full lg:w-76 xl:w-80 bg-white border-r border-slate-200 p-3.5 flex flex-col gap-3.5 shrink-0 overflow-y-auto max-h-none lg:max-h-[calc(100vh-85px)] shadow-xs">
      {/* SECTION 1: DATA ARCHITECTURE */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-indigo-700 font-mono text-[11px] uppercase tracking-wider font-bold pb-1.5 border-b border-slate-100">
          <Database className="w-3.5 h-3.5 text-indigo-600" />
          <span>{t.dataArchitecture}</span>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => setDataSource('cloud')}
            className={`flex items-center justify-center gap-1.5 p-2 rounded-lg border text-xs font-semibold transition-all ${
              dataSource === 'cloud'
                ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-xs'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-indigo-600" />
            <span>{lang === 'fr' ? 'Serveurs Cloud' : 'Global Cloud'}</span>
          </button>

          <button
            type="button"
            onClick={() => setDataSource('local')}
            className={`flex items-center justify-center gap-1.5 p-2 rounded-lg border text-xs font-semibold transition-all ${
              dataSource === 'local'
                ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-xs'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Upload className="w-3.5 h-3.5 text-indigo-600" />
            <span>{lang === 'fr' ? 'Lab Local' : 'Local Lab'}</span>
          </button>
        </div>
      </div>

      {/* SECTION 2: TEMPORAL PARAMETERS & LIVING CADENCE */}
      <div className="space-y-2.5 bg-indigo-50/50 border border-indigo-100 p-2.5 rounded-xl">
        <div className="flex items-center justify-between pb-1 border-b border-indigo-100">
          <div className="flex items-center gap-1.5 text-indigo-800 font-mono text-[11px] uppercase tracking-wider font-bold">
            <Clock className="w-3.5 h-3.5 text-indigo-600" />
            <span>{t.temporalSection}</span>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>

        {/* Time Window */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-700 mb-1">
            {t.timeWindowLabel}
          </label>
          <select
            value={timeWindow}
            onChange={(e) => setTimeWindow(e.target.value as TimeWindow)}
            className="w-full bg-white border border-indigo-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 transition-colors"
          >
            <option value="realtime">{t.timeWindows.realtime}</option>
            <option value="last30d">{t.timeWindows.last30d}</option>
            <option value="last6m">{t.timeWindows.last6m}</option>
            <option value="last1y">{t.timeWindows.last1y}</option>
            <option value="last5y">{t.timeWindows.last5y}</option>
            <option value="all">{t.timeWindows.all}</option>
          </select>
        </div>

        {/* Living Cadence */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-700 mb-1">
            {t.livingCadenceLabel}
          </label>
          <div className="grid grid-cols-2 gap-1">
            {(['continuous', 'daily', 'weekly', 'monthly'] as UpdateCadence[]).map((cad) => (
              <button
                key={cad}
                type="button"
                onClick={() => setUpdateCadence(cad)}
                className={`text-left px-2 py-1 rounded-md border text-[10px] font-medium transition-all ${
                  updateCadence === cad
                    ? 'bg-indigo-600 text-white font-bold border-indigo-700 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {t.cadences[cad].split(' ')[1] || t.cadences[cad]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3: EPIDEMIOLOGICAL PARAMETERS */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 text-indigo-700 font-mono text-[11px] uppercase tracking-wider font-bold pb-1.5 border-b border-slate-100">
          <Sliders className="w-3.5 h-3.5 text-indigo-600" />
          <span>{t.epiParameters}</span>
        </div>

        {dataSource === 'cloud' ? (
          <>
            {/* Research Axis */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                {t.researchAxis}
              </label>
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
              >
                <option value="amr">{t.topics.amr}</option>
                <option value="malaria">{t.topics.malaria}</option>
                <option value="nosocomial">{t.topics.nosocomial}</option>
                <option value="tb">{t.topics.tb}</option>
                <option value="cholera">{t.topics.cholera}</option>
              </select>
            </div>

            {/* Geographical Focus */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                <span>{t.geoFocus}</span>
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-colors"
              >
                <option value="cameroon">{t.locations.cameroon}</option>
                <option value="centralAfrica">{t.locations.centralAfrica}</option>
                <option value="nigeria">{t.locations.nigeria}</option>
                <option value="globalSouth">{t.locations.globalSouth}</option>
                <option value="southeastAsia">{t.locations.southeastAsia}</option>
                <option value="global">{t.locations.global}</option>
              </select>
            </div>

            {/* Ingestion Volume Slider */}
            <div>
              <div className="flex justify-between items-center text-[11px] font-semibold text-slate-700 mb-1">
                <span>{t.ingestionVolume}</span>
                <span className="font-mono text-indigo-700 font-bold bg-indigo-50 px-1.5 py-0.2 rounded border border-indigo-200">
                  {volume}
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="250"
                step="10"
                value={volume}
                onChange={(e) => setVolume(parseInt(e.target.value, 10))}
                className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-0.5 font-mono">
                <span>10</span>
                <span>100</span>
                <span>250</span>
              </div>
            </div>

            {/* Scientific Network Radio */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                {t.databaseNetwork}
              </label>
              <div className="grid grid-cols-2 gap-1">
                {['PubMed', 'Europe PMC', 'Semantic Scholar', 'Agrégation Mondiale'].map((net) => {
                  const label = net === 'Agrégation Mondiale' && lang === 'en' ? 'Global Aggregation' : net;
                  return (
                    <button
                      key={net}
                      type="button"
                      onClick={() => setSelectedNetwork(net)}
                      className={`text-left px-2 py-1.5 rounded-md border text-[11px] font-medium transition-all ${
                        selectedNetwork === net
                          ? 'bg-indigo-50 border-indigo-300 text-indigo-700 font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          /* LOCAL UPLOAD MODE */
          <div className="space-y-2.5">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleFileDrop}
              className={`border-2 border-dashed rounded-xl p-3 text-center transition-all ${
                dragOver
                  ? 'border-indigo-500 bg-indigo-50/50'
                  : 'border-slate-300 hover:border-indigo-400 bg-slate-50'
              }`}
            >
              <FileSpreadsheet className="w-6 h-6 mx-auto text-indigo-600 mb-1.5 opacity-90" />
              <p className="text-xs font-semibold text-slate-700 mb-0.5">{t.localUploadLabel}</p>
              <p className="text-[10px] text-slate-500 mb-2">CSV, TSV, JSON (Title & Abstract)</p>
              <label className="inline-block px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-300 rounded-md text-xs font-semibold text-indigo-700 cursor-pointer transition-colors shadow-xs">
                {lang === 'fr' ? 'Parcourir...' : 'Browse files...'}
                <input
                  type="file"
                  accept=".csv,.txt,.json,.tsv"
                  onChange={(e) => e.target.files?.[0] && onFileUpload(e.target.files[0])}
                  className="hidden"
                />
              </label>
            </div>

            {uploadedFileName && (
              <div className="flex items-center gap-1.5 p-2 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">{uploadedFileName}</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                <span>{t.geoFocus}</span>
              </label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
              >
                <option value="cameroon">{t.locations.cameroon}</option>
                <option value="centralAfrica">{t.locations.centralAfrica}</option>
                <option value="nigeria">{t.locations.nigeria}</option>
                <option value="globalSouth">{t.locations.globalSouth}</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 4: AI & PRISMA CALIBRATION */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-indigo-700 font-mono text-[11px] uppercase tracking-wider font-bold pb-1.5 border-b border-slate-100">
          <Cpu className="w-3.5 h-3.5 text-indigo-600" />
          <span>{t.aiCalibration}</span>
        </div>

        {/* Rigor Level */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-700 mb-1">
            {t.prismaRigor}
          </label>
          <select
            value={rigorLevel}
            onChange={(e) => setRigorLevel(e.target.value as any)}
            className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-indigo-500"
          >
            <option value="strict">{t.rigors.strict}</option>
            <option value="moderate">{t.rigors.moderate}</option>
            <option value="broad">{t.rigors.broad}</option>
          </select>
        </div>

        {/* Demo Fast-Track Toggle */}
        <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1 text-xs font-semibold text-slate-800">
              <Zap className="w-3.5 h-3.5 text-amber-600" />
              <span>{t.quickDemo}</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-0.5 max-w-[170px]">
              {t.quickDemoDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDemoMode(!demoMode)}
            className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors ${
              demoMode ? 'bg-indigo-600' : 'bg-slate-300'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-xs transform transition-transform ${
                demoMode ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* ACTION: DEPLOY PROTOCOL BUTTON */}
      <div className="mt-auto pt-2 border-t border-slate-200">
        {isDeploying && currentStepMessage && (
          <div className="mb-2 p-2 bg-indigo-50 border border-indigo-200 rounded-lg text-xs text-indigo-800 flex items-center gap-2 font-medium">
            <RotateCw className="w-3.5 h-3.5 animate-spin text-indigo-600 shrink-0" />
            <span className="leading-tight">{currentStepMessage}</span>
          </div>
        )}

        <button
          type="button"
          onClick={onDeploy}
          disabled={isDeploying}
          className="w-full bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold py-2.5 px-3 rounded-lg shadow-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xs uppercase tracking-wider flex items-center justify-center gap-2"
        >
          {isDeploying ? (
            <>
              <RotateCw className="w-4 h-4 animate-spin" />
              <span>{t.deploying}</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              <span>{t.deployProtocol}</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

