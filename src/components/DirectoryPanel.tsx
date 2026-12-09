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
import {
  CHRONICLE_CATEGORY_META,
  OTTOMAN_CHRONICLE,
} from '../data/ottomanChronicle';
import { REGION_LIST } from '../data/ottomanPeriods';
import { CampaignRepository } from '../domain/CampaignRepository';
import { ConquestRepository } from '../domain/ConquestRepository';
import type { TimelineSnapshot } from '../domain/TimelineController';
import { MAP_CATEGORIES } from '../engine/MapPalette';
import { useI18n } from '../i18n/I18nContext';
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
  const { locale, dict, content, format } = useI18n();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [activeTab, setActiveTab] = useState<'chronicle' | 'places' | 'campaigns'>('chronicle');
  const [campaignFilter, setCampaignFilter] = useState<'ALL' | 'success' | 'failed'>('ALL');
  const [campaignQuery, setCampaignQuery] = useState('');
  const periodInfo = dict.periods[timeline.period.id] ?? timeline.period;
  const locSultan = content.localizeSultan(timeline.sultan, locale);
  const locCapital = content.localizeCapital(timeline.capital, locale);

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

  const campaignRepo = useMemo(() => new CampaignRepository(), []);

  const historicalCampaigns = useMemo(
    () => content.localizeCampaigns(campaignRepo.getUpToYear(year), locale),
    [campaignRepo, year, content, locale]
  );

  const visibleCampaigns = useMemo(() => {
    const q = campaignQuery.trim().toLocaleLowerCase(locale);
    return historicalCampaigns.filter((c) => {
      if (campaignFilter !== 'ALL' && c.outcome !== campaignFilter) return false;
      if (!q) return true;
      const hay = `${c.title} ${c.commander} ${c.targets} ${c.reasonOrResult} ${c.year}`.toLocaleLowerCase(
        locale
      );
      return hay.includes(q);
    });
  }, [historicalCampaigns, campaignFilter, campaignQuery, locale]);

  const exactYearChronicle = useMemo(
    () =>
      content.localizeChronicle(
        OTTOMAN_CHRONICLE.filter((e) => e.year === year),
        locale
      ),
    [year, content, locale]
  );

  const recentChronicle = useMemo(
    () =>
      content.localizeChronicle(
        OTTOMAN_CHRONICLE.filter((e) => e.year < year)
          .sort((a, b) => b.year - a.year)
          .slice(0, 6),
        locale
      ),
    [year, content, locale]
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
    () => content.localizeCampaigns(campaignRepo.getActiveInYear(year), locale),
    [campaignRepo, year, content, locale]
  );

  return (
    <DraggablePanel
      id="directory"
      title={format(dict.directory.title, { year })}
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
          aria-label={dict.directory.tabsAria}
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
            {dict.directory.tabChronicle}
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
            {dict.directory.tabPlaces} ({records.length})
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
            {dict.directory.tabCampaigns} ({historicalCampaigns.length})
          </button>
        </div>

        {/* TAB 1: CHRONICLE */}
        {activeTab === 'chronicle' && (
          <div className="max-h-[48vh] space-y-3 overflow-y-auto pe-1 text-start">
            <div className="rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[#f4efe6]">
                  {year} · {periodInfo.label}
                </span>
                <span className="text-[10.5px] font-medium text-[#c8a45d] truncate">
                  ★ {locCapital.name}
                </span>
              </div>
              <p className="mt-1 text-[11px] font-medium text-[#d6cec0]">
                {locSultan.name} · {locSultan.title}
              </p>
              <p className="mt-1 text-[11px] text-[#9a9287] leading-relaxed">
                {periodInfo.description}
              </p>
            </div>

            {exactYearChronicle.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8c8479]">
                  {format(dict.directory.developmentsHeading, { year })}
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
                          {dict.chronicleCategories[ev.category]}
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
                  {format(dict.directory.activeCampaignsHeading, { year })}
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
                      className="w-full rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-2.5 text-start transition-colors hover:border-[#e7dfd1]/28"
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
                  {format(dict.directory.territoryMovesHeading, {
                    year,
                    count: exactYearTerritories.length,
                  })}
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
                    const catLabel = isLoss
                      ? dict.timeline.lostTag
                      : dict.categories[r.acquisitionMethod].shortLabel;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => onSelectSettlement(r)}
                        className="flex w-full items-center justify-between gap-2 rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] px-2.5 py-2 text-start transition-colors hover:border-[#e7dfd1]/28"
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
                          {catLabel}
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
                  {format(dict.directory.recentPastHeading, { year })}
                </h3>
                {recentChronicle.map((ev) => {
                  const meta = CHRONICLE_CATEGORY_META[ev.category];
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onJumpToYear(ev.year)}
                      className="w-full rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] px-2.5 py-1.5 text-start transition-colors hover:border-[#e7dfd1]/28"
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
                        {dict.chronicleCategories[ev.category]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PLACES */}
        {activeTab === 'places' && (
          <>
            <div className="relative">
              <Search
                className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8c8479]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={filter.query}
                onChange={(e) => onFilterChange({ ...filter, query: e.target.value })}
                placeholder={format(dict.directory.searchPlaceholder, { year })}
                aria-label={dict.directory.tabPlaces}
                className="w-full rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] py-1.5 ps-8 pe-3 text-xs text-[#f4efe6] placeholder:text-[#7d756b] focus:border-[#c8a45d]/60 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <select
                aria-label={dict.directory.allMethods}
                value={filter.method}
                onChange={(e) =>
                  onFilterChange({
                    ...filter,
                    method: e.target.value as AcquisitionMethod | 'ALL',
                  })
                }
                className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] px-2 py-1.5 text-[11px] text-[#d6cec0] focus:border-[#c8a45d]/60 focus:outline-none"
              >
                <option value="ALL">{dict.directory.allMethods}</option>
                <option value="conquest">{dict.methods.conquest}</option>
                <option value="dowry">{dict.methods.dowry}</option>
                <option value="diplomacy">{dict.methods.diplomacy}</option>
                <option value="failed_attempt">{dict.methods.failed_attempt}</option>
              </select>

              <select
                aria-label={dict.directory.allStatuses}
                value={filter.status}
                onChange={(e) =>
                  onFilterChange({
                    ...filter,
                    status: e.target.value as SettlementStatusAtYear | 'ALL',
                  })
                }
                className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] px-2 py-1.5 text-[11px] text-[#d6cec0] focus:border-[#c8a45d]/60 focus:outline-none"
              >
                <option value="ALL">{dict.directory.allStatuses}</option>
                <option value="conquered">{dict.directory.statusActive}</option>
                <option value="failed_attempt">{dict.directory.statusFailed}</option>
                <option value="lost">{dict.directory.statusLost}</option>
              </select>

              <select
                aria-label={dict.directory.allRegions}
                value={filter.region}
                onChange={(e) =>
                  onFilterChange({
                    ...filter,
                    region: e.target.value as OttomanRegion | 'ALL',
                  })
                }
                className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] px-2 py-1.5 text-[11px] text-[#d6cec0] focus:border-[#c8a45d]/60 focus:outline-none"
              >
                <option value="ALL">{dict.directory.allRegions}</option>
                {REGION_LIST.map((r) => (
                  <option key={r} value={r}>
                    {dict.regions[r]}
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
                {dict.directory.addRecord}
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onExportJson}
                  title={dict.directory.exportJson}
                  aria-label={dict.directory.exportJson}
                  className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] p-1.5 text-[#a8a095] hover:border-[#e7dfd1]/35 hover:text-[#f4efe6]"
                >
                  <Download className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title={dict.directory.importJson}
                  aria-label={dict.directory.importJson}
                  className="rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] p-1.5 text-[#a8a095] hover:border-[#e7dfd1]/35 hover:text-[#f4efe6]"
                >
                  <Upload className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onResetDefault}
                  title={dict.directory.resetDefault}
                  aria-label={dict.directory.resetDefault}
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

            <div className="max-h-[38vh] space-y-1 overflow-y-auto pe-1">
              {records.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#7d756b]">
                  {format(dict.directory.noRecords, { year })}
                </p>
              ) : (
                records.map((r) => {
                  const status = ConquestRepository.getStatusAtYear(r, year);
                  const isCap = ConquestRepository.isCapitalAtYear(r, year);
                  const isSelected = r.id === selectedId;
                  const catKey =
                    status === 'lost_recent'
                      ? 'lost_recent'
                      : status === 'lost'
                        ? 'lost'
                        : r.acquisitionMethod;
                  const catStyle = MAP_CATEGORIES[catKey];

                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onSelectSettlement(r)}
                      className={`flex w-full items-center justify-between gap-2 rounded-md border px-2.5 py-2 text-start transition-colors ${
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
                            <span>{dict.categories[catKey].shortLabel}</span>
                            <span>·</span>
                            <span className="truncate">{r.sultan}</span>
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 text-end">
                        <div className="text-xs font-semibold text-[#e7dfd1] tabular-nums">
                          {r.conqueredYear}
                        </div>
                        <div className="text-[10px] text-[#7d756b] tabular-nums">
                          {status === 'failed_attempt'
                            ? dict.timeline.failedTag
                            : status === 'lost' || status === 'lost_recent'
                              ? format(dict.directory.lostShort, { year: r.lostYear })
                              : dict.directory.activeShort}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* TAB 3: CAMPAIGNS */}
        {activeTab === 'campaigns' && (
          <>
            <div className="relative">
              <Search
                className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8c8479]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={campaignQuery}
                onChange={(e) => setCampaignQuery(e.target.value)}
                placeholder={`${dict.directory.tabCampaigns} (${year})...`}
                aria-label={dict.directory.tabCampaigns}
                className="w-full rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] py-1.5 ps-8 pe-3 text-xs text-[#f4efe6] placeholder:text-[#7d756b] focus:border-[#c8a45d]/60 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-0.5">
              {(
                [
                  ['ALL', format(dict.directory.campaignsAll, { count: historicalCampaigns.length })],
                  ['success', dict.directory.campaignsSuccess],
                  ['failed', dict.directory.campaignsFailed],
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

            <div className="max-h-[44vh] space-y-1.5 overflow-y-auto pe-1">
              {visibleCampaigns.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#7d756b]">
                  {format(dict.directory.noCampaigns, { year })}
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
                      className={`w-full rounded-md border p-2.5 text-start transition-colors ${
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
