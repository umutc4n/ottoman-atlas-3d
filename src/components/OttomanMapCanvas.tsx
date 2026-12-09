import React, { useEffect, useRef, useState } from 'react';
import type { BasemapStyle } from '../engine/BasemapTileLayer';
import type { CameraMode } from '../engine/CameraController';
import type { ProjectedCampaignBadge } from '../engine/CampaignArrowLayer';
import { MAP_CATEGORIES } from '../engine/MapPalette';
import { OttomanMapEngine } from '../engine/OttomanMapEngine';
import type { ProjectedMapLabel } from '../engine/SettlementLayer';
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
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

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
        label: 'Henüz Fethedilmedi',
        cls: 'border-slate-600/50 bg-slate-800/80 text-slate-300',
      };
    }
    if (info.status === 'failed_attempt') {
      return {
        label: MAP_CATEGORIES.failed_attempt.label,
        cls: MAP_CATEGORIES.failed_attempt.cssBadge,
      };
    }
    if (info.status === 'lost_recent') {
      return {
        label: MAP_CATEGORIES.lost_recent.label,
        cls: MAP_CATEGORIES.lost_recent.cssBadge,
      };
    }
    if (info.status === 'lost') {
      return {
        label: MAP_CATEGORIES.lost.label,
        cls: MAP_CATEGORIES.lost.cssBadge,
      };
    }
    const cat = MAP_CATEGORIES[info.record.acquisitionMethod];
    return { label: cat.label, cls: cat.cssBadge };
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        ref={containerRef}
        className="h-full w-full"
        aria-label="Osmanlı Devleti 3B Kuşbakışı Fetih Haritası"
      />

      {/* Projected City & Campaign Badges (isolated z-10 stacking context below UI panels) */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {labels.map((lbl) => {
          const isFailed = lbl.status === 'failed_attempt';
          const isLostRecent = lbl.status === 'lost_recent';
          const pillStyle = lbl.isSelected
            ? 'border-white bg-slate-950/95 text-white font-semibold z-30 shadow-lg'
            : isFailed
              ? 'border-red-400/90 bg-red-950/92 text-red-100 font-semibold z-25 shadow-md'
              : isLostRecent
                ? 'border-orange-400/90 bg-orange-950/92 text-orange-100 font-semibold z-25 shadow-md'
                : lbl.acquisitionMethod === 'dowry'
                  ? 'border-purple-300/85 bg-purple-950/90 text-purple-100 font-semibold z-20'
                  : lbl.acquisitionMethod === 'diplomacy'
                    ? 'border-sky-300/85 bg-sky-950/90 text-sky-100 font-semibold z-20'
                    : lbl.isCapital
                      ? 'border-emerald-300 bg-emerald-950/95 text-white font-bold z-25 shadow-md'
                      : 'border-emerald-500/40 bg-[#090f19]/82 text-slate-100 font-medium z-10';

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
              className={`pointer-events-auto absolute top-0 left-0 flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] leading-tight backdrop-blur-sm transition-colors hover:brightness-125 ${pillStyle}`}
            >
              {lbl.isCapital && <span className="text-emerald-300">★</span>}
              {isFailed && <span className="text-red-300">✕</span>}
              <span>{lbl.name}</span>
              {(lbl.isCapital || isFailed || isLostRecent || lbl.isSelected) && (
                <span className="opacity-80 tabular-nums">· {lbl.year}</span>
              )}
            </button>
          );
        })}

        {/* Sultan / Grand Vizier Campaign Arrow Cards */}
        {campaignBadges.map((cb) => {
          const isFailed = cb.outcome === 'failed';
          return (
            <div
              key={cb.id}
              style={{
                transform: `translate3d(${Math.round(cb.x)}px, ${Math.round(cb.y)}px, 0) translate(-50%, -50%)`,
              }}
              className={`pointer-events-none absolute top-0 left-0 z-30 max-w-[250px] rounded-xl border px-2.5 py-1.5 text-center shadow-2xl backdrop-blur-md ${
                isFailed
                  ? 'border-red-400/80 bg-[#240a0c]/92'
                  : cb.acquisitionMethod === 'dowry'
                    ? 'border-purple-400/80 bg-[#1a0b26]/92'
                    : cb.acquisitionMethod === 'diplomacy'
                      ? 'border-sky-400/80 bg-[#081d2b]/92'
                      : 'border-emerald-400/80 bg-[#071c14]/92'
              }`}
            >
              <div
                className={`text-[10px] font-bold tracking-wide uppercase ${
                  isFailed
                    ? 'text-red-300'
                    : cb.acquisitionMethod === 'dowry'
                      ? 'text-purple-300'
                      : cb.acquisitionMethod === 'diplomacy'
                        ? 'text-sky-300'
                        : 'text-emerald-300'
                }`}
              >
                {isFailed ? '✕ BAŞARISIZ SEFER · ' : '⚔ '}
                {cb.commander}
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-white leading-tight">
                {cb.title} ({cb.year})
              </div>
              <div className="mt-0.5 text-[9.5px] text-slate-300 leading-snug">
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
            className="pointer-events-none fixed z-50 w-68 rounded-xl border border-white/15 bg-[#090f19]/95 p-2.5 shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {hoverInfo.record.name}
                </p>
                <p className="text-[11px] text-slate-400">
                  {hoverInfo.record.province} · {hoverInfo.record.district}
                </p>
              </div>
              <span className="rounded-md bg-white/10 px-1.5 py-0.5 text-xs font-bold text-slate-100 tabular-nums">
                {hoverInfo.record.conqueredYear}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span
                className={`inline-block rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${badge.cls}`}
              >
                {badge.label}
              </span>
              <span className="text-[10px] text-slate-300 truncate">
                {hoverInfo.record.sultan}
              </span>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
