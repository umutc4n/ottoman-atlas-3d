import React, { useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Download,
  ListTree,
  Plus,
  RotateCcw,
  Search,
  Swords,
  Upload,
} from 'lucide-react';
import { OTTOMAN_CAMPAIGNS } from '../data/ottomanCampaigns';
import {
  CHRONICLE_CATEGORY_META,
  OTTOMAN_CHRONICLE,
} from '../data/ottomanChronicle';
import { REGION_LIST } from '../data/ottomanPeriods';
import { ConquestRepository } from '../domain/ConquestRepository';
import type { TimelineSnapshot } from '../domain/TimelineController';
import { MAP_CATEGORIES } from '../engine/MapPalette';
import type {
  AcquisitionMethod,
  DirectoryFilter,
  OttomanCampaign,
  OttomanRegion,
  PanelPosition,
  SettlementRecord,
  SettlementStatusAtYear,
} from '../types/ottoman';
import { DraggablePanel } from './DraggablePanel';

interface DirectoryPanelProps {
  timeline: TimelineSnapshot;
  records: readonly SettlementRecord[];
  year: number;
  selectedId: string | null;
  filter: DirectoryFilter;
  defaultPosition: PanelPosition;
  resetSignal: number;
  zIndex: number;
  onFocus: (id: string) => void;
  onClose: () => void;
  onFilterChange: (next: DirectoryFilter) => void;
  onSelectSettlement: (record: SettlementRecord) => void;
  onSelectCampaign: (campaign: OttomanCampaign) => void;
  onJumpToYear: (year: number) => void;
  onAddNew: () => void;
  onExportJson: () => void;
  onImportJson: (text: string) => void;
  onResetDefault: () => void;
}

/**
 * Chronologically strict EU5-style imperial ledger panel:
 * NEVER reveals future events, territories, or campaigns beyond `year`.
 * - Tab 1 (Yıllık): Full context of `year` (political, institutional, economic, military)
 * - Tab 2 (Topraklar): Only territories entered into Ottoman history up to `year`
 * - Tab 3 (Seferler): Only campaigns conducted up to `year`
 */
export const DirectoryPanel: React.FC<DirectoryPanelProps> = ({
  timeline,
  records,
  year,
  selectedId,
  filter,
  defaultPosition,
  resetSignal,
  zIndex,
  onFocus,
  onClose,
  onFilterChange,
  onSelectSettlement,
  onSelectCampaign,
  onJumpToYear,
  onAddNew,
  onExportJson,
  onImportJson,
  onResetDefault,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeTab, setActiveTab] = useState<'chronicle' | 'places' | 'campaigns'>('chronicle');
  const [campaignFilter, setCampaignFilter] = useState<'ALL' | 'success' | 'failed'>('ALL');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportJson(reader.result);
      }
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  // Strict chronological filter: only campaigns up to `year`
  const historicalCampaigns = useMemo(
    () =>
      OTTOMAN_CAMPAIGNS.filter((c) => c.year <= year).sort((a, b) => b.year - a.year),
    [year]
  );

  const visibleCampaigns = useMemo(
    () =>
      historicalCampaigns.filter(
        (c) => campaignFilter === 'ALL' || c.outcome === campaignFilter
      ),
    [historicalCampaigns, campaignFilter]
  );

  // Strict chronological filter: only chronicle events up to `year`
  const exactYearChronicle = useMemo(
    () => OTTOMAN_CHRONICLE.filter((e) => e.year === year),
    [year]
  );

  const recentChronicle = useMemo(
    () =>
      OTTOMAN_CHRONICLE.filter((e) => e.year < year)
        .sort((a, b) => b.year - a.year)
        .slice(0, 6),
    [year]
  );

  const exactYearTerritories = useMemo(
    () =>
      records.filter(
        (r) =>
          r.conqueredYear === year ||
          (r.lostYear === year && r.lostYear < 1922 && r.acquisitionMethod !== 'failed_attempt')
      ),
    [records, year]
  );

  const activeCampaignsThisYear = useMemo(
    () => OTTOMAN_CAMPAIGNS.filter((c) => year >= c.year && year <= c.endYear),
    [year]
  );

  return (
    <DraggablePanel
      id="directory"
      title={`Devlet Defteri · ${year}`}
      subtitle={`${timeline.period.label} · ${timeline.sultan.name}`}
      icon={<BookOpen className="h-4 w-4" />}
      defaultPosition={defaultPosition}
      resetSignal={resetSignal}
      widthClass="w-[356px]"
      zIndex={zIndex}
      onFocus={onFocus}
      onClose={onClose}
    >
      <div className="space-y-2.5">
        {/* 3-Tab WAI-ARIA Switcher */}
        <div
          role="tablist"
          aria-label="Atlas defteri sekmeleri"
          className="grid grid-cols-3 gap-1 rounded-lg border border-white/10 bg-slate-950/75 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'chronicle'}
            onClick={() => setActiveTab('chronicle')}
            className={`flex items-center justify-center gap-1 rounded-md py-1.5 text-[11px] font-semibold transition-colors ${
              activeTab === 'chronicle'
                ? 'bg-emerald-600/30 text-emerald-100 border border-emerald-400/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="h-3 w-3" />
            Yıllık
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'places'}
            onClick={() => setActiveTab('places')}
            className={`flex items-center justify-center gap-1 rounded-md py-1.5 text-[11px] font-semibold transition-colors ${
              activeTab === 'places'
                ? 'bg-emerald-600/30 text-emerald-100 border border-emerald-400/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ListTree className="h-3 w-3" />
            Toprak ({records.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'campaigns'}
            onClick={() => setActiveTab('campaigns')}
            className={`flex items-center justify-center gap-1 rounded-md py-1.5 text-[11px] font-semibold transition-colors ${
              activeTab === 'campaigns'
                ? 'bg-emerald-600/30 text-emerald-100 border border-emerald-400/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Swords className="h-3 w-3" />
            Sefer ({historicalCampaigns.length})
          </button>
        </div>

        {/* TAB 1: YILLIK (Current Year Full Political, Institutional, Economic & Military Detail) */}
        {activeTab === 'chronicle' && (
          <div className="max-h-[50vh] space-y-2.5 overflow-y-auto pr-1">
            {/* Active State Summary Card */}
            <div className="rounded-lg border border-emerald-500/25 bg-emerald-950/25 p-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-white">
                  {year} · {timeline.period.label}
                </span>
                <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-emerald-200">
                  ★ {timeline.capital.name}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-emerald-200/90 font-medium">
                {timeline.sultan.name} ({timeline.sultan.title})
              </p>
              <p className="mt-1 text-[11px] text-slate-300 leading-relaxed">
                {timeline.period.description}
              </p>
            </div>

            {/* Political / Institutional / Cultural Events of THIS Year */}
            {exactYearChronicle.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {year} Yılı Siyasi, İdari & Kültürel Gelişmeleri
                </h3>
                {exactYearChronicle.map((ev) => {
                  const meta = CHRONICLE_CATEGORY_META[ev.category];
                  return (
                    <div
                      key={ev.id}
                      className="rounded-lg border border-white/10 bg-slate-900/75 p-2.5"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className={`rounded border px-1.5 py-0.2 text-[9.5px] font-semibold ${meta.badgeCls}`}>
                          {meta.label}
                        </span>
                        {ev.actor && (
                          <span className="text-[10px] text-slate-400 truncate">{ev.actor}</span>
                        )}
                      </div>
                      <p className="mt-1 text-xs font-semibold text-white">{ev.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-300 leading-snug">{ev.summary}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Active Campaigns in THIS Year */}
            {activeCampaignsThisYear.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {year} Yılında Süren Seferler
                </h3>
                {activeCampaignsThisYear.map((c) => {
                  const isFailed = c.outcome === 'failed';
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectCampaign(c)}
                      className={`w-full rounded-lg border p-2 text-left transition-colors ${
                        isFailed
                          ? 'border-red-400/50 bg-red-950/35 hover:bg-red-950/55'
                          : 'border-emerald-400/40 bg-emerald-950/30 hover:bg-emerald-950/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className={isFailed ? 'text-red-300' : 'text-emerald-300'}>
                          {isFailed ? '✕ ' : '⚔ '}
                          {c.commander}
                        </span>
                        <span className="text-slate-300 tabular-nums">{c.year}</span>
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-white">{c.title}</div>
                      <div className="mt-0.5 text-[10.5px] text-slate-300">{c.reasonOrResult}</div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Territorial Changes in THIS Exact Year */}
            {exactYearTerritories.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {year} Yılı Toprak Hareketleri ({exactYearTerritories.length})
                </h3>
                <div className="space-y-1">
                  {exactYearTerritories.map((r) => {
                    const isLoss =
                      r.lostYear === year &&
                      r.lostYear < 1922 &&
                      r.acquisitionMethod !== 'failed_attempt';
                    const cat = isLoss
                      ? MAP_CATEGORIES.lost_recent
                      : MAP_CATEGORIES[r.acquisitionMethod];
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => onSelectSettlement(r)}
                        className="flex w-full items-center justify-between gap-2 rounded-lg border border-white/8 bg-slate-900/60 px-2.5 py-1.5 text-left hover:border-white/25"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-white truncate">{r.name}</div>
                          <div className="text-[10px] text-slate-400 truncate">
                            {isLoss ? r.lossEvent : r.battleOrTreaty}
                          </div>
                        </div>
                        <span className={`shrink-0 rounded border px-1.5 py-0.5 text-[9.5px] font-semibold ${cat.cssBadge}`}>
                          {isLoss ? 'Kaybedildi' : cat.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recent Past Milestones (NEVER future!) */}
            {recentChronicle.length > 0 && (
              <div className="space-y-1.5 pt-1 border-t border-white/10">
                <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Yakın Geçmiş Dönüm Noktaları ({year} Öncesi)
                </h3>
                {recentChronicle.map((ev) => {
                  const meta = CHRONICLE_CATEGORY_META[ev.category];
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onJumpToYear(ev.year)}
                      className="w-full rounded-lg border border-white/8 bg-slate-900/45 px-2.5 py-1.5 text-left hover:border-white/20 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-200 truncate">
                          {ev.title}
                        </span>
                        <span className="shrink-0 text-[10px] font-bold text-slate-400 tabular-nums">
                          {ev.year}
                        </span>
                      </div>
                      <span className={`mt-1 inline-block rounded border px-1 py-0.2 text-[9px] ${meta.badgeCls}`}>
                        {meta.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: TOPRAKLAR (Strictly <= current year) */}
        {activeTab === 'places' && (
          <>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filter.query}
                onChange={(e) => onFilterChange({ ...filter, query: e.target.value })}
                placeholder={`${year} itibarıyla toprak ara...`}
                aria-label="Toprak ara"
                className="w-full rounded-lg border border-white/10 bg-slate-900/90 py-1.5 pl-8 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-emerald-400/60 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <select
                aria-label="Edinim yöntemi filtresi"
                value={filter.method}
                onChange={(e) =>
                  onFilterChange({
                    ...filter,
                    method: e.target.value as AcquisitionMethod | 'ALL',
                  })
                }
                className="rounded-lg border border-white/10 bg-slate-900/90 px-2 py-1.5 text-[11px] text-slate-200"
              >
                <option value="ALL">Tüm Türler</option>
                <option value="conquest">Askeri Fetih</option>
                <option value="dowry">Çeyiz / Miras</option>
                <option value="diplomacy">Diplomasi</option>
                <option value="failed_attempt">Alınamadı (✕)</option>
              </select>

              <select
                aria-label="Durum filtresi"
                value={filter.status}
                onChange={(e) =>
                  onFilterChange({
                    ...filter,
                    status: e.target.value as SettlementStatusAtYear | 'ALL',
                  })
                }
                className="rounded-lg border border-white/10 bg-slate-900/90 px-2 py-1.5 text-[11px] text-slate-200"
              >
                <option value="ALL">Tüm Durum</option>
                <option value="conquered">Hakimiyette</option>
                <option value="failed_attempt">Başarısız</option>
                <option value="lost">Kaybedildi</option>
              </select>

              <select
                aria-label="Bölge filtresi"
                value={filter.region}
                onChange={(e) =>
                  onFilterChange({
                    ...filter,
                    region: e.target.value as OttomanRegion | 'ALL',
                  })
                }
                className="rounded-lg border border-white/10 bg-slate-900/90 px-2 py-1.5 text-[11px] text-slate-200"
              >
                <option value="ALL">Tüm Bölgeler</option>
                {REGION_LIST.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-1.5 border-b border-white/10 pb-2">
              <button
                type="button"
                onClick={onAddNew}
                className="flex items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-500/25 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                Yeni Kayıt
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onExportJson}
                  title="JSON dışa aktar"
                  className="rounded-md border border-white/10 bg-slate-900/70 p-1.5 text-slate-300 hover:border-emerald-400/40 hover:text-emerald-200"
                >
                  <Download className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="JSON içe aktar"
                  className="rounded-md border border-white/10 bg-slate-900/70 p-1.5 text-slate-300 hover:border-emerald-400/40 hover:text-emerald-200"
                >
                  <Upload className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onResetDefault}
                  title="Varsayılan kayıtlara dön"
                  className="rounded-md border border-white/10 bg-slate-900/70 p-1.5 text-slate-300 hover:border-red-400/40 hover:text-red-300"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </div>

            <div className="max-h-[38vh] space-y-1 overflow-y-auto pr-1">
              {records.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  {year} yılı itibarıyla bu filtrede kayıt bulunmuyor.
                </p>
              ) : (
                records.map((r) => {
                  const status = ConquestRepository.getStatusAtYear(r, year);
                  const isCap = ConquestRepository.isCapitalAtYear(r, year);
                  const isSelected = r.id === selectedId;
                  const catStyle =
                    status === 'lost_recent'
                      ? MAP_CATEGORIES.lost_recent
                      : status === 'lost'
                        ? MAP_CATEGORIES.lost
                        : MAP_CATEGORIES[r.acquisitionMethod];

                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onSelectSettlement(r)}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-all ${
                        isSelected
                          ? 'border-white/50 bg-white/10'
                          : 'border-white/5 bg-slate-900/45 hover:border-white/20 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`h-2.5 w-2.5 shrink-0 rounded-sm border ${catStyle.cssDot}`} />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-100 truncate">
                            {isCap ? '★ ' : ''}
                            {r.name}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                            <span className={`rounded border px-1 py-0.2 ${catStyle.cssBadge}`}>
                              {catStyle.shortLabel}
                            </span>
                            <span className="truncate">{r.sultan}</span>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <div className="text-xs font-semibold text-slate-100 tabular-nums">
                          {r.conqueredYear}
                        </div>
                        <div className="text-[10px] text-slate-500 tabular-nums">
                          {status === 'failed_attempt'
                            ? 'Alınamadı'
                            : status === 'lost' || status === 'lost_recent'
                              ? `Kaybı: ${r.lostYear}`
                              : 'Hakimiyette'}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* TAB 3: SEFERLER (Strictly <= current year) */}
        {activeTab === 'campaigns' && (
          <>
            <div className="grid grid-cols-3 gap-1">
              {(
                [
                  ['ALL', `Tümü (${historicalCampaigns.length})`],
                  ['success', 'Başarılı'],
                  ['failed', 'Başarısız (✕)'],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setCampaignFilter(val)}
                  className={`rounded-lg border py-1 text-[11px] font-medium transition-colors ${
                    campaignFilter === val
                      ? val === 'failed'
                        ? 'border-red-400/60 bg-red-500/20 text-red-200'
                        : 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                      : 'border-white/10 bg-slate-900/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="max-h-[44vh] space-y-1.5 overflow-y-auto pr-1">
              {visibleCampaigns.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-500">
                  {year} yılı itibarıyla bu kategoride sefer kaydı yok. Zamanı ilerlettikçe yeni seferler açılır.
                </p>
              ) : (
                visibleCampaigns.map((c) => {
                  const isActive = year >= c.year && year <= c.endYear;
                  const isFailed = c.outcome === 'failed';
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectCampaign(c)}
                      className={`w-full rounded-lg border p-2 text-left transition-all ${
                        isActive
                          ? isFailed
                            ? 'border-red-400/70 bg-red-950/45'
                            : 'border-emerald-400/70 bg-emerald-950/45'
                          : 'border-white/8 bg-slate-900/50 hover:border-white/25 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-bold uppercase ${
                            isFailed
                              ? 'text-red-300'
                              : c.acquisitionMethod === 'dowry'
                                ? 'text-purple-300'
                                : c.acquisitionMethod === 'diplomacy'
                                  ? 'text-sky-300'
                                  : 'text-emerald-300'
                          }`}
                        >
                          {isFailed ? '✕ ' : '⚔ '}
                          {c.commander}
                        </span>
                        <span className="rounded bg-white/10 px-1.5 py-0.2 text-[10px] font-bold text-slate-200 tabular-nums">
                          {c.year}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-white">{c.title}</div>
                      <div className="mt-0.5 text-[10.5px] text-slate-400 leading-snug">
                        {c.reasonOrResult}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </>
        )}
      </div>
    </DraggablePanel>
  );
};
