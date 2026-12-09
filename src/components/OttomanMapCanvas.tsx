import React, { useEffect, useMemo, useRef, useState } from 'react';
import { OTTOMAN_CAMPAIGNS } from '../data/ottomanCampaigns';
import type { BasemapStyle } from '../engine/BasemapTileLayer';
import type { CameraMode } from '../engine/CameraController';
import type { ProjectedCampaignBadge } from '../engine/CampaignArrowLayer';
import { MAP_CATEGORIES } from '../engine/MapPalette';
import { OttomanMapEngine } from '../engine/OttomanMapEngine';
import type { ProjectedMapLabel } from '../engine/SettlementLayer';
import { useI18n } from '../i18n/I18nContext';
import type { HoverInfo, MapCategoryFilter, SettlementRecord } from '../types/ottoman';
import { LegendFilterBar } from './LegendFilterBar';
import { MapNavigationControls } from './MapNavigationControls';

interface OttomanMapCanvasProps {
  records: readonly SettlementRecord[];
  year: number;
  selectedId: string | null;
  basemapStyle: BasemapStyle;
  cameraMode: CameraMode;
  showAllLabels: boolean;
  showCampaignArrows: boolean;
  categoryFilter: MapCategoryFilter;
  flyRequest: { record: SettlementRecord; nonce: number } | null;
  flyCoordRequest: { lat: number; lng: number; distance?: number; nonce: number } | null;
  resetCameraNonce: number;
  onCategoryFilterChange: (next: MapCategoryFilter) => void;
  onToggleCameraMode: () => void;
  onResetCamera: () => void;
  onSelectSettlement: (record: SettlementRecord | null) => void;
}

export const OttomanMapCanvas: React.FC<OttomanMapCanvasProps> = ({
  records,
  year,
  selectedId,
  basemapStyle,
  cameraMode,
  showAllLabels,
  showCampaignArrows,
  categoryFilter,
  flyRequest,
  flyCoordRequest,
  resetCameraNonce,
  onCategoryFilterChange,
  onToggleCameraMode,
  onResetCamera,
  onSelectSettlement,
}) => {
  const { locale, dict, content } = useI18n();
  const localizedCampaigns = useMemo(
    () => content.localizeCampaigns(OTTOMAN_CAMPAIGNS, locale),
    [content, locale]
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<OttomanMapEngine | null>(null);
  const onSelectRef = useRef(onSelectSettlement);
  const recordsRef = useRef(records);
  const [hoverInfo, setHoverInfo] = useState<HoverInfo | null>(null);
  const [labels, setLabels] = useState<ProjectedMapLabel[]>([]);
  const [campaignBadges, setCampaignBadges] = useState<ProjectedCampaignBadge[]>([]);

  useEffect(() => {
    onSelectRef.current = onSelectSettlement;
  }, [onSelectSettlement]);

  useEffect(() => {
    recordsRef.current = records;
  }, [records]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const engine = new OttomanMapEngine(el, {
      onSelectSettlement: (record) => onSelectRef.current(record),
      onHoverSettlement: (hover) => setHoverInfo(hover),
      onLabelsUpdated: (nextLabels) => setLabels(nextLabels),
      onCampaignBadgesUpdated: (nextBadges) => setCampaignBadges(nextBadges),
    });
    engine.setEmpireTitles(dict.empireTitles);
    engine.setCampaigns(localizedCampaigns);
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    engineRef.current?.setEmpireTitles(dict.empireTitles);
  }, [dict.empireTitles]);

  useEffect(() => {
    engineRef.current?.setCampaigns(localizedCampaigns);
  }, [localizedCampaigns]);

  useEffect(() => {
    engineRef.current?.setRecords(records, year);
  }, [records]);

  useEffect(() => {
    engineRef.current?.setYear(year);
  }, [year]);

  useEffect(() => {
    engineRef.current?.setSelectedSettlement(selectedId);
  }, [selectedId]);

  useEffect(() => {
    engineRef.current?.setBasemapStyle(basemapStyle);
  }, [basemapStyle]);

  useEffect(() => {
    engineRef.current?.setCameraMode(cameraMode);
  }, [cameraMode]);

  useEffect(() => {
    engineRef.current?.setShowAllLabels(showAllLabels);
  }, [showAllLabels]);

  useEffect(() => {
    engineRef.current?.setShowCampaignArrows(showCampaignArrows);
  }, [showCampaignArrows]);

  useEffect(() => {
    engineRef.current?.setCategoryFilter(categoryFilter);
  }, [categoryFilter]);

  useEffect(() => {
    if (flyRequest) {
      engineRef.current?.flyToSettlement(flyRequest.record);
    }
  }, [flyRequest]);

  useEffect(() => {
    if (flyCoordRequest) {
      engineRef.current?.flyToLatLng(
        flyCoordRequest.lat,
        flyCoordRequest.lng,
        flyCoordRequest.distance ?? 15
      );
    }
  }, [flyCoordRequest]);

  useEffect(() => {
    if (resetCameraNonce > 0) {
      engineRef.current?.resetCamera();
    }
  }, [resetCameraNonce]);

  const getHoverBadge = (info: HoverInfo) => {
    if (info.status === 'unconquered') {
      return {
        label: dict.statuses.unconquered,
        cls: 'border-[#e7dfd1]/14 bg-[#1c1a17] text-[#a8a095]',
        dot: 'bg-[#5c5a54] border-[#8f8c84]',
      };
    }
    if (info.status === 'failed_attempt') {
      return {
        label: dict.categories.failed_attempt.label,
        cls: MAP_CATEGORIES.failed_attempt.cssBadge,
        dot: MAP_CATEGORIES.failed_attempt.cssDot,
      };
    }
    if (info.status === 'lost_recent') {
      return {
        label: dict.categories.lost_recent.label,
        cls: MAP_CATEGORIES.lost_recent.cssBadge,
        dot: MAP_CATEGORIES.lost_recent.cssDot,
      };
    }
    if (info.status === 'lost') {
      return {
        label: dict.categories.lost.label,
        cls: MAP_CATEGORIES.lost.cssBadge,
        dot: MAP_CATEGORIES.lost.cssDot,
      };
    }
    const cat = MAP_CATEGORIES[info.record.acquisitionMethod];
    return {
      label: dict.categories[info.record.acquisitionMethod].label,
      cls: cat.cssBadge,
      dot: cat.cssDot,
    };
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label={dict.documentTitle}
      />

      {/* Projected City & Campaign Badges — ONE unified matte charcoal surface, color carried only by crisp dot */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {labels.map((lbl) => {
          const isFailed = lbl.status === 'failed_attempt';
          const isLostRecent = lbl.status === 'lost_recent';
          const dotClass = isFailed
            ? MAP_CATEGORIES.failed_attempt.cssDot
            : isLostRecent
              ? MAP_CATEGORIES.lost_recent.cssDot
              : MAP_CATEGORIES[lbl.acquisitionMethod].cssDot;

          const zCls = lbl.isSelected
            ? 'border-[#f4efe6] z-30 shadow-md'
            : lbl.isCapital
              ? 'border-[#c8a45d]/65 z-25 shadow-sm'
              : 'border-[#e7dfd1]/18 z-15';

          return (
            <button
              key={lbl.id}
              type="button"
              onClick={() => {
                const rec = recordsRef.current.find((r) => r.id === lbl.id);
                if (rec) onSelectRef.current(rec);
              }}
              style={{
                transform: `translate3d(${Math.round(lbl.x)}px, ${Math.round(lbl.y)}px, 0) translate(-50%, -135%)`,
              }}
              className={`pointer-events-auto absolute top-0 left-0 flex items-center gap-1.5 whitespace-nowrap rounded border bg-[#141311]/90 px-2 py-0.5 text-[10px] font-medium leading-tight text-[#f4efe6] backdrop-blur-sm transition-colors hover:border-[#f4efe6] ${zCls}`}
            >
              {lbl.isCapital ? (
                <span className="text-[#c8a45d] text-[10px] leading-none">★</span>
              ) : (
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full border ${dotClass}`} />
              )}
              <span>{lbl.name}</span>
              {(lbl.isCapital || isFailed || isLostRecent || lbl.isSelected) && (
                <span className="text-[#9a9287] tabular-nums">{lbl.year}</span>
              )}
            </button>
          );
        })}

        {/* Unified Matte Campaign Arrow Cards (single background, distinct colored status dot) */}
        {campaignBadges.map((cb) => {
          const isFailed = cb.outcome === 'failed';
          const cat = isFailed
            ? MAP_CATEGORIES.failed_attempt
            : MAP_CATEGORIES[cb.acquisitionMethod];

          return (
            <div
              key={cb.id}
              style={{
                transform: `translate3d(${Math.round(cb.x)}px, ${Math.round(cb.y)}px, 0) translate(-50%, -50%)`,
              }}
              className="pointer-events-none absolute top-0 left-0 z-30 max-w-[230px] rounded-md border border-[#e7dfd1]/20 bg-[#141311]/94 px-2.5 py-1.5 text-start shadow-xl backdrop-blur-md"
            >
              <div className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full border ${cat.cssDot}`} />
                <span className="text-[9.5px] font-semibold tracking-[0.05em] text-[#a8a095] uppercase truncate">
                  {cb.commander}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-[#f4efe6] leading-tight">
                {cb.title} <span className="font-normal text-[#9a9287] tabular-nums">· {cb.year}</span>
              </div>
              <div className="mt-0.5 text-[9.5px] text-[#8c8479] leading-snug">
                {cb.targets}
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive 6-Category Legend Filter */}
      <LegendFilterBar
        activeFilter={categoryFilter}
        onChangeFilter={onCategoryFilterChange}
      />

      {/* Google-Maps-Style Zoom / Tilt / Reset Controls */}
      <MapNavigationControls
        cameraMode={cameraMode}
        onZoomIn={() => engineRef.current?.zoomIn()}
        onZoomOut={() => engineRef.current?.zoomOut()}
        onResetCamera={onResetCamera}
        onToggleCameraMode={onToggleCameraMode}
      />

      {/* Floating Hover Tooltip */}
      {hoverInfo && (() => {
        const badge = getHoverBadge(hoverInfo);
        return (
          <div
            role="tooltip"
            style={{
              left: Math.min(hoverInfo.screenX + 16, window.innerWidth - 275),
              top: Math.max(66, Math.min(hoverInfo.screenY - 12, window.innerHeight - 135)),
            }}
            className="pointer-events-none fixed z-50 w-64 rounded-md border border-[#e7dfd1]/20 bg-[#141311]/95 p-2.5 shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-display text-sm font-semibold text-[#f4efe6]">
                  {hoverInfo.record.name}
                </p>
                <p className="text-[11px] text-[#8c8479]">
                  {hoverInfo.record.province} · {hoverInfo.record.district}
                </p>
              </div>
              <span className="rounded bg-[#1c1a17] border border-[#e7dfd1]/12 px-1.5 py-0.5 text-xs font-semibold text-[#e7dfd1] tabular-nums">
                {hoverInfo.record.conqueredYear}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 text-[10px] font-medium ${badge.cls}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full border ${badge.dot}`} />
                {badge.label}
              </span>
              <span className="text-[10px] text-[#a8a095] truncate">
                {hoverInfo.record.sultan}
              </span>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
