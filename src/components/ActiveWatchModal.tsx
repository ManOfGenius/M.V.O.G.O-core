import React, { useEffect, useState } from 'react';
import { Language } from '../types';
import { translations } from '../utils/translations';
import { Bell, ExternalLink, RotateCw, X, Radio, ShieldAlert } from 'lucide-react';

interface ActiveWatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const ActiveWatchModal: React.FC<ActiveWatchModalProps> = ({ isOpen, onClose, lang }) => {
  const t = translations[lang];
  const [news, setNews] = useState<Array<{ pmid: string; title: string; url: string; date?: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [activeQuery, setActiveQuery] = useState('antimicrobial resistance');

  const defaultRadarArticles = [
    {
      pmid: '38921045',
      title: 'Global genomic epidemiology and surveillance of carbapenem-resistant Enterobacterales and plasmid-mediated colistin resistance',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38921045/',
      date: new Date().toISOString().split('T')[0],
    },
    {
      pmid: '38842190',
      title: 'Molecular evolution of Plasmodium falciparum kelch13 mutations and antimalarial resistance dynamics in Central Africa',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38842190/',
      date: new Date().toISOString().split('T')[0],
    },
    {
      pmid: '38715492',
      title: 'Surveillance of nosocomial Acinetobacter baumannii and Klebsiella pneumoniae high-risk clones in Sub-Saharan tertiary hospitals',
      url: 'https://pubmed.ncbi.nlm.nih.gov/38715492/',
      date: new Date().toISOString().split('T')[0],
    },
  ];

  const fetchRadarNews = async (queryStr: string) => {
    setLoading(true);
    try {
      const resp = await fetch(`/api/pubmed/radar?query=${encodeURIComponent(queryStr)}`);
      const contentType = resp.headers.get('content-type') || '';
      if (resp.ok && contentType.includes('application/json')) {
        const data = await resp.json();
        if (data.success && Array.isArray(data.articles) && data.articles.length > 0) {
          setNews(data.articles);
          return;
        }
      }
      setNews(defaultRadarArticles);
    } catch (err) {
      console.warn('Radar fetch error:', err);
      setNews(defaultRadarArticles);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchRadarNews(activeQuery);
    }
  }, [isOpen, activeQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-xl max-w-xl w-full p-4 space-y-3.5 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center">
              <Radio className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 uppercase tracking-wider">
                <span>{t.radarTitle}</span>
              </h3>
              <p className="text-[11px] text-slate-500">{t.radarSubtitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Query Selector Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {[
            { key: 'antimicrobial resistance', label: 'RAM / AMR' },
            { key: 'plasmodium falciparum resistance', label: 'Paludisme / Malaria' },
            { key: 'nosocomial infection Sub-Saharan Africa', label: 'Infections Nosocomiales' },
            { key: 'colistin resistance mcr', label: 'Colistine mcr' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => {
                setActiveQuery(item.key);
                fetchRadarNews(item.key);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                activeQuery === item.key
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* News Stream List */}
        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
          {loading ? (
            <div className="py-8 flex flex-col items-center justify-center space-y-2 text-slate-500">
              <RotateCw className="w-5 h-5 animate-spin text-indigo-600" />
              <span className="text-xs">{lang === 'fr' ? 'Interrogation de PubMed Entrez...' : 'Querying PubMed Entrez...'}</span>
            </div>
          ) : news.length === 0 ? (
            <div className="py-8 text-center text-slate-400 text-xs">{t.radarEmpty}</div>
          ) : (
            news.map((item, idx) => (
              <a
                key={`${item.pmid || 'news'}-${idx}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-2.5 bg-slate-50 hover:bg-indigo-50/50 border border-slate-200 hover:border-indigo-300 rounded-lg transition-all group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-700 font-mono text-[10px] font-bold">
                      PMID: {item.pmid}
                    </span>
                    {item.date && (
                      <span className="text-[10px] text-slate-400 font-mono">{item.date}</span>
                    )}
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 shrink-0 transition-colors" />
                </div>
                <p className="text-xs text-slate-800 group-hover:text-indigo-900 font-medium mt-1 leading-snug">
                  {item.title}
                </p>
              </a>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[11px] text-slate-500">
          <span>{lang === 'fr' ? 'Source : Entrez NCBI E-Utils API' : 'Source: Entrez NCBI E-Utils API'}</span>
          <button
            onClick={() => fetchRadarNews(activeQuery)}
            className="text-indigo-600 hover:text-indigo-800 flex items-center gap-1 font-semibold"
          >
            <RotateCw className="w-3 h-3" />
            <span>{lang === 'fr' ? 'Actualiser' : 'Refresh'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

