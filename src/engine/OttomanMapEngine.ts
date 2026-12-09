import * as THREE from 'three';
import {
  buildTurkeyTerritoryRules,
  buildWorldCountryRules,
} from '../data/ottomanTerritories';
import { ConquestRepository } from '../domain/ConquestRepository';
import type { HoverInfo, MapCategoryFilter, OttomanCampaign, SettlementRecord } from '../types/ottoman';
import { BasemapTileLayer, type BasemapStyle } from './BasemapTileLayer';
import { CameraController, type CameraMode } from './CameraController';
import {
  CampaignArrowLayer,
  type ProjectedCampaignBadge,
} from './CampaignArrowLayer';
import { GeoProjection } from './GeoProjection';
import { GeoTerritoryLayer } from './GeoTerritoryLayer';
import { SettlementLayer, type ProjectedMapLabel } from './SettlementLayer';

export interface MapEngineCallbacks {
  onSelectSettlement: (record: SettlementRecord | null) => void;
  onHoverSettlement: (hover: HoverInfo | null) => void;
  onLabelsUpdated: (labels: ProjectedMapLabel[]) => void;
  onCampaignBadgesUpdated: (badges: ProjectedCampaignBadge[]) => void;
}

/**
 * Main Three.js scene facade coordinating:
 * - High-resolution multi-zoom WebMercator basemap tiles (BasemapTileLayer)
 * - Real 81-province Turkey + World GeoJSON polygons (GeoTerritoryLayer)
 * - Sultan / Grand Vizier directional campaign arrows (CampaignArrowLayer)
 * - Flat surface markers + projected labels (SettlementLayer)
 * - Top-Down / Angled 3D camera controller (CameraController)
 */
export class OttomanMapEngine {
  private readonly container: HTMLElement;
  private readonly callbacks: MapEngineCallbacks;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly projection: GeoProjection;
  private readonly basemap: BasemapTileLayer;
  private readonly territories: GeoTerritoryLayer;
  private readonly campaigns: CampaignArrowLayer;
  private readonly settlements: SettlementLayer;
  private readonly cameraController: CameraController;
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointerNdc = new THREE.Vector2();
  private readonly resizeObserver: ResizeObserver;
  private readonly motionMedia: MediaQueryList;

  private recordById = new Map<string, SettlementRecord>();
  private currentYear = 1299;
  private showAllLabels = true;
  private reducedMotion = false;
  private rafId: number | null = null;
  private startTimeMs = performance.now();
  private lastLabelEmitMs = 0;
  private pointerDownPos: { x: number; y: number } | null = null;
  private disposed = false;

  constructor(container: HTMLElement, callbacks: MapEngineCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = this.motionMedia.matches;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1522);

    this.projection = new GeoProjection();
    this.basemap = new BasemapTileLayer(this.projection);
    this.territories = new GeoTerritoryLayer(this.projection);
    this.campaigns = new CampaignArrowLayer(this.projection);
    this.settlements = new SettlementLayer(this.projection);
    this.cameraController = new CameraController(
      this.renderer.domElement,
      width / height,
      this.reducedMotion
    );

    this.scene.add(this.basemap.group);
    this.scene.add(this.territories.group);
    this.scene.add(this.campaigns.group);
    this.scene.add(this.settlements.group);

    this.campaigns.updateForYear(this.currentYear);

    void this.territories.load(
      buildTurkeyTerritoryRules(),
      buildWorldCountryRules(),
      this.currentYear
    );

    this.bindEvents();

    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);

    this.startLoop();
  }

  private bindEvents(): void {
    const el = this.renderer.domElement;
    el.addEventListener('pointermove', this.onPointerMove);
    el.addEventListener('pointerdown', this.onPointerDown);
    el.addEventListener('pointerup', this.onPointerUp);
    el.addEventListener('pointerleave', this.onPointerLeave);
    this.motionMedia.addEventListener('change', this.onMotionPrefChange);
  }

  private readonly onMotionPrefChange = (e: MediaQueryListEvent): void => {
    this.reducedMotion = e.matches;
    this.cameraController.setReducedMotion(e.matches);
  };

  private readonly onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0) {
      this.pointerDownPos = null;
      return;
    }
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private readonly onPointerLeave = (): void => {
    this.settlements.setHoveredId(null);
    this.territories.setHoveredKey(null);
    this.renderer.domElement.style.cursor = 'grab';
    this.callbacks.onHoverSettlement(null);
  };

  private pickInteractive(clientX: number, clientY: number): {
    record: SettlementRecord | null;
    territoryKey: string | null;
    overrideLabel?: string;
    overrideConqueredYear?: number;
  } {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return { record: null, territoryKey: null };
    }

    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.cameraController.camera);

    const markerHits = this.raycaster.intersectObjects(
      this.settlements.getHitMeshes() as THREE.Object3D[],
      false
    );
    if (markerHits.length > 0) {
      const id = markerHits[0].object.userData?.settlementId as string | undefined;
      if (id) {
        const rec = this.recordById.get(id) ?? null;
        return { record: rec, territoryKey: null };
      }
    }

    const polyHits = this.raycaster.intersectObjects(
      this.territories.getHitMeshes() as THREE.Object3D[],
      false
    );
    if (polyHits.length > 0) {
      const ud = polyHits[0].object.userData as {
        territoryKey?: string;
        linkedRecordId?: string;
        territoryLabel?: string;
        conqueredYear?: number;
      };
      const rec = ud.linkedRecordId ? this.recordById.get(ud.linkedRecordId) ?? null : null;
      return {
        record: rec,
        territoryKey: ud.territoryKey ?? null,
        overrideLabel: ud.territoryLabel,
        overrideConqueredYear: ud.conqueredYear,
      };
    }

    return { record: null, territoryKey: null };
  }

  private readonly onPointerMove = (e: PointerEvent): void => {
    const hit = this.pickInteractive(e.clientX, e.clientY);
    this.territories.setHoveredKey(hit.territoryKey);

    if (hit.record) {
      this.settlements.setHoveredId(hit.territoryKey ? null : hit.record.id);
      this.renderer.domElement.style.cursor = 'pointer';
      const displayRecord: SettlementRecord =
        hit.overrideConqueredYear && hit.overrideConqueredYear !== hit.record.conqueredYear
          ? {
              ...hit.record,
              conqueredYear: hit.overrideConqueredYear,
            }
          : hit.record;

      this.callbacks.onHoverSettlement({
        record: displayRecord,
        status: ConquestRepository.getStatusAtYear(displayRecord, this.currentYear),
        screenX: e.clientX,
        screenY: e.clientY,
      });
    } else {
      this.settlements.setHoveredId(null);
      this.renderer.domElement.style.cursor = 'grab';
      this.callbacks.onHoverSettlement(null);
    }
  };

  private readonly onPointerUp = (e: PointerEvent): void => {
    if (e.button !== 0 || !this.pointerDownPos) {
      this.pointerDownPos = null;
      return;
    }
    const dx = e.clientX - this.pointerDownPos.x;
    const dy = e.clientY - this.pointerDownPos.y;
    this.pointerDownPos = null;

    if (Math.hypot(dx, dy) > 6) return;

    const hit = this.pickInteractive(e.clientX, e.clientY);
    this.callbacks.onSelectSettlement(hit.record);
  };

  public setRecords(records: readonly SettlementRecord[], year: number): void {
    this.recordById = new Map(records.map((r) => [r.id, r]));
    this.currentYear = year;
    this.settlements.syncRecords(records, year);
    this.territories.updateForYear(year);
    this.campaigns.updateForYear(year);
    this.lastLabelEmitMs = 0;
  }

  public setYear(year: number): void {
    this.currentYear = year;
    this.settlements.updateForYear(year);
    this.territories.updateForYear(year);
    this.campaigns.updateForYear(year);
    this.lastLabelEmitMs = 0;
  }

  public setSelectedSettlement(id: string | null): void {
    this.settlements.setSelectedId(id);
    this.territories.setSelectedRecordId(id);
    this.lastLabelEmitMs = 0;
  }

  public setBasemapStyle(style: BasemapStyle): void {
    this.basemap.setStyle(style);
    this.territories.setBasemapStyle(style);
  }

  public setCameraMode(mode: CameraMode): void {
    this.cameraController.setMode(mode);
  }

  public setShowAllLabels(show: boolean): void {
    this.showAllLabels = show;
    this.lastLabelEmitMs = 0;
  }

  public setShowCampaignArrows(show: boolean): void {
    this.campaigns.setVisible(show);
    this.lastLabelEmitMs = 0;
  }

  public setCategoryFilter(filter: MapCategoryFilter): void {
    this.territories.setCategoryFilter(filter);
    this.settlements.setCategoryFilter(filter);
    this.lastLabelEmitMs = 0;
  }

  public setCampaigns(campaigns: readonly OttomanCampaign[]): void {
    this.campaigns.setCampaigns(campaigns);
    this.lastLabelEmitMs = 0;
  }

  public setEmpireTitles(titles: { beylik: string; state: string; empire: string }): void {
    this.territories.setEmpireTitles(titles);
  }

  public zoomIn(): void {
    this.cameraController.zoomByFactor(0.72);
  }

  public zoomOut(): void {
    this.cameraController.zoomByFactor(1.38);
  }

  public flyToSettlement(record: SettlementRecord): void {
    const { x, z } = this.projection.project(record.lat, record.lng);
    this.cameraController.flyTo(x, z, 11.5);
  }

  public flyToLatLng(lat: number, lng: number, distance = 16): void {
    const { x, z } = this.projection.project(lat, lng);
    this.cameraController.flyTo(x, z, distance);
  }

  public resetCamera(): void {
    this.cameraController.resetView();
  }

  private handleResize(): void {
    if (this.disposed) return;
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    this.cameraController.resize(width, height);
    this.renderer.setSize(width, height);
    this.lastLabelEmitMs = 0;
  }

  private startLoop(): void {
    const tick = (nowMs: number) => {
      if (this.disposed) return;
      const elapsedSeconds = (nowMs - this.startTimeMs) / 1000;
      this.cameraController.update(nowMs);
      this.settlements.animate(elapsedSeconds, this.reducedMotion);

      // Stream sharp Zoom-8 detail tiles around camera target when zoomed in
      const target = this.cameraController.controls.target;
      const dist = this.cameraController.camera.position.distanceTo(target);
      this.basemap.updateDetailTiles(target.x, target.z, dist);

      this.renderer.render(this.scene, this.cameraController.camera);

      if (nowMs - this.lastLabelEmitMs > 48) {
        this.lastLabelEmitMs = nowMs;
        const w = this.container.clientWidth;
        const h = this.container.clientHeight;
        if (w > 0 && h > 0) {
          this.callbacks.onLabelsUpdated(
            this.settlements.projectVisibleLabels(
              this.cameraController.camera,
              w,
              h,
              this.showAllLabels
            )
          );
          this.callbacks.onCampaignBadgesUpdated(
            this.campaigns.projectCampaignBadges(this.cameraController.camera, w, h)
          );
        }
      }

      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    const el = this.renderer.domElement;
    el.removeEventListener('pointermove', this.onPointerMove);
    el.removeEventListener('pointerdown', this.onPointerDown);
    el.removeEventListener('pointerup', this.onPointerUp);
    el.removeEventListener('pointerleave', this.onPointerLeave);
    this.motionMedia.removeEventListener('change', this.onMotionPrefChange);

    this.resizeObserver.disconnect();
    this.basemap.dispose();
    this.territories.dispose();
    this.campaigns.dispose();
    this.settlements.dispose();
    this.cameraController.dispose();
    this.renderer.dispose();

    if (el.parentElement === this.container) {
      this.container.removeChild(el);
    }
  }
}
