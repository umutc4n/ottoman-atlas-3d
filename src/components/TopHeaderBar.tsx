import React from 'react';
import {
  BookOpen,
  Clock,
  LayoutGrid,
  MapPin,
} from 'lucide-react';
import type { TimelineSnapshot } from '../domain/TimelineController';
import type { BasemapStyle } from '../engine/BasemapTileLayer';

interface TopHeaderBarProps {
  timeline: TimelineSnapshot;
  conqueredCount: number;
  basemapStyle: BasemapStyle;
  showAllLabels: boolean;
  showCampaignArrows: boolean;
  panelsVisible: {
    timeline: boolean;
    directory: boolean;
    inspector: boolean;
  };
  onSelectBasemap: (style: BasemapStyle) => void;
  onToggleLabels: () => void;
  onToggleCampaignArrows: () => void;
  onTogglePanel: (panel: 'timeline' | 'directory' | 'inspector') => void;
  onResetLayout: () => void;
}

/**
 * Bespoke minimal cartographic compass-star emblem (no generic icon-in-a-box).
 */
const AtlasEmblem: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="h-5 w-5 shrink-0 text-[#c8a45d]"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
    <path
      d="M12 2.5L13.9 10.1L21.5 12L13.9 13.9L12 21.5L10.1 13.9L2.5 12L10.1 10.1L12 2.5Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    <circle cx="12" cy="12" r="1.6" fill="#141311" />
  </svg>
);

const BASEMAP_OPTIONS: ReadonlyArray<{ id: BasemapStyle; label: string }> = [
  { id: 'eu5', label: 'Politik' },
  { id: 'satellite', label: 'Uydu' },
  { id: 'relief', label: 'Topo' },
];

export const TopHeaderBar: React.FC<TopHeaderBarProps> = ({
  timeline,
  conqueredCount,
  basemapStyle,
  showAllLabels,
  showCampaignArrows,
  panelsVisible,
  onSelectBasemap,
  onToggleLabels,
  onToggleCampaignArrows,
  onTogglePanel,
  onResetLayout,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-12 items-center justify-between gap-3 border-b border-[#e7dfd1]/12 bg-[#141311]/94 px-4 backdrop-blur-md">
      {/* Left: Editorial Wordmark & Live Year Context */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <AtlasEmblem />
          <h1 className="font-display text-xs sm:text-[13px] font-bold tracking-[0.14em] text-[#f4efe6] uppercase">
            Osmanlı Atlası
          </h1>
        </div>

        <span className="hidden sm:block h-4 w-px bg-[#e7dfd1]/15" aria-hidden="true" />

        <div className="hidden sm:flex items-center gap-2 text-[11.5px] text-[#a8a095] min-w-0 truncate">
          <span className="font-semibold text-[#f4efe6] tabular-nums">{timeline.year}</span>
          <span className="opacity-40">/</span>
          <span className="text-[#d6cec0]">{timeline.period.label}</span>
          <span className="hidden md:inline opacity-40">·</span>
          <span className="hidden md:inline truncate text-[#d6cec0]">{timeline.sultan.name}</span>
          <span className="hidden lg:inline opacity-40">·</span>
          <span className="hidden lg:inline text-[#c8a45d]">★ {timeline.capital.name}</span>
          <span className="hidden xl:inline opacity-40">·</span>
          <span className="hidden xl:inline tabular-nums text-[#a8a095]">
            {conqueredCount} toprak
          </span>
        </div>
      </div>

      {/* Right: Restrained Segmented Controls */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Map Mode Segmented Control */}
        <div
          role="group"
          aria-label="Harita görünüm modu"
          className="hidden md:flex items-center rounded-md border border-[#e7dfd1]/12 bg-[#1c1a17] p-0.5"
        >
          {BASEMAP_OPTIONS.map((opt) => {
            const active = basemapStyle === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelectBasemap(opt.id)}
                aria-pressed={active}
                className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                  active
                    ? 'bg-[#f4efe6]/12 text-[#f4efe6]'
                    : 'text-[#9a9287] hover:text-[#d6cec0]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Layer Toggles */}
        <div className="hidden lg:flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleCampaignArrows}
            aria-pressed={showCampaignArrows}
            className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
              showCampaignArrows
                ? 'border-[#c8a45d]/45 bg-[#c8a45d]/12 text-[#f4efe6]'
                : 'border-transparent text-[#8c8479] hover:text-[#d6cec0]'
            }`}
          >
            Seferler
          </button>
          <button
            type="button"
            onClick={onToggleLabels}
            aria-pressed={showAllLabels}
            className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
              showAllLabels
                ? 'border-[#c8a45d]/45 bg-[#c8a45d]/12 text-[#f4efe6]'
                : 'border-transparent text-[#8c8479] hover:text-[#d6cec0]'
            }`}
          >
            İsimler
          </button>
        </div>

        <span className="h-4 w-px bg-[#e7dfd1]/15" aria-hidden="true" />

        {/* Panel Visibility Toggles */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onTogglePanel('directory')}
            aria-pressed={panelsVisible.directory}
            title="Devlet Defteri paneli"
            className={`flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
              panelsVisible.directory
                ? 'border-[#e7dfd1]/25 bg-[#f4efe6]/10 text-[#f4efe6]'
                : 'border-transparent text-[#8c8479] hover:text-[#d6cec0]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Defter</span>
          </button>

          <button
            type="button"
            onClick={() => onTogglePanel('timeline')}
            aria-pressed={panelsVisible.timeline}
            title="Zaman Çizelgesi paneli"
            className={`flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
              panelsVisible.timeline
                ? 'border-[#e7dfd1]/25 bg-[#f4efe6]/10 text-[#f4efe6]'
                : 'border-transparent text-[#8c8479] hover:text-[#d6cec0]'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Zaman</span>
          </button>

          <button
            type="button"
            onClick={() => onTogglePanel('inspector')}
            aria-pressed={panelsVisible.inspector}
            title="Seçili yerleşim detayı"
            className={`flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
              panelsVisible.inspector
                ? 'border-[#e7dfd1]/25 bg-[#f4efe6]/10 text-[#f4efe6]'
                : 'border-transparent text-[#8c8479] hover:text-[#d6cec0]'
            }`}
          >
            <MapPin className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onResetLayout}
            title="Panel konumlarını sıfırla"
            className="rounded-md p-1.5 text-[#8c8479] hover:bg-[#f4efe6]/8 hover:text-[#f4efe6] transition-colors"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
