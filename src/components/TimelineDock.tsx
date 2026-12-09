import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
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
import { useI18n } from '../i18n/I18nContext';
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
  { value: 0.5, label: '0.5×' },
  { value: 1, label: '1×' },
  { value: 2, label: '2×' },
  { value: 5, label: '5×' },
] as const;

/**
 * Low-profile editorial timeline dock sitting unobtrusively at the bottom
 * so the map remains wide open and uncluttered.
 */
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
  const { locale, dict, isRtl, content } = useI18n();
  const periodLabel = dict.periods[timeline.period.id]?.label ?? timeline.period.label;
  const locSultan = content.localizeSultan(timeline.sultan, locale);
  const yearEvents = content.localizeChronicle(
    OTTOMAN_CHRONICLE.filter((e) => e.year === timeline.year),
    locale
  );
  const hasTicker =
    yearEvents.length > 0 ||
    stats.newlyConquered.length > 0 ||
    stats.newlyLost.length > 0 ||
    stats.newlyFailed.length > 0;

  return (
    <DraggablePanel
      id="timeline"
      title={dict.timeline.title}
      subtitle={`${periodLabel} · ${locSultan.name}`}
      icon={<Clock className="h-3.5 w-3.5" />}
      defaultPosition={defaultPosition}
      resetSignal={resetSignal}
      widthClass="w-[740px]"
      zIndex={zIndex}
      onFocus={onFocus}
      onClose={onClose}
    >
      <div className="space-y-2.5">
        {/* Compact Single-Row Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-2xl font-bold tracking-wide text-[#f4efe6] tabular-nums leading-none">
              {timeline.year}
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onStepCampaign(-1)}
                title={dict.timeline.prevCampaign}
                className="rounded border border-[#e7dfd1]/14 bg-[#1c1a17] px-2 py-1 text-[11px] text-[#c7bfb2] hover:border-[#c8a45d]/50 hover:text-[#f4efe6] transition-colors"
              >
                {dict.timeline.prevCampaign}
              </button>
              <button
                type="button"
                onClick={() => onStepYear(-1)}
                aria-label={dict.timeline.prevYear}
                title={dict.timeline.prevYear}
                className="rounded border border-[#e7dfd1]/14 bg-[#1c1a17] p-1 text-[#c7bfb2] hover:border-[#c8a45d]/50 hover:text-[#f4efe6] transition-colors"
              >
                {isRtl ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={onTogglePlay}
                className="flex items-center gap-1 rounded border border-[#c8a45d]/60 bg-[#c8a45d]/18 px-2.5 py-1 text-[11px] font-semibold text-[#f4efe6] hover:bg-[#c8a45d]/28 transition-colors"
              >
                {timeline.isPlaying ? (
                  <>
                    <Pause className="h-3 w-3" /> {dict.timeline.pause}
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" /> {dict.timeline.play}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onStepYear(1)}
                aria-label={dict.timeline.nextYear}
                title={dict.timeline.nextYear}
                className="rounded border border-[#e7dfd1]/14 bg-[#1c1a17] p-1 text-[#c7bfb2] hover:border-[#c8a45d]/50 hover:text-[#f4efe6] transition-colors"
              >
                {isRtl ? <ChevronLeft className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => onStepCampaign(1)}
                title={dict.timeline.nextCampaign}
                className="rounded border border-[#e7dfd1]/14 bg-[#1c1a17] px-2 py-1 text-[11px] text-[#c7bfb2] hover:border-[#c8a45d]/50 hover:text-[#f4efe6] transition-colors"
              >
                {dict.timeline.nextCampaign}
              </button>
              <select
                aria-label={dict.timeline.speedAria}
                value={timeline.speedYearsPerSecond}
                onChange={(e) => onSpeedChange(Number(e.target.value))}
                className="rounded border border-[#e7dfd1]/14 bg-[#1c1a17] px-1.5 py-1 text-[11px] text-[#d6cec0] focus:outline-none focus:border-[#c8a45d]"
              >
                {SPEEDS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Inline Minimal Era Tabs */}
          <div className="flex items-center gap-0.5 rounded-md border border-[#e7dfd1]/10 bg-[#1c1a17] p-0.5">
            {OTTOMAN_PERIODS.map((era) => {
              const active = timeline.period.id === era.id;
              const locEra = dict.periods[era.id]?.label ?? era.label;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => onYearChange(era.startYear)}
                  title={`${locEra} (${era.startYear}–${era.endYear})`}
                  className={`rounded px-2 py-1 text-[10.5px] font-medium transition-colors ${
                    active
                      ? 'bg-[#c8a45d]/22 text-[#f4efe6]'
                      : 'text-[#8c8479] hover:text-[#d6cec0]'
                  }`}
                >
                  {locEra}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Scrubber */}
        <div>
          <input
            type="range"
            aria-label={dict.timeline.sliderAria}
            min={OTTOMAN_MIN_YEAR}
            max={OTTOMAN_MAX_YEAR}
            value={timeline.year}
            onChange={(e) => onYearChange(Number(e.target.value))}
            className="imperial-slider w-full"
          />
          <div className="mt-0.5 flex justify-between text-[9.5px] text-[#7d756b] tabular-nums">
            <span>1299</span>
            <span>1453</span>
            <span>1579</span>
            <span>1699</span>
            <span>1792</span>
            <span>1922</span>
          </div>
        </div>

        {/* Compact Single-Line Event Ticker (only when current year has events) */}
        {hasTicker && (
          <div className="flex items-center gap-1.5 overflow-x-auto border-t border-[#e7dfd1]/10 pt-2 pb-0.5">
            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[#8c8479]">
              {timeline.year}:
            </span>
            {yearEvents.map((ev) => {
              const meta = CHRONICLE_CATEGORY_META[ev.category];
              return (
                <span
                  key={ev.id}
                  title={ev.summary}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-[10.5px] font-medium ${meta.badgeCls}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full border ${meta.dotCls}`} />
                  <span>{ev.title}</span>
                  <span className="text-[#8c8479]">{dict.chronicleCategories[ev.category]}</span>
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
                  className={`shrink-0 flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-[10.5px] font-medium transition-colors hover:border-[#f4efe6]/45 ${cat.cssBadge}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full border ${cat.cssDot}`} />
                  <span>{r.name}</span>
                  <span className="text-[#8c8479]">
                    {dict.categories[r.acquisitionMethod].shortLabel}
                  </span>
                </button>
              );
            })}
            {stats.newlyFailed.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectSettlement(r)}
                className={`shrink-0 flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-[10.5px] font-medium transition-colors hover:border-[#f4efe6]/45 ${MAP_CATEGORIES.failed_attempt.cssBadge}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full border ${MAP_CATEGORIES.failed_attempt.cssDot}`} />
                <span>{r.name}</span>
                <span className="text-[#8c8479]">{dict.timeline.failedTag}</span>
              </button>
            ))}
            {stats.newlyLost.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectSettlement(r)}
                className={`shrink-0 flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-[10.5px] font-medium transition-colors hover:border-[#f4efe6]/45 ${MAP_CATEGORIES.lost_recent.cssBadge}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full border ${MAP_CATEGORIES.lost_recent.cssDot}`} />
                <span>{r.name}</span>
                <span className="text-[#8c8479]">{dict.timeline.lostTag}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </DraggablePanel>
  );
};
