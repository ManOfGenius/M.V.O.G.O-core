import React, { useState, useMemo } from 'react';
import { ExtractedFinding, Language } from '../types';
import { translations } from '../utils/translations';
import { Search, Filter, ExternalLink, Download, Plus, Edit2, Check, X, ShieldCheck } from 'lucide-react';

interface DatabaseTabProps {
  findings: ExtractedFinding[];
  onUpdateFinding: (updated: ExtractedFinding) => void;
  onAddFinding: (newFinding: ExtractedFinding) => void;
  onDeleteFinding: (id: string) => void;
  lang: Language;
}

export const DatabaseTab: React.FC<DatabaseTabProps> = ({
  findings,
  onUpdateFinding,
  onAddFinding,
  onDeleteFinding,
  lang,
}) => {
  const t = translations[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [targetFilter, setTargetFilter] = useState('ALL');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<ExtractedFinding>>({});
  const [showAddModal, setShowAddModal] = useState(false);
  const [newForm, setNewForm] = useState<Partial<ExtractedFinding>>({
    target: '',
    gene: '',
    nClean: 100,
    rateClean: 0.5,
    source: 'Local Lab',
    title: 'Manual Laboratory Finding',
    articleId: 'LAB-MANUAL',
  });

  const uniqueTargets = useMemo(() => {
    const s = new Set<string>();
    findings.forEach((f) => s.add(f.target));
    return Array.from(s);
  }, [findings]);

  const filtered = useMemo(() => {
    return findings.filter((f) => {
      const matchSearch =
        searchTerm === '' ||
        f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.gene.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.articleId.toLowerCase().includes(searchTerm.toLowerCase());

      const matchTarget = targetFilter === 'ALL' || f.target === targetFilter;
      return matchSearch && matchTarget;
    });
  }, [findings, searchTerm, targetFilter]);

  const handleStartEdit = (f: ExtractedFinding) => {
    setEditingId(f.id);
    setEditForm({ ...f });
  };

  const handleSaveEdit = () => {
    if (editingId && editForm.target && editForm.gene) {
      onUpdateFinding(editForm as ExtractedFinding);
      setEditingId(null);
    }
  };

  const handleSaveNew = () => {
    if (newForm.target && newForm.gene && newForm.nClean && newForm.rateClean !== undefined) {
      const created: ExtractedFinding = {
        id: `EXT-MANUAL-${Date.now()}`,
        articleId: newForm.articleId || 'LAB-MANUAL',
        title: newForm.title || 'Laboratory Entry',
        source: newForm.source || 'Local Lab',
        target: newForm.target,
        gene: newForm.gene,
        nClean: Number(newForm.nClean),
        rateClean: Number(newForm.rateClean) > 1 ? Number(newForm.rateClean) / 100 : Number(newForm.rateClean),
        auditNotes: 'Verified manual entry by researcher',
        confidence: 1.0,
      };
      onAddFinding(created);
      setShowAddModal(false);
      setNewForm({
        target: '',
        gene: '',
        nClean: 100,
        rateClean: 0.5,
        source: 'Local Lab',
        title: 'Manual Laboratory Finding',
        articleId: 'LAB-MANUAL',
      });
    }
  };

  const exportCsv = () => {
    const headers = ['ID', 'ArticleID', 'Title', 'Source', 'Target', 'Gene', 'N', 'PrevalenceRate', 'URL'];
    const rows = filtered.map((f) => [
      f.id,
      `"${f.articleId}"`,
      `"${f.title.replace(/"/g, '""')}"`,
      f.source,
      `"${f.target}"`,
      `"${f.gene}"`,
      f.nClean,
      (f.rateClean * 100).toFixed(2) + '%',
      f.url || '',
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `MVOGO_Evidence_Matrix_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-3">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang === 'fr' ? 'Rechercher titre, gène, souche...' : 'Search title, gene, strain...'}
              className="bg-slate-50 border border-slate-300 rounded-lg pl-8 pr-2.5 py-1 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white w-60"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-indigo-600" />
            <select
              value={targetFilter}
              onChange={(e) => setTargetFilter(e.target.value)}
              className="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-xs text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
            >
              <option value="ALL">{lang === 'fr' ? 'Tous les Microbes' : 'All Targets'}</option>
              {uniqueTargets.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{lang === 'fr' ? 'Ajouter Donnée' : 'Add Cohort'}</span>
          </button>

          <button
            onClick={exportCsv}
            className="flex items-center gap-1 px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold shadow-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-indigo-600" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-xs">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200 text-[11px] uppercase tracking-wider">
              <th className="py-2.5 px-3.5">{lang === 'fr' ? 'Source / ID' : 'Source / ID'}</th>
              <th className="py-2.5 px-3.5">{lang === 'fr' ? 'Cible Pathogène' : 'Pathogen Target'}</th>
              <th className="py-2.5 px-3.5">{lang === 'fr' ? 'Gène / Marqueur' : 'Gene / Marker'}</th>
              <th className="py-2.5 px-3.5 font-mono">{lang === 'fr' ? 'Échantillon (N)' : 'Sample (N)'}</th>
              <th className="py-2.5 px-3.5 font-mono">{lang === 'fr' ? 'Taux de Prévalence' : 'Prevalence Rate'}</th>
              <th className="py-2.5 px-3.5">{lang === 'fr' ? 'Audit & Titre' : 'Audit & Title'}</th>
              <th className="py-2.5 px-3.5 text-right">{lang === 'fr' ? 'Actions' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-400">
                  {lang === 'fr' ? 'Aucune donnée correspondante.' : 'No matching records found.'}
                </td>
              </tr>
            ) : (
              filtered.map((item, idx) => {
                const isEditing = editingId === item.id;
                return (
                  <tr
                    key={`${item.id}-${idx}`}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'
                    }`}
                  >
                    {/* Source & ID */}
                    <td className="py-2 px-3.5 font-mono text-slate-700">
                      <div className="font-bold text-indigo-700 text-[11px]">{item.articleId}</div>
                      <div className="text-[10px] text-slate-500">{item.source}</div>
                    </td>

                    {/* Target */}
                    <td className="py-2 px-3.5">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editForm.target || ''}
                          onChange={(e) => setEditForm({ ...editForm, target: e.target.value })}
                          className="bg-white border border-indigo-500 rounded px-2 py-0.5 text-xs text-slate-800 w-full"
                        />
                      ) : (
                        <span className="font-semibold text-slate-900 italic">{item.target}</span>
                      )}
                    </td>

                    {/* Gene */}
                    <td className="py-2 px-3.5">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editForm.gene || ''}
                          onChange={(e) => setEditForm({ ...editForm, gene: e.target.value })}
                          className="bg-white border border-indigo-500 rounded px-2 py-0.5 text-xs text-slate-800 w-full"
                        />
                      ) : (
                        <span className="px-1.5 py-0.5 rounded bg-rose-50 border border-rose-200 text-rose-700 font-mono text-[11px] font-medium">
                          {item.gene}
                        </span>
                      )}
                    </td>

                    {/* Sample Size N */}
                    <td className="py-2 px-3.5 font-mono">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editForm.nClean || 0}
                          onChange={(e) => setEditForm({ ...editForm, nClean: parseInt(e.target.value, 10) })}
                          className="bg-white border border-indigo-500 rounded px-2 py-0.5 text-xs text-slate-800 w-20"
                        />
                      ) : (
                        <span className="text-slate-800 font-medium">{item.nClean}</span>
                      )}
                    </td>

                    {/* Rate % */}
                    <td className="py-2 px-3.5 font-mono font-bold text-indigo-700">
                      {isEditing ? (
                        <input
                          type="number"
                          step="0.01"
                          value={editForm.rateClean || 0}
                          onChange={(e) => setEditForm({ ...editForm, rateClean: parseFloat(e.target.value) })}
                          className="bg-white border border-indigo-500 rounded px-2 py-0.5 text-xs text-slate-800 w-20"
                        />
                      ) : (
                        `${(item.rateClean * 100).toFixed(1)}%`
                      )}
                    </td>

                    {/* Title & Audit */}
                    <td className="py-2 px-3.5 max-w-xs">
                      <div className="text-[11px] text-slate-800 truncate font-medium" title={item.title}>
                        {item.title}
                      </div>
                      <div className="text-[10px] text-emerald-700 flex items-center gap-1 mt-0.5 font-medium">
                        <ShieldCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span className="truncate">{item.auditNotes}</span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-2 px-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                            title={t.viewSource}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {isEditing ? (
                          <>
                            <button
                              onClick={handleSaveEdit}
                              className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="p-1 text-slate-400 hover:bg-slate-100 rounded transition-colors"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => handleStartEdit(item)}
                            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded transition-colors"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Modal to Add New Finding */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-xl max-w-md w-full p-4 space-y-3.5 shadow-2xl">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                {lang === 'fr' ? 'Ajouter une Donnée Épidémiologique' : 'Add Epidemiological Finding'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">{lang === 'fr' ? 'Cible Pathogène' : 'Pathogen Target'}</label>
                <input
                  type="text"
                  placeholder="ex: Klebsiella pneumoniae"
                  value={newForm.target}
                  onChange={(e) => setNewForm({ ...newForm, target: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-1.5 text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">{lang === 'fr' ? 'Gène ou Marqueur' : 'Resistance Gene'}</label>
                <input
                  type="text"
                  placeholder="ex: blaCTX-M-15"
                  value={newForm.gene}
                  onChange={(e) => setNewForm({ ...newForm, gene: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-1.5 text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">{lang === 'fr' ? 'Échantillon N' : 'Sample Size N'}</label>
                  <input
                    type="number"
                    value={newForm.nClean}
                    onChange={(e) => setNewForm({ ...newForm, nClean: parseInt(e.target.value, 10) })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-1.5 text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">{lang === 'fr' ? 'Prévalence (0..1 ou %)' : 'Prevalence (0..1 or %)'}</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newForm.rateClean}
                    onChange={(e) => setNewForm({ ...newForm, rateClean: parseFloat(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg p-1.5 text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2.5 border-t border-slate-100">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold"
              >
                {t.cancel}
              </button>
              <button
                onClick={handleSaveNew}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-xs shadow-xs"
              >
                {lang === 'fr' ? 'Enregistrer & Mettre à jour' : 'Save & Update'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

