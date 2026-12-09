import * as THREE from 'three';
import { ConquestRepository } from '../domain/ConquestRepository';
import type {
  AcquisitionMethod,
  MapCategoryFilter,
  SettlementRecord,
  SettlementStatusAtYear,
} from '../types/ottoman';
import type { GeoProjection } from './GeoProjection';
import { MAP_CATEGORIES } from './MapPalette';

export interface ProjectedMapLabel {
  id: string;
  name: string;
  year: number;
  x: number;
  y: number;
  acquisitionMethod: AcquisitionMethod;
  status: SettlementStatusAtYear;
  isCapital: boolean;
  isSelected: boolean;
}

interface MarkerEntry {
  record: SettlementRecord;
  root: THREE.Group;
  dot: THREE.Mesh;
  hitMesh: THREE.Mesh;
  status: SettlementStatusAtYear;
  isRecent: boolean;
  isActiveCapital: boolean;
}

/**
 * Renders clean, flat surface dots colored by historical acquisition/outcome
 * category (zero rings, zero 3D protrusions) and projects decluttered
 * screen-space labels for active capitals, failed sieges, and major cities.
 */
export class SettlementLayer {
  public readonly group = new THREE.Group();
  private readonly projection: GeoProjection;
  private readonly entries = new Map<string, MarkerEntry>();
  private readonly hitMeshes: THREE.Object3D[] = [];

  private readonly dotGeo = new THREE.CircleGeometry(0.14, 16);
  private readonly hitGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.4, 10);

  private readonly materials: Record<string, THREE.MeshBasicMaterial>;
  private readonly matHit: THREE.MeshBasicMaterial;

  private selectedId: string | null = null;
  private hoveredId: string | null = null;
  private categoryFilter: MapCategoryFilter = 'ALL';
  private readonly tempVec = new THREE.Vector3();

  constructor(projection: GeoProjection) {
    this.projection = projection;
    this.group.name = 'OttomanSettlementMarkers';

    this.materials = {
      conquest: new THREE.MeshBasicMaterial({ color: MAP_CATEGORIES.conquest.hexBorder, side: THREE.DoubleSide }),
      dowry: new THREE.MeshBasicMaterial({ color: MAP_CATEGORIES.dowry.hexBorder, side: THREE.DoubleSide }),
      diplomacy: new THREE.MeshBasicMaterial({ color: MAP_CATEGORIES.diplomacy.hexBorder, side: THREE.DoubleSide }),
      failed_attempt: new THREE.MeshBasicMaterial({ color: MAP_CATEGORIES.failed_attempt.hexBorder, side: THREE.DoubleSide }),
      lost_recent: new THREE.MeshBasicMaterial({ color: MAP_CATEGORIES.lost_recent.hexBorder, side: THREE.DoubleSide }),
      lost: new THREE.MeshBasicMaterial({ color: MAP_CATEGORIES.lost.hexBorder, transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
      unconquered: new THREE.MeshBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.3, side: THREE.DoubleSide }),
    };
    this.matHit = new THREE.MeshBasicMaterial({ visible: false });
  }

  public syncRecords(records: readonly SettlementRecord[], year: number): void {
    for (const entry of this.entries.values()) {
      this.group.remove(entry.root);
    }
    this.entries.clear();
    this.hitMeshes.length = 0;

    for (const record of records) {
      const root = new THREE.Group();
      const { x, z } = this.projection.project(record.lat, record.lng);
      root.position.set(x, 0.16, z);

      const dot = new THREE.Mesh(this.dotGeo, this.materials.unconquered);
      dot.rotation.x = -Math.PI / 2;
      dot.position.y = 0.02;
      dot.renderOrder = 10;
      root.add(dot);

      const hitMesh = new THREE.Mesh(this.hitGeo, this.matHit);
      hitMesh.position.y = 0.2;
      hitMesh.userData = { settlementId: record.id };
      root.add(hitMesh);

      this.group.add(root);
      this.hitMeshes.push(hitMesh);
      this.entries.set(record.id, {
        record,
        root,
        dot,
        hitMesh,
        status: 'unconquered',
        isRecent: false,
        isActiveCapital: false,
      });
    }

    this.updateForYear(year);
  }

  public updateForYear(year: number): void {
    for (const entry of this.entries.values()) {
      const status = ConquestRepository.getStatusAtYear(entry.record, year);
      const isCap = ConquestRepository.isCapitalAtYear(entry.record, year);
      const diff = year - entry.record.conqueredYear;
      const isRecent = diff >= 0 && diff <= 4;

      entry.status = status;
      entry.isActiveCapital = isCap;
      entry.isRecent = isRecent;

      if (status === 'unconquered') {
        entry.dot.material = this.materials.unconquered;
        entry.dot.scale.setScalar(0.4);
      } else if (status === 'failed_attempt') {
        entry.dot.material = this.materials.failed_attempt;
        entry.dot.scale.setScalar(1.05);
      } else if (status === 'lost_recent') {
        entry.dot.material = this.materials.lost_recent;
        entry.dot.scale.setScalar(1.0);
      } else if (status === 'lost') {
        entry.dot.material = this.materials.lost;
        entry.dot.scale.setScalar(0.55);
      } else {
        entry.dot.material = this.materials[entry.record.acquisitionMethod];
        entry.dot.scale.setScalar(isCap ? 1.2 : entry.record.importance === 'district' ? 0.72 : 0.92);
      }
    }
  }

  public setSelectedId(id: string | null): void {
    this.selectedId = id;
  }

  public setHoveredId(id: string | null): void {
    this.hoveredId = id;
  }

  public setCategoryFilter(filter: MapCategoryFilter): void {
    this.categoryFilter = filter;
  }

  public getHitMeshes(): readonly THREE.Object3D[] {
    return this.hitMeshes;
  }

  public projectVisibleLabels(
    camera: THREE.Camera,
    viewportWidth: number,
    viewportHeight: number,
    showAllConquered: boolean
  ): ProjectedMapLabel[] {
    const candidates: Array<{ priority: number; label: ProjectedMapLabel }> = [];

    for (const entry of this.entries.values()) {
      const isSelected = entry.record.id === this.selectedId;
      const status = entry.status;
      if (status === 'unconquered' && !isSelected) continue;

      const effectiveCat =
        status === 'failed_attempt' || status === 'lost_recent' || status === 'lost'
          ? status
          : entry.record.acquisitionMethod;

      if (
        this.categoryFilter !== 'ALL' &&
        !isSelected &&
        !entry.isActiveCapital &&
        effectiveCat !== this.categoryFilter
      ) {
        continue;
      }

      let priority = 0;
      if (isSelected) priority = 100;
      else if (entry.isActiveCapital) priority = 90;
      else if (status === 'failed_attempt') priority = 80;
      else if (status === 'lost_recent') priority = 75;
      else if (entry.record.acquisitionMethod === 'dowry' || entry.record.acquisitionMethod === 'diplomacy') {
        priority = entry.isRecent ? 72 : 55;
      } else if (entry.isRecent) priority = 68;
      else if (showAllConquered && status === 'conquered' && entry.record.importance !== 'district') {
        priority = 40;
      } else {
        continue;
      }

      this.tempVec.copy(entry.root.position);
      this.tempVec.y += 0.25;
      this.tempVec.project(camera);

      if (
        this.tempVec.z > 1 ||
        this.tempVec.x < -1.02 ||
        this.tempVec.x > 1.02 ||
        this.tempVec.y < -1.02 ||
        this.tempVec.y > 1.02
      ) {
        continue;
      }

      candidates.push({
        priority,
        label: {
          id: entry.record.id,
          name: entry.record.name,
          year: entry.record.conqueredYear,
          x: ((this.tempVec.x + 1) / 2) * viewportWidth,
          y: ((-this.tempVec.y + 1) / 2) * viewportHeight,
          acquisitionMethod: entry.record.acquisitionMethod,
          status,
          isCapital: entry.isActiveCapital,
          isSelected,
        },
      });
    }

    // Sort highest priority first & prevent overlapping clutter on screen
    candidates.sort((a, b) => b.priority - a.priority);
    const placed: ProjectedMapLabel[] = [];

    for (const c of candidates) {
      const collides = placed.some(
        (p) => Math.abs(p.x - c.label.x) < 92 && Math.abs(p.y - c.label.y) < 24
      );
      if (!collides || c.priority >= 90) {
        placed.push(c.label);
      }
    }

    return placed;
  }

  public animate(_elapsedSeconds: number, reducedMotion: boolean): void {
    for (const entry of this.entries.values()) {
      const isHovered = entry.record.id === this.hoveredId;
      const isSelected = entry.record.id === this.selectedId;
      const targetScale = isSelected ? 1.25 : isHovered ? 1.15 : 1.0;

      entry.root.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        reducedMotion ? 1 : 0.2
      );
    }
  }

  public dispose(): void {
    this.dotGeo.dispose();
    this.hitGeo.dispose();
    for (const mat of Object.values(this.materials)) {
      mat.dispose();
    }
    this.matHit.dispose();
    this.entries.clear();
  }
}
