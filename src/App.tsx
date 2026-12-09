import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DirectoryPanel } from './components/DirectoryPanel';
import { OttomanMapCanvas } from './components/OttomanMapCanvas';
import { RecordFormModal } from './components/RecordFormModal';
import { SettlementInspector } from './components/SettlementInspector';
import { TimelineDock } from './components/TimelineDock';
import { TopHeaderBar } from './components/TopHeaderBar';
import { OTTOMAN_CAMPAIGNS } from './data/ottomanCampaigns';
import { ConquestRepository } from './domain/ConquestRepository';
import { TimelineController, type TimelineSnapshot } from './domain/TimelineController';
import type { BasemapStyle } from './engine/BasemapTileLayer';
import type { CameraMode } from './engine/CameraController';
import { useI18n } from './i18n/I18nContext';
import type {
  DirectoryFilter,
  MapCategoryFilter,
  OttomanCampaign,
  PanelPosition,
  SettlementRecord,
} from './types/ottoman';

const INITIAL_FILTER: DirectoryFilter = {
  query: '',
  region: 'ALL',
  status: 'ALL',
  method: 'ALL',
};

export const App: React.FC = () => {
  const { locale, dict, isRtl, content, format } = useI18n();
  const repositoryRef = useRef<ConquestRepository | null>(null);
  const timelineRef = useRef<TimelineController | null>(null);

  if (!repositoryRef.current) {
    repositoryRef.current = new ConquestRepository();
  }
  if (!timelineRef.current) {
    timelineRef.current = new TimelineController(1299);
  }

  const [records, setRecords] = useState<readonly SettlementRecord[]>(() =>
    repositoryRef.current!.getAll()
  );
  const [timeline, setTimeline] = useState<TimelineSnapshot>(() =>
    timelineRef.current!.getSnapshot()
  );
  const [filter, setFilter] = useState<DirectoryFilter>(INITIAL_FILTER);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [basemapStyle, setBasemapStyle] = useState<BasemapStyle>('eu5');
  const [cameraMode, setCameraMode] = useState<CameraMode>('topdown');
  const [showAllLabels, setShowAllLabels] = useState(true);
  const [showCampaignArrows, setShowCampaignArrows] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<MapCategoryFilter>('ALL');
  const [flyRequest, setFlyRequest] = useState<{ record: SettlementRecord; nonce: number } | null>(
    null
  );
  const [flyCoordRequest, setFlyCoordRequest] = useState<{
    lat: number;
    lng: number;
    distance?: number;
    nonce: number;
  } | null>(null);
  const [resetCameraNonce, setResetCameraNonce] = useState(0);
  const [layoutResetSignal, setLayoutResetSignal] = useState(0);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Start uncluttered: map + slim left directory + bottom timeline; inspector opens on click
  const [panelsVisible, setPanelsVisible] = useState({
    timeline: true,
    directory: true,
    inspector: false,
  });

  const [panelOrder, setPanelOrder] = useState<string[]>(['directory', 'inspector', 'timeline']);
  const [editingModal, setEditingModal] = useState<{
    open: boolean;
    record: SettlementRecord | null;
  }>({ open: false, record: null });

  const bringToFront = useCallback((id: string) => {
    setPanelOrder((prev) => [...prev.filter((p) => p !== id), id]);
  }, []);

  const getZIndex = useCallback(
    (id: string) => 30 + Math.max(0, panelOrder.indexOf(id)),
    [panelOrder]
  );

  // Clean non-overlapping default positions (mirrored cleanly for RTL / Arabic)
  const defaultPositions = useMemo<{
    directory: PanelPosition;
    inspector: PanelPosition;
    timeline: PanelPosition;
  }>(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const h = typeof window !== 'undefined' ? window.innerHeight : 900;
    if (isRtl) {
      return {
        directory: { x: Math.max(14, w - 330), y: 60 },
        inspector: { x: 14, y: 102 },
        timeline: {
          x: Math.max(14, Math.min(w - 344 - 740, Math.round((w - 740) / 2))),
          y: Math.max(70, h - 160),
        },
      };
    }
    return {
      directory: { x: 14, y: 60 },
      inspector: { x: Math.max(14, w - 330), y: 102 },
      timeline: { x: Math.max(344, Math.round((w - 740) / 2)), y: Math.max(70, h - 160) },
    };
  }, [layoutResetSignal, isRtl]);

  // Playback timer
  useEffect(() => {
    if (!timeline.isPlaying) return;
    const intervalMs = Math.max(40, Math.round(1000 / timeline.speedYearsPerSecond));
    const timer = window.setInterval(() => {
      const next = timelineRef.current!.stepYear(1);
      setTimeline(next);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [timeline.isPlaying, timeline.speedYearsPerSecond]);

  // Transient notice timeout
  useEffect(() => {
    if (!statusNotice) return;
    const t = window.setTimeout(() => setStatusNotice(null), 4000);
    return () => window.clearTimeout(t);
  }, [statusNotice]);

  const localizedRecords = useMemo(
    () => content.localizeSettlements(records, locale),
    [content, records, locale]
  );

  const stats = useMemo(() => {
    const raw = repositoryRef.current!.getStatsAtYear(timeline.year);
    return {
      ...raw,
      newlyConquered: content.localizeSettlements(raw.newlyConquered, locale),
      newlyLost: content.localizeSettlements(raw.newlyLost, locale),
      newlyFailed: content.localizeSettlements(raw.newlyFailed, locale),
    };
  }, [records, timeline.year, content, locale]);

  const filteredRecords = useMemo(
    () => ConquestRepository.filterRecords(localizedRecords, filter, timeline.year, locale),
    [localizedRecords, filter, timeline.year, locale]
  );

  const selectedRecord = useMemo(
    () => (selectedId ? localizedRecords.find((r) => r.id === selectedId) ?? null : null),
    [localizedRecords, selectedId]
  );

  const handleSelectSettlement = useCallback(
    (record: SettlementRecord | null) => {
      if (!record || record.id === selectedId) {
        setSelectedId(null);
        setPanelsVisible((prev) => ({ ...prev, inspector: false }));
        return;
      }
      setSelectedId(record.id);
      setFlyRequest((prev) => ({ record, nonce: (prev?.nonce ?? 0) + 1 }));
      setPanelsVisible((prev) => ({ ...prev, inspector: true }));
      bringToFront('inspector');
    },
    [bringToFront, selectedId]
  );

  const handleYearChange = useCallback((year: number) => {
    setTimeline(timelineRef.current!.setYear(year));
  }, []);

  const handleStepYear = useCallback((delta: number) => {
    setTimeline(timelineRef.current!.stepYear(delta));
  }, []);

  const handleSelectCampaign = useCallback(
    (campaign: OttomanCampaign) => {
      const locCampaign = content.localizeCampaign(campaign, locale);
      setTimeline(timelineRef.current!.setPlaying(false));
      setTimeline(timelineRef.current!.setYear(locCampaign.year));
      setShowCampaignArrows(true);
      const midWp = locCampaign.waypoints[Math.floor(locCampaign.waypoints.length / 2)];
      if (midWp) {
        setFlyCoordRequest((prev) => ({
          lat: midWp[0],
          lng: midWp[1],
          distance: 16,
          nonce: (prev?.nonce ?? 0) + 1,
        }));
      }
      setStatusNotice(
        `${locCampaign.year} · ${locCampaign.commander}: ${locCampaign.title}`
      );
    },
    [content, locale]
  );

  const handleStepCampaign = useCallback(
    (direction: -1 | 1) => {
      const curYear = timelineRef.current!.getSnapshot().year;
      const sorted = [...OTTOMAN_CAMPAIGNS].sort((a, b) => a.year - b.year);
      const target =
        direction === 1
          ? sorted.find((c) => c.year > curYear) ?? sorted[0]
          : [...sorted].reverse().find((c) => c.year < curYear) ?? sorted[sorted.length - 1];
      handleSelectCampaign(target);
    },
    [handleSelectCampaign]
  );

  const handleTogglePlay = useCallback(() => {
    setTimeline(timelineRef.current!.togglePlay());
  }, []);

  const handleSpeedChange = useCallback((speed: number) => {
    setTimeline(timelineRef.current!.setSpeed(speed));
  }, []);

  const handleSaveRecord = useCallback(
    (record: SettlementRecord) => {
      const updated = repositoryRef.current!.upsert(record);
      setRecords(updated);
      setSelectedId(record.id);
      setFlyRequest((prev) => ({ record, nonce: (prev?.nonce ?? 0) + 1 }));
      setEditingModal({ open: false, record: null });
      setStatusNotice(format(dict.notices.recordSaved, { name: record.name }));
    },
    [dict.notices.recordSaved, format]
  );

  const handleDeleteRecord = useCallback(
    (record: SettlementRecord) => {
      const updated = repositoryRef.current!.delete(record.id);
      setRecords(updated);
      setSelectedId(null);
      setStatusNotice(format(dict.notices.recordDeleted, { name: record.name }));
    },
    [dict.notices.recordDeleted, format]
  );

  const handleExportJson = useCallback(() => {
    const json = repositoryRef.current!.exportJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `osmanli-fetih-kayitlari-${timeline.year}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusNotice(dict.notices.exported);
  }, [dict.notices.exported, timeline.year]);

  const handleImportJson = useCallback(
    (text: string) => {
      const res = repositoryRef.current!.importJson(text);
      if (!res.ok) {
        setStatusNotice(res.error);
        return;
      }
      setRecords(res.records);
      setSelectedId(res.records[0]?.id ?? null);
      setStatusNotice(format(dict.notices.imported, { count: res.records.length }));
    },
    [dict.notices.imported, format]
  );

  const handleResetDefault = useCallback(() => {
    const restored = repositoryRef.current!.resetToDefault();
    setRecords(restored);
    setSelectedId('istanbul');
    setStatusNotice(dict.notices.resetDone);
  }, [dict.notices.resetDone]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#0b1522]">
      <TopHeaderBar
        timeline={timeline}
        conqueredCount={stats.conquered}
        basemapStyle={basemapStyle}
        showAllLabels={showAllLabels}
        showCampaignArrows={showCampaignArrows}
        panelsVisible={panelsVisible}
        onSelectBasemap={setBasemapStyle}
        onToggleLabels={() => setShowAllLabels((v) => !v)}
        onToggleCampaignArrows={() => setShowCampaignArrows((v) => !v)}
        onTogglePanel={(panel) => {
          setPanelsVisible((prev) => {
            const nextVal = !prev[panel];
            if (nextVal) bringToFront(panel);
            return { ...prev, [panel]: nextVal };
          });
        }}
        onResetLayout={() => setLayoutResetSignal((n) => n + 1)}
      />

      {/* Fullscreen High-Res Top-Down Three.js Map */}
      <main className="h-full w-full pt-12">
        <OttomanMapCanvas
          records={localizedRecords}
          year={timeline.year}
          selectedId={selectedId}
          basemapStyle={basemapStyle}
          cameraMode={cameraMode}
          showAllLabels={showAllLabels}
          showCampaignArrows={showCampaignArrows}
          categoryFilter={categoryFilter}
          flyRequest={flyRequest}
          flyCoordRequest={flyCoordRequest}
          resetCameraNonce={resetCameraNonce}
          onCategoryFilterChange={setCategoryFilter}
          onToggleCameraMode={() => setCameraMode((m) => (m === 'topdown' ? 'angled' : 'topdown'))}
          onResetCamera={() => setResetCameraNonce((n) => n + 1)}
          onSelectSettlement={handleSelectSettlement}
        />
      </main>

      {/* Transient Feedback Toast */}
      {statusNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-14 left-1/2 z-50 -translate-x-1/2 rounded-md border border-[#c8a45d]/45 bg-[#141311]/95 px-3.5 py-1.5 text-xs font-medium text-[#f4efe6] shadow-lg backdrop-blur-md"
        >
          {statusNotice}
        </div>
      )}

      {/* Draggable Panels */}
      {panelsVisible.directory && (
        <DirectoryPanel
          timeline={timeline}
          records={filteredRecords}
          year={timeline.year}
          selectedId={selectedId}
          filter={filter}
          defaultPosition={defaultPositions.directory}
          resetSignal={layoutResetSignal}
          zIndex={getZIndex('directory')}
          onFocus={bringToFront}
          onClose={() => setPanelsVisible((p) => ({ ...p, directory: false }))}
          onFilterChange={setFilter}
          onSelectSettlement={handleSelectSettlement}
          onSelectCampaign={handleSelectCampaign}
          onJumpToYear={handleYearChange}
          onAddNew={() => setEditingModal({ open: true, record: null })}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onResetDefault={handleResetDefault}
        />
      )}

      {panelsVisible.inspector && (
        <SettlementInspector
          record={selectedRecord}
          year={timeline.year}
          defaultPosition={defaultPositions.inspector}
          resetSignal={layoutResetSignal}
          zIndex={getZIndex('inspector')}
          onFocus={bringToFront}
          onClose={() => {
            setSelectedId(null);
            setPanelsVisible((p) => ({ ...p, inspector: false }));
          }}
          onJumpToYear={handleYearChange}
          onFlyTo={(r) => setFlyRequest((prev) => ({ record: r, nonce: (prev?.nonce ?? 0) + 1 }))}
          onEdit={(r) => setEditingModal({ open: true, record: r })}
          onDelete={handleDeleteRecord}
        />
      )}

      {panelsVisible.timeline && (
        <TimelineDock
          timeline={timeline}
          stats={stats}
          defaultPosition={defaultPositions.timeline}
          resetSignal={layoutResetSignal}
          zIndex={getZIndex('timeline')}
          onFocus={bringToFront}
          onClose={() => setPanelsVisible((p) => ({ ...p, timeline: false }))}
          onYearChange={handleYearChange}
          onStepYear={handleStepYear}
          onStepCampaign={handleStepCampaign}
          onTogglePlay={handleTogglePlay}
          onSpeedChange={handleSpeedChange}
          onSelectSettlement={handleSelectSettlement}
        />
      )}

      {/* Add/Edit Historical Record Modal */}
      {editingModal.open && (
        <RecordFormModal
          initialRecord={editingModal.record}
          onSave={handleSaveRecord}
          onCancel={() => setEditingModal({ open: false, record: null })}
        />
      )}
    </div>
  );
};
