import React from 'react';
import {
  Clock,
  Compass,
  Crown,
  Eye,
  EyeOff,
  Globe2,
  Layers,
  LayoutGrid,
  ListTree,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import type { TimelineSnapshot } from '../domain/TimelineController';
import type { BasemapStyle } from '../engine/BasemapTileLayer';
import type { CameraMode } from '../engine/CameraController';

interface TopHeaderBarProps {
  timeline: TimelineSnapshot;
  conqueredCount: number;
  basemapStyle: BasemapStyle;
  cameraMode: CameraMode;
  showAllLabels: boolean;
  showCampaignArrows: boolean;
  panelsVisible: {
    timeline: boolean;
    directory: boolean;
    inspector: boolean;
  };
  onToggleBasemap: () => void;
  onToggleCameraMode: () => void;
  onToggleLabels: () => void;
  onToggleCampaignArrows: () => void;
  onTogglePanel: (panel: 'timeline' | 'directory' | 'inspector') => void;
  onResetCamera: () => void;
  onResetLayout: () => void;
}

export const TopHeaderBar: React.FC<TopHeaderBarProps> = ({
  timeline,
  conqueredCount,
  basemapStyle,
  cameraMode,
  showAllLabels,
  showCampaignArrows,
  panelsVisible,
  onToggleBasemap,
  onToggleCameraMode,
  onToggleLabels,
  onToggleCampaignArrows,
  onTogglePanel,
  onResetCamera,
  onResetLayout,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex h-14 items-center justify-between gap-2 border-b border-white/10 bg-[#090f19]/92 px-3.5 backdrop-blur-md">
      {/* Brand & Active Era Summary */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/40 bg-emerald-950/80 text-emerald-300">
          <Crown className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="font-display text-xs sm:text-sm font-bold tracking-wider text-white truncate">
              OSMANLI FETİH ATLASI
            </h1>
            <span className="rounded bg-emerald-500/20 border border-emerald-400/40 px-1.5 py-0.2 text-[11px] font-bold text-emerald-200 tabular-nums">
              {timeline.year}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate">
            <span className="text-emerald-300 font-medium">{timeline.period.label}</span>
            <span>·</span>
            <span className="text-slate-200 truncate">{timeline.sultan.name}</span>
            <span className="hidden lg:inline">·</span>
            <span className="hidden lg:inline text-slate-300">
              Başkent: ★ {timeline.capital.name}
            </span>
            <span className="hidden xl:inline">·</span>
            <span className="hidden xl:inline text-emerald-300/90 tabular-nums">
              {conqueredCount} aktif toprak
            </span>
          </div>
        </div>
      </div>

      {/* Map View Controls + Panel Toggles */}
      <div className="flex items-center gap-1.5 shrink-0">
        {/* Basemap Style Toggle (Uydu / Fiziki / Atlas) */}
        <button
          type="button"
          onClick={onToggleBasemap}
          title="Harita altlığını değiştir (Uydu / Fiziki Topo / Modern Atlas)"
          className="flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2 py-1.5 text-[11px] font-medium text-slate-200 hover:border-emerald-400/50 hover:text-emerald-200 transition-colors"
        >
          <Globe2 className="h-3.5 w-3.5 text-emerald-400" />
          <span className="hidden md:inline">
            {basemapStyle === 'eu5'
              ? 'EU5 Politik'
              : basemapStyle === 'satellite'
                ? 'Uydu Harita'
                : 'Fiziki Topo'}
          </span>
        </button>

        {/* Camera Angle Toggle */}
        <button
          type="button"
          onClick={onToggleCameraMode}
          title="Kamera açısını değiştir (Kuşbakışı / 3B Eğimli)"
          className="flex items-center gap-1 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2 py-1.5 text-[11px] font-medium text-slate-200 hover:border-emerald-400/50 hover:text-emerald-200 transition-colors"
        >
          <Layers className="h-3.5 w-3.5 text-emerald-400" />
          <span className="hidden md:inline">
            {cameraMode === 'topdown' ? 'Kuşbakışı' : '3B Eğimli'}
          </span>
        </button>

        {/* Campaign Arrows Toggle */}
        <button
          type="button"
          onClick={onToggleCampaignArrows}
          aria-pressed={showCampaignArrows}
          title="Padişah / Sadrazam sefer oklarını aç/kapat"
          className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors ${
            showCampaignArrows
              ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100'
              : 'border-slate-700/80 bg-slate-900/80 text-slate-400 hover:text-slate-200'
          }`}
        >
          <span>➔</span>
          <span className="hidden lg:inline">Sefer Okları</span>
        </button>

        {/* Labels Toggle */}
        <button
          type="button"
          onClick={onToggleLabels}
          aria-pressed={showAllLabels}
          title="Harita üzerindeki şehir isimlerini aç/kapat"
          className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors ${
            showAllLabels
              ? 'border-amber-500/45 bg-amber-500/15 text-amber-100'
              : 'border-slate-700/80 bg-slate-900/80 text-slate-400 hover:text-slate-200'
          }`}
        >
          {showAllLabels ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
          <span className="hidden lg:inline">İsimler</span>
        </button>

        <div className="mx-0.5 h-5 w-px bg-slate-700/80" aria-hidden="true" />

        {/* Panel Toggles */}
        <button
          type="button"
          onClick={() => onTogglePanel('directory')}
          aria-pressed={panelsVisible.directory}
          className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors ${
            panelsVisible.directory
              ? 'border-amber-500/45 bg-amber-500/15 text-amber-100'
              : 'border-slate-700/70 bg-slate-900/60 text-slate-400 hover:text-slate-200'
          }`}
        >
          <ListTree className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">İl/İlçe</span>
        </button>

        <button
          type="button"
          onClick={() => onTogglePanel('timeline')}
          aria-pressed={panelsVisible.timeline}
          className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors ${
            panelsVisible.timeline
              ? 'border-amber-500/45 bg-amber-500/15 text-amber-100'
              : 'border-slate-700/70 bg-slate-900/60 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Zaman</span>
        </button>

        <button
          type="button"
          onClick={() => onTogglePanel('inspector')}
          aria-pressed={panelsVisible.inspector}
          className={`flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-medium transition-colors ${
            panelsVisible.inspector
              ? 'border-amber-500/45 bg-amber-500/15 text-amber-100'
              : 'border-slate-700/70 bg-slate-900/60 text-slate-400 hover:text-slate-200'
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Detay</span>
        </button>

        <button
          type="button"
          onClick={onResetCamera}
          title="Kamerayı genel harita görünümüne sıfırla"
          className="rounded-lg border border-slate-700/70 bg-slate-900/70 p-1.5 text-slate-300 hover:border-amber-500/40 hover:text-amber-200 transition-colors"
        >
          <Compass className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onResetLayout}
          title="Panelleri varsayılan yerlerine sıfırla"
          className="flex items-center gap-0.5 rounded-lg border border-slate-700/70 bg-slate-900/70 p-1.5 text-slate-300 hover:border-amber-500/40 hover:text-amber-200 transition-colors"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          <RotateCcw className="h-2.5 w-2.5" />
        </button>
      </div>
    </header>
  );
};
