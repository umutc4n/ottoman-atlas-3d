import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import {
  CHRONICLE_CATEGORY_META,
  OTTOMAN_CHRONICLE,
} from '../data/ottomanChronicle';
import {
  OTTOMAN_MAX_YEAR,
  OTTOMAN_MIN_YEAR,
  OTTOMAN_PERIODS,
} from '../data/ottomanPeriods';
import type { TimelineSnapshot } from '../domain/TimelineController';
import { MAP_CATEGORIES } from '../engine/MapPalette';
import type { PanelPosition, SettlementRecord } from '../types/ottoman';
import { DraggablePanel } from './DraggablePanel';

interface TimelineDockProps {
  timeline: TimelineSnapshot;
  stats: {
    conquered: number;
    unconquered: number;
    lost: number;
    failedAttempts: number;
    newlyConquered: SettlementRecord[];
    newlyLost: SettlementRecord[];
    newlyFailed: SettlementRecord[];
  };
  defaultPosition: PanelPosition;
  resetSignal: number;
  zIndex: number;
  onFocus: (id: string) => void;
  onClose: () => void;
  onYearChange: (year: number) => void;
  onStepYear: (delta: number) => void;
  onStepCampaign: (direction: -1 | 1) => void;
  onTogglePlay: () => void;
  onSpeedChange: (speed: number) => void;
  onSelectSettlement: (record: SettlementRecord) => void;
}

const SPEEDS = [
  { value: 0.5, label: '0.5 yıl/sn (Yavaş)' },
  { value: 1, label: '1 yıl/sn' },
  { value: 2, label: '2 yıl/sn' },
  { value: 5, label: '5 yıl/sn' },
] as const;

export const TimelineDock: React.FC<TimelineDockProps> = ({
  timeline,
  stats,
  defaultPosition,
  resetSignal,
  zIndex,
  onFocus,
  onClose,
  onYearChange,
  onStepYear,
  onStepCampaign,
  onTogglePlay,
  onSpeedChange,
  onSelectSettlement,
}) => {
  return (
    <DraggablePanel
      id="timeline"
      title="Tarih & Dönem Yönetimi"
      subtitle={`${timeline.period.label} (${timeline.period.startYear}–${timeline.period.endYear}) · ${timeline.sultan.name}`}
      icon={<Clock className="h-4 w-4" />}
      defaultPosition={defaultPosition}
      resetSignal={resetSignal}
      widthClass="w-[540px]"
      zIndex={zIndex}
      onFocus={onFocus}
      onClose={onClose}
    >
      <div className="space-y-3">
        {/* Year + Playback Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-3xl font-bold tracking-wide text-amber-300 tabular-nums">
              {timeline.year}
            </span>
            <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-200">
              Başkent: {timeline.capital.name}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onStepCampaign(-1)}
              title="Önceki sefere geç"
              className="rounded-lg border border-slate-700 bg-slate-900/80 px-2 py-1.5 text-[11px] font-medium text-slate-200 hover:border-emerald-400/50 hover:text-emerald-200 transition-colors"
            >
              « Sefer
            </button>

            <button
              type="button"
              onClick={() => onStepYear(-1)}
              aria-label="Bir yıl geri"
              className="rounded-lg border border-slate-700 bg-slate-900/80 p-1.5 text-slate-300 hover:border-emerald-400/50 hover:text-emerald-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-400/50 bg-emerald-700/85 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              {timeline.isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" /> Duraklat
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" /> Oynat
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onStepYear(1)}
              aria-label="Bir yıl ileri"
              className="rounded-lg border border-slate-700 bg-slate-900/80 p-1.5 text-slate-300 hover:border-emerald-400/50 hover:text-emerald-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onStepCampaign(1)}
              title="Sonraki sefere geç ve haritada odaklan"
              className="rounded-lg border border-emerald-500/40 bg-emerald-950/70 px-2 py-1.5 text-[11px] font-medium text-emerald-200 hover:bg-emerald-900/80 transition-colors"
            >
              Sefer »
            </button>

            <select
              aria-label="Oynatma hızı"
              value={timeline.speedYearsPerSecond}
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              className="rounded-lg border border-slate-700 bg-slate-900/90 px-2 py-1.5 text-xs text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              {SPEEDS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Year Scrubber */}
        <div>
          <input
            type="range"
            aria-label="Osmanlı tarih yılı seçici (1299–1922)"
            min={OTTOMAN_MIN_YEAR}
            max={OTTOMAN_MAX_YEAR}
            value={timeline.year}
            onChange={(e) => onYearChange(Number(e.target.value))}
            className="imperial-slider w-full"
          />
          <div className="mt-1 flex justify-between text-[10px] font-medium text-slate-400 tabular-nums">
            <span>1299 Kuruluş</span>
            <span>1453 İstanbul</span>
            <span>1566 Kanuni</span>
            <span>1699 Karlofça</span>
            <span>1922 Son</span>
          </div>
        </div>

        {/* Era Quick-Jump Pills */}
        <div className="grid grid-cols-5 gap-1.5">
          {OTTOMAN_PERIODS.map((era) => {
            const active = timeline.period.id === era.id;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => onYearChange(era.startYear)}
                title={era.description}
                className={`rounded-lg border px-2 py-1.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  active
                    ? 'border-amber-400/70 bg-amber-500/20 text-amber-100'
                    : 'border-slate-700/70 bg-slate-900/50 text-slate-400 hover:border-amber-500/30 hover:text-slate-200'
                }`}
              >
                <div className="text-[11px] font-semibold truncate">{era.label}</div>
                <div className="text-[10px] opacity-75 tabular-nums">{era.startYear}</div>
              </button>
            );
          })}
        </div>

        {/* Exact-year political, institutional, conquest, failed, and loss events */}
        {(() => {
          const yearEvents = OTTOMAN_CHRONICLE.filter((e) => e.year === timeline.year);
          const hasAny =
            yearEvents.length > 0 ||
            stats.newlyConquered.length > 0 ||
            stats.newlyLost.length > 0 ||
            stats.newlyFailed.length > 0;
          if (!hasAny) return null;

          return (
            <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/75 px-2.5 py-2">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span className="text-[11px] font-medium text-slate-300 mr-1">
                {timeline.year} Olayları:
              </span>
              {yearEvents.map((ev) => {
                const meta = CHRONICLE_CATEGORY_META[ev.category];
                return (
                  <span
                    key={ev.id}
                    title={ev.summary}
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${meta.badgeCls}`}
                  >
                    {ev.title}
                  </span>
                );
              })}
              {stats.newlyConquered.map((r) => {
                const cat = MAP_CATEGORIES[r.acquisitionMethod];
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onSelectSettlement(r)}
                    className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors hover:brightness-125 ${cat.cssBadge}`}
                  >
                    +{r.name} ({cat.shortLabel})
                  </button>
                );
              })}
              {stats.newlyFailed.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onSelectSettlement(r)}
                  className="rounded-md border border-red-400/55 bg-red-500/20 px-2 py-0.5 text-[11px] font-medium text-red-200 hover:bg-red-500/30 transition-colors"
                >
                  ✕ {r.name} (Alınamadı)
                </button>
              ))}
              {stats.newlyLost.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => onSelectSettlement(r)}
                  className="rounded-md border border-orange-400/55 bg-orange-500/20 px-2 py-0.5 text-[11px] font-medium text-orange-200 hover:bg-orange-500/30 transition-colors"
                >
                  −{r.name} (Kaybedildi)
                </button>
              ))}
            </div>
          );
        })()}
      </div>
    </DraggablePanel>
  );
};
