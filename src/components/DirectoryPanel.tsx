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
 * Unified, chronologically strict Devlet Defteri panel:
 * 100% cohesive warm-charcoal & ivory surface (#141311 / #1c1a17),
 * zero mixed slate/neon colors — category meaning is carried purely
 * by the crisp color dot next to each label.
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
      icon={<BookOpen className="h-3.5 w-3.5" />}
      defaultPosition={defaultPosition}
      resetSignal={resetSignal}
      widthClass="w-[316px]"
      zIndex={zIndex}
      onFocus={onFocus}
      onClose={onClose}
    >
      <div className="space-y-3">
        {/* Clean Editorial Underline Tabs */}
        <div
          role="tablist"
          aria-label="Atlas defteri sekmeleri"
          className="grid grid-cols-3 border-b border-[#e7dfd1]/12"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'chronicle'}
            onClick={() => setActiveTab('chronicle')}
            className={`flex items-center justify-center gap-1 border-b-2 pb-2 text-[11px] font-medium transition-colors ${
              activeTab === 'chronicle'
                ? 'border-[#c8a45d] text-[#f4efe6]'
                : 'border-transparent text-[#8c8479] hover:text-[#d6cec0]'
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
            className={`flex items-center justify-center gap-1 border-b-2 pb-2 text-[11px] font-medium transition-colors ${
              activeTab === 'places'
                ? 'border-[#c8a45d] text-[#f4efe6]'
                : 'border-transparent text-[#8c8479] hover:text-[#d6cec0]'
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
            className={`flex items-center justify-center gap-1 border-b-2 pb-2 text-[11px] font-medium transition-colors ${
              activeTab === 'campaigns'
                ? 'border-[#c8a45d] text-[#f4efe6]'
                : 'border-transparent text-[#8c8479] hover:text-[#d6cec0]'
            }`}
          >
            <Swords className="h-3 w-3" />
            Sefer ({historicalCampaigns.length})
          </button>
        </div>

        {/* TAB 1: YILLIK */}
        {activeTab === 'chronicle' && (
          <div className="max-h-[48vh] space-y-3 overflow-y-auto pr-1">
            <div className="rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[#f4efe6]">
                  {year} · {timeline.period.label}
                </span>
                <span className="text-[10.5px] font-medium text-[#c8a45d] truncate">
                  ★ {timeline.capital.name}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-medium text-[#d6cec0]">
                {timeline.sultan.name} · {timeline.sultan.title}
              </p>
              <p className="mt-1 text-[11px] text-[#9a9287] leading-relaxed">
                {timeline.period.description}
              </p>
            </div>

            {exactYearChronicle.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8c8479]">
                  {year} Gelişmeleri
                </h3>
                {exactYearChronicle.map((ev) => {
                  const meta = CHRONICLE_CATEGORY_META[ev.category];
                  return (
                    <div
                      key={ev.id}
                      className="rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-2.5"
                    >
                      <div className="flex items-center justify-between gap-1.5">
                        <span className={`inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-[9.5px] font-medium ${meta.badgeCls}`}>
                          <span className={`h-1.5 w-1.5 rounded-full border ${meta.dotCls}`} />
                          {meta.label}
                        </span>
                        {ev.actor && (
                          <span className="text-[10px] text-[#8c8479] truncate">{ev.actor}</span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs font-semibold text-[#f4efe6]">{ev.title}</p>
                      <p className="mt-0.5 text-[11px] text-[#9a9287] leading-snug">{ev.summary}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {activeCampaignsThisYear.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8c8479]">
                  {year} Süren Seferler
                </h3>
                {activeCampaignsThisYear.map((c) => {
                  const isFailed = c.outcome === 'failed';
                  const dot = isFailed
                    ? MAP_CATEGORIES.failed_attempt.cssDot
                    : MAP_CATEGORIES[c.acquisitionMethod].cssDot;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectCampaign(c)}
                      className="w-full rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-2.5 text-left transition-colors hover:border-[#e7dfd1]/28"
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="flex items-center gap-1.5 font-medium text-[#b8b0a3] truncate">
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full border ${dot}`} />
                          {c.commander}
                        </span>
                        <span className="text-[#8c8479] tabular-nums">{c.year}</span>
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#f4efe6]">{c.title}</div>
                      <div className="mt-0.5 text-[10.5px] text-[#9a9287] leading-snug">
                        {c.reasonOrResult}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {exactYearTerritories.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8c8479]">
                  {year} Toprak Hareketleri ({exactYearTerritories.length})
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
                        className="flex w-full items-center justify-between gap-2 rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] px-2.5 py-2 text-left transition-colors hover:border-[#e7dfd1]/28"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#f4efe6] truncate">
                            {r.name}
                          </div>
                          <div className="text-[10px] text-[#8c8479] truncate">
                            {isLoss ? r.lossEvent : r.battleOrTreaty}
                          </div>
                        </div>
                        <span className={`shrink-0 flex items-center gap-1 rounded border px-1.5 py-0.5 text-[9.5px] font-medium ${cat.cssBadge}`}>
                          <span className={`h-1.5 w-1.5 rounded-full border ${cat.cssDot}`} />
                          {isLoss ? 'Kaybedildi' : cat.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {recentChronicle.length > 0 && (
              <div className="space-y-1.5 border-t border-[#e7dfd1]/10 pt-2.5">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8c8479]">
                  Yakın Geçmiş ({year} Öncesi)
                </h3>
                {recentChronicle.map((ev) => {
                  const meta = CHRONICLE_CATEGORY_META[ev.category];
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onJumpToYear(ev.year)}
                      className="w-full rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] px-2.5 py-1.5 text-left transition-colors hover:border-[#e7dfd1]/28"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-[#e7dfd1] truncate">
                          {ev.title}
                        </span>
                        <span className="shrink-0 text-[10px] text-[#8c8479] tabular-nums">
                          {ev.year}
                        </span>
                      </div>
                      <span className={`mt-1 inline-flex items-center gap-1 rounded border px-1.5 py-0.2 text-[9.5px] font-medium ${meta.badgeCls}`}>
                        <span className={`h-1.5 w-1.5 rounded-full border ${meta.dotCls}`} />
                        {meta.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: TOPRAKLAR */}
        {activeTab === 'places' && (
          <>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8c8479]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filter.query}
                onChange={(e) => onFilterChange({ ...filter, query: e.target.value })}
                placeholder={`${year} itibarıyla toprak ara...`}
                aria-label="Toprak ara"
                className="w-full rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] py-1.5 pl-8 pr-3 text-xs text-[#f4efe6] placeholder:text-[#7d756b] focus:border-[#c8a45d]/60 focus:outline-none"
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
                className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] px-2 py-1.5 text-[11px] text-[#d6cec0] focus:border-[#c8a45d]/60 focus:outline-none"
              >
                <option value="ALL">Tüm Türler</option>
                <option value="conquest">Askeri Fetih</option>
                <option value="dowry">Çeyiz / Miras</option>
                <option value="diplomacy">Diplomasi</option>
                <option value="failed_attempt">Alınamadı</option>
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
                className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] px-2 py-1.5 text-[11px] text-[#d6cec0] focus:border-[#c8a45d]/60 focus:outline-none"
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
                className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] px-2 py-1.5 text-[11px] text-[#d6cec0] focus:border-[#c8a45d]/60 focus:outline-none"
              >
                <option value="ALL">Tüm Bölgeler</option>
                {REGION_LIST.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-1.5 border-b border-[#e7dfd1]/10 pb-2">
              <button
                type="button"
                onClick={onAddNew}
                className="flex items-center gap-1 rounded-md border border-[#c8a45d]/45 bg-[#1c1a17] px-2.5 py-1 text-[11px] font-medium text-[#f4efe6] hover:border-[#c8a45d] transition-colors"
              >
                <Plus className="h-3.5 w-3.5 text-[#c8a45d]" />
                Yeni Kayıt
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onExportJson}
                  title="JSON dışa aktar"
                  className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] p-1.5 text-[#a8a095] hover:border-[#e7dfd1]/35 hover:text-[#f4efe6]"
                >
                  <Download className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="JSON içe aktar"
                  className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] p-1.5 text-[#a8a095] hover:border-[#e7dfd1]/35 hover:text-[#f4efe6]"
                >
                  <Upload className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onResetDefault}
                  title="Varsayılan kayıtlara dön"
                  className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] p-1.5 text-[#a8a095] hover:border-[#e7dfd1]/35 hover:text-[#f4efe6]"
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
                <p className="py-6 text-center text-xs text-[#7d756b]">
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
                      className={`flex w-full items-center justify-between gap-2 rounded-md border px-2.5 py-2 text-left transition-colors ${
                        isSelected
                          ? 'border-[#c8a45d]/70 bg-[#25221d]'
                          : 'border-[#e7dfd1]/10 bg-[#1c1a17] hover:border-[#e7dfd1]/28'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`h-2 w-2 shrink-0 rounded-full border ${catStyle.cssDot}`} />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#f4efe6] truncate">
                            {isCap ? '★ ' : ''}
                            {r.name}
                          </div>
                          <div className="flex items-center gap-1.5 text-[10px] text-[#8c8479]">
                            <span>{catStyle.shortLabel}</span>
                            <span>·</span>
                            <span className="truncate">{r.sultan}</span>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <div className="text-xs font-semibold text-[#e7dfd1] tabular-nums">
                          {r.conqueredYear}
                        </div>
                        <div className="text-[10px] text-[#7d756b] tabular-nums">
                          {status === 'failed_attempt'
                            ? 'Alınamadı'
                            : status === 'lost' || status === 'lost_recent'
                              ? `Kaybı: ${r.lostYear}`
                              : 'Aktif'}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* TAB 3: SEFERLER */}
        {activeTab === 'campaigns' && (
          <>
            <div className="grid grid-cols-3 gap-1 rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-0.5">
              {(
                [
                  ['ALL', `Tümü (${historicalCampaigns.length})`],
                  ['success', 'Başarılı'],
                  ['failed', 'Başarısız'],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setCampaignFilter(val)}
                  className={`rounded py-1 text-[10.5px] font-medium transition-colors ${
                    campaignFilter === val
                      ? 'bg-[#f4efe6]/12 text-[#f4efe6]'
                      : 'text-[#8c8479] hover:text-[#d6cec0]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            <div className="max-h-[44vh] space-y-1.5 overflow-y-auto pr-1">
              {visibleCampaigns.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#7d756b]">
                  {year} yılı itibarıyla bu kategoride sefer kaydı yok.
                </p>
              ) : (
                visibleCampaigns.map((c) => {
                  const isActive = year >= c.year && year <= c.endYear;
                  const isFailed = c.outcome === 'failed';
                  const dot = isFailed
                    ? MAP_CATEGORIES.failed_attempt.cssDot
                    : MAP_CATEGORIES[c.acquisitionMethod].cssDot;

                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectCampaign(c)}
                      className={`w-full rounded-md border p-2.5 text-left transition-colors ${
                        isActive
                          ? 'border-[#c8a45d]/65 bg-[#25221d]'
                          : 'border-[#e7dfd1]/10 bg-[#1c1a17] hover:border-[#e7dfd1]/28'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-[10px] font-medium text-[#b8b0a3] truncate">
                          <span className={`h-1.5 w-1.5 shrink-0 rounded-full border ${dot}`} />
                          {c.commander}
                        </span>
                        <span className="text-[10px] font-semibold text-[#8c8479] tabular-nums">
                          {c.year}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#f4efe6]">{c.title}</div>
                      <div className="mt-0.5 text-[10.5px] text-[#9a9287] leading-snug">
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
