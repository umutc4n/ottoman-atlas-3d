import * as THREE from 'three';
import type { AcquisitionMethod, MapCategoryFilter } from '../types/ottoman';
import type { BasemapStyle } from './BasemapTileLayer';
import type { GeoProjection } from './GeoProjection';
import { MAP_CATEGORIES } from './MapPalette';

export interface TerritoryRule {
  key: string;
  label: string;
  linkedRecordId: string;
  conqueredYear: number;
  lostYear: number;
  acquisitionMethod: AcquisitionMethod;
  isTurkeyProvince: boolean;
}

interface TerritoryVisual {
  rule: TerritoryRule;
  meshes: THREE.Mesh[];
  borders: THREE.Line[];
  fillMat: THREE.MeshBasicMaterial;
  borderMat: THREE.LineBasicMaterial;
  centerX: number;
  centerZ: number;
}

interface ContextNationVisual {
  fillMat: THREE.MeshBasicMaterial;
  borderMat: THREE.LineBasicMaterial;
  eu5Color: number;
}

interface GeoJsonFeature {
  id?: string;
  properties?: { name?: string };
  geometry?: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
}

interface GeoJsonCollection {
  features: GeoJsonFeature[];
}

/**
 * Classic EU4/EU5 muted political colors for neighboring rival states
 * so the map looks like a true grand-strategy political map!
 */
const EU5_NEIGHBOR_COLORS: Readonly<Record<string, number>> = {
  Iran: 0x2d6a5a,          // Safevi / İran yeşili-petrol
  Russia: 0x3a5a40,        // Rusya koyu orman yeşili
  Poland: 0x9e4756,        // Lehistan pembe-kızıl
  France: 0x32527b,        // Fransa kraliyet mavisi
  Spain: 0xb08d3c,         // İspanya altın sarısı
  Italy: 0x9c6644,         // İtalyan devletleri terracotta
  Germany: 0x7b7265,       // Kutsal Roma Cermen sıcak gri
  'Czech Republic': 0x8f7d5b,
  Ukraine: 0x8a795d,       // Kazak/Kırım kuzeyi bozkır
  Morocco: 0xa45c40,       // Fas terracotta
  'United Kingdom': 0x8c3b3b,
  Portugal: 0x3b6e52,
  Switzerland: 0x8d4b4b,
  'United Arab Emirates': 0x9b8b6b,
  Oman: 0x8b6f5c,
};

/**
 * Renders real GeoJSON polygons for all 81 provinces of Turkey + World countries:
 * - EU4/EU5 political map mode: subtle rival nation colors, parchment unconquered lands,
 *   painted Ottoman Green / Dowry Purple / Diplomacy Blue / Failed Siege Red / Lost Orange,
 *   plus dynamic curved painted "OSMANLI İMPARATORLUĞU" typography over the empire!
 */
export class GeoTerritoryLayer {
  public readonly group = new THREE.Group();
  private readonly projection: GeoProjection;
  private readonly visuals: TerritoryVisual[] = [];
  private readonly contextNations: ContextNationVisual[] = [];
  private readonly hitMeshes: THREE.Object3D[] = [];
  private readonly disposables: Array<{ dispose: () => void }> = [];

  private readonly empireLabelCanvas: HTMLCanvasElement;
  private readonly empireLabelCtx: CanvasRenderingContext2D;
  private readonly empireLabelTex: THREE.CanvasTexture;
  private readonly empireLabelMesh: THREE.Mesh;

  private currentYear = 1299;
  private selectedRecordId: string | null = null;
  private hoveredKey: string | null = null;
  private categoryFilter: MapCategoryFilter = 'ALL';
  private basemapStyle: BasemapStyle = 'eu5';
  private empireTitles = {
    beylik: 'OSMANLI BEYLİĞİ',
    state: 'OSMANLI DEVLETİ',
    empire: 'OSMANLI İMPARATORLUĞU',
  };

  constructor(projection: GeoProjection) {
    this.projection = projection;
    this.group.name = 'GeoTerritoryPolygons';

    // Dynamic EU4/EU5 painted empire name overlay
    this.empireLabelCanvas = document.createElement('canvas');
    this.empireLabelCanvas.width = 1024;
    this.empireLabelCanvas.height = 256;
    const ctx = this.empireLabelCanvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable for empire label');
    this.empireLabelCtx = ctx;
    this.empireLabelTex = new THREE.CanvasTexture(this.empireLabelCanvas);
    this.empireLabelTex.colorSpace = THREE.SRGBColorSpace;

    const labelGeo = new THREE.PlaneGeometry(1, 0.25);
    const labelMat = new THREE.MeshBasicMaterial({
      map: this.empireLabelTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.92,
    });
    this.empireLabelMesh = new THREE.Mesh(labelGeo, labelMat);
    this.empireLabelMesh.rotation.x = -Math.PI / 2;
    this.empireLabelMesh.position.y = 0.17;
    this.empireLabelMesh.renderOrder = 9;
    this.group.add(this.empireLabelMesh);
    this.disposables.push(this.empireLabelTex, labelGeo, labelMat);
  }

  public async load(
    turkeyRules: ReadonlyMap<string, TerritoryRule>,
    countryRules: ReadonlyMap<string, TerritoryRule>,
    initialYear: number
  ): Promise<void> {
    this.currentYear = initialYear;

    const base = import.meta.env.BASE_URL;
    const [trRes, worldRes] = await Promise.all([
      fetch(`${base}geo/tr-provinces.json`),
      fetch(`${base}geo/world-countries.json`),
    ]);

    if (worldRes.ok) {
      const worldJson = (await worldRes.json()) as GeoJsonCollection;
      this.buildWorldContextAndTerritories(worldJson, countryRules);
    }

    if (trRes.ok) {
      const trJson = (await trRes.json()) as GeoJsonCollection;
      this.buildTurkeyProvinces(trJson, turkeyRules);
    }

    this.updateForYear(this.currentYear);
  }

  private buildWorldContextAndTerritories(
    collection: GeoJsonCollection,
    countryRules: ReadonlyMap<string, TerritoryRule>
  ): void {
    for (const feature of collection.features) {
      const name = feature.properties?.name ?? '';
      if (!feature.geometry || name === 'Turkey') continue;

      const polygons = this.extractPolygons(feature.geometry);
      const rule = countryRules.get(name);

      if (rule) {
        this.addTerritoryVisual(rule, polygons, 0.045);
      } else {
        const eu5Color = EU5_NEIGHBOR_COLORS[name] ?? 0x8e836e;
        const fillMat = new THREE.MeshBasicMaterial({
          color: eu5Color,
          transparent: true,
          opacity: this.basemapStyle === 'eu5' ? 0.34 : 0.0,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const borderMat = new THREE.LineBasicMaterial({
          color: this.basemapStyle === 'eu5' ? 0x26211c : 0x94a3b8,
          transparent: true,
          opacity: this.basemapStyle === 'eu5' ? 0.55 : 0.22,
        });
        this.disposables.push(fillMat, borderMat);
        let addedAny = false;

        for (const ring of polygons) {
          if (!this.isRingInMapWindow(ring)) continue;
          const shape = new THREE.Shape();
          const pts: THREE.Vector3[] = [];
          ring.forEach(([lng, lat], idx) => {
            const { x, z } = this.projection.project(lat, lng);
            if (idx === 0) shape.moveTo(x, -z);
            else shape.lineTo(x, -z);
            pts.push(new THREE.Vector3(x, 0.04, z));
          });
          if (pts.length < 3) continue;

          const shapeGeo = new THREE.ShapeGeometry(shape);
          shapeGeo.rotateX(-Math.PI / 2);
          const mesh = new THREE.Mesh(shapeGeo, fillMat);
          mesh.position.y = 0.03;
          mesh.renderOrder = 2;
          this.group.add(mesh);

          const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
          const line = new THREE.Line(lineGeo, borderMat);
          line.renderOrder = 3;
          this.group.add(line);

          this.disposables.push(shapeGeo, lineGeo);
          addedAny = true;
        }

        if (addedAny) {
          this.contextNations.push({ fillMat, borderMat, eu5Color });
        }
      }
    }
  }

  private buildTurkeyProvinces(
    collection: GeoJsonCollection,
    turkeyRules: ReadonlyMap<string, TerritoryRule>
  ): void {
    for (const feature of collection.features) {
      const name = feature.properties?.name ?? '';
      if (!feature.geometry) continue;
      const rule = turkeyRules.get(name);
      if (!rule) continue;
      const polygons = this.extractPolygons(feature.geometry);
      this.addTerritoryVisual(rule, polygons, 0.075);
    }
  }

  private extractPolygons(
    geometry: NonNullable<GeoJsonFeature['geometry']>
  ): number[][][] {
    if (geometry.type === 'Polygon') {
      const coords = geometry.coordinates as number[][][];
      return coords.length > 0 ? [coords[0]] : [];
    }
    const multi = geometry.coordinates as number[][][][];
    return multi.map((poly) => poly[0]).filter((ring) => Array.isArray(ring) && ring.length >= 3);
  }

  private isRingInMapWindow(ring: number[][]): boolean {
    for (let i = 0; i < ring.length; i += Math.max(1, Math.floor(ring.length / 8))) {
      const [lng, lat] = ring[i];
      if (lng >= -34 && lng <= 79 && lat >= 0 && lat <= 62) {
        return true;
      }
    }
    return false;
  }

  private addTerritoryVisual(
    rule: TerritoryRule,
    rings: number[][][],
    baseY: number
  ): void {
    const fillMat = new THREE.MeshBasicMaterial({
      color: MAP_CATEGORIES.conquest.hexFill,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const borderMat = new THREE.LineBasicMaterial({
      color: 0x26211c,
      transparent: true,
      opacity: 0.4,
    });
    this.disposables.push(fillMat, borderMat);

    const meshes: THREE.Mesh[] = [];
    const borders: THREE.Line[] = [];
    let sumX = 0;
    let sumZ = 0;
    let count = 0;

    for (const ring of rings) {
      if (ring.length < 3) continue;
      const shape = new THREE.Shape();
      const borderPts: THREE.Vector3[] = [];

      ring.forEach(([lng, lat], idx) => {
        const { x, z } = this.projection.project(lat, lng);
        if (idx === 0) shape.moveTo(x, -z);
        else shape.lineTo(x, -z);
        borderPts.push(new THREE.Vector3(x, baseY + 0.03, z));
        sumX += x;
        sumZ += z;
        count++;
      });

      const shapeGeo = new THREE.ShapeGeometry(shape);
      shapeGeo.rotateX(-Math.PI / 2);

      const mesh = new THREE.Mesh(shapeGeo, fillMat);
      mesh.position.y = baseY;
      mesh.renderOrder = rule.isTurkeyProvince ? 4 : 3;
      mesh.userData = {
        territoryKey: rule.key,
        linkedRecordId: rule.linkedRecordId,
        territoryLabel: rule.label,
        conqueredYear: rule.conqueredYear,
        lostYear: rule.lostYear,
      };
      this.group.add(mesh);
      meshes.push(mesh);
      this.hitMeshes.push(mesh);

      const borderGeo = new THREE.BufferGeometry().setFromPoints(borderPts);
      const border = new THREE.Line(borderGeo, borderMat);
      border.renderOrder = rule.isTurkeyProvince ? 6 : 5;
      this.group.add(border);
      borders.push(border);

      this.disposables.push(shapeGeo, borderGeo);
    }

    if (meshes.length > 0) {
      this.visuals.push({
        rule,
        meshes,
        borders,
        fillMat,
        borderMat,
        centerX: count > 0 ? sumX / count : 0,
        centerZ: count > 0 ? sumZ / count : 0,
      });
    }
  }

  public setBasemapStyle(style: BasemapStyle): void {
    this.basemapStyle = style;
    const isEu5 = style === 'eu5';
    for (const cn of this.contextNations) {
      cn.fillMat.opacity = isEu5 ? 0.34 : 0.0;
      cn.borderMat.color.setHex(isEu5 ? 0x26211c : 0x94a3b8);
      cn.borderMat.opacity = isEu5 ? 0.55 : 0.22;
    }
    this.refreshMaterials();
  }

  public updateForYear(year: number): void {
    this.currentYear = year;
    this.refreshMaterials();
    this.updateEmpireMapTitle();
  }

  public setSelectedRecordId(id: string | null): void {
    this.selectedRecordId = id;
    this.refreshMaterials();
  }

  public setHoveredKey(key: string | null): void {
    if (this.hoveredKey === key) return;
    this.hoveredKey = key;
    this.refreshMaterials();
  }

  public setCategoryFilter(filter: MapCategoryFilter): void {
    this.categoryFilter = filter;
    this.refreshMaterials();
  }

  public setEmpireTitles(titles: { beylik: string; state: string; empire: string }): void {
    this.empireTitles = titles;
    this.updateEmpireMapTitle();
  }

  private resolveCategory(
    rule: TerritoryRule,
    year: number
  ): Exclude<MapCategoryFilter, 'ALL'> | 'unconquered' {
    if (rule.acquisitionMethod === 'failed_attempt') {
      return year >= rule.conqueredYear ? 'failed_attempt' : 'unconquered';
    }
    if (year < rule.conqueredYear) return 'unconquered';
    if (year >= rule.lostYear && rule.lostYear < 1922) {
      return year - rule.lostYear <= 4 ? 'lost_recent' : 'lost';
    }
    return rule.acquisitionMethod;
  }

  private refreshMaterials(): void {
    const year = this.currentYear;
    const isEu5 = this.basemapStyle === 'eu5';

    for (const v of this.visuals) {
      const { isTurkeyProvince, key, linkedRecordId } = v.rule;
      const isHovered = this.hoveredKey === key;
      const isSelected = this.selectedRecordId !== null && this.selectedRecordId === linkedRecordId;
      const category = this.resolveCategory(v.rule, year);
      const baseY = isTurkeyProvince ? 0.075 : 0.045;

      const matchesFilter =
        this.categoryFilter === 'ALL' || category === this.categoryFilter;

      if (category === 'unconquered') {
        v.fillMat.color.setHex(isEu5 ? 0x9b8e75 : 0x1e293b);
        v.fillMat.opacity = isHovered ? 0.38 : isEu5 ? 0.26 : 0.01;
        v.borderMat.color.setHex(isEu5 ? 0x2a241d : isTurkeyProvince ? 0x94a3b8 : 0x64748b);
        v.borderMat.opacity = isHovered ? 0.75 : isEu5 ? (isTurkeyProvince ? 0.45 : 0.5) : isTurkeyProvince ? 0.28 : 0.16;
        for (const m of v.meshes) m.position.y = baseY;
        continue;
      }

      const style = MAP_CATEGORIES[category];
      v.fillMat.color.setHex(style.hexFill);

      if (!matchesFilter) {
        v.fillMat.opacity = 0.09;
        v.borderMat.color.setHex(style.hexBorder);
        v.borderMat.opacity = 0.16;
        for (const m of v.meshes) m.position.y = baseY;
        continue;
      }

      const baseOpacity =
        category === 'lost'
          ? 0.26
          : category === 'failed_attempt'
            ? 0.48
            : category === 'lost_recent'
              ? 0.68
              : isEu5
                ? isTurkeyProvince
                  ? 0.72
                  : 0.64
                : isTurkeyProvince
                  ? 0.6
                  : 0.52;

      v.fillMat.opacity = isSelected ? 0.82 : isHovered ? Math.min(0.85, baseOpacity + 0.12) : baseOpacity;
      v.borderMat.color.setHex(
        isSelected ? 0xffffff : isEu5 && category === 'conquest' ? 0x163622 : style.hexBorder
      );
      v.borderMat.opacity = isSelected ? 1.0 : isHovered ? 0.95 : category === 'lost' ? 0.35 : 0.78;
      for (const m of v.meshes) m.position.y = baseY + (isSelected ? 0.05 : 0.02);
    }
  }

  /**
   * Renders EU4/EU5-style painted serif country typography dynamically centered
   * and scaled over the active Ottoman heartland for the current year.
   */
  private updateEmpireMapTitle(): void {
    const year = this.currentYear;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    let activeCount = 0;

    for (const v of this.visuals) {
      const cat = this.resolveCategory(v.rule, year);
      if (cat === 'conquest' || cat === 'dowry' || cat === 'diplomacy') {
        // Weight Anatolia/Balkans heartland so typography sits cleanly over the core
        if (v.centerX > -12 && v.centerX < 22 && v.centerZ > -14 && v.centerZ < 6) {
          minX = Math.min(minX, v.centerX);
          maxX = Math.max(maxX, v.centerX);
          minZ = Math.min(minZ, v.centerZ);
          maxZ = Math.max(maxZ, v.centerZ);
          activeCount++;
        }
      }
    }

    if (activeCount === 0) {
      this.empireLabelMesh.visible = false;
      return;
    }

    const title =
      year < 1362
        ? this.empireTitles.beylik
        : year < 1453
          ? this.empireTitles.state
          : this.empireTitles.empire;

    const cx = (minX + maxX) / 2;
    const cz = (minZ + maxZ) / 2;
    const span = Math.max(2.6, Math.min(13.5, (maxX - minX) * 0.92));

    const ctx = this.empireLabelCtx;
    ctx.clearRect(0, 0, 1024, 256);
    ctx.font = '700 64px Cinzel, "Noto Sans Arabic", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 8;
    ctx.strokeStyle = 'rgba(10, 22, 16, 0.72)';
    ctx.fillStyle = 'rgba(244, 236, 214, 0.88)';
    ctx.strokeText(title, 512, 128);
    ctx.fillText(title, 512, 128);
    this.empireLabelTex.needsUpdate = true;

    this.empireLabelMesh.visible = true;
    this.empireLabelMesh.position.set(cx, 0.15, cz);
    this.empireLabelMesh.scale.set(span, span, 1);
  }

  public getHitMeshes(): readonly THREE.Object3D[] {
    return this.hitMeshes;
  }

  public dispose(): void {
    for (const d of this.disposables) {
      d.dispose();
    }
    this.disposables.length = 0;
    this.visuals.length = 0;
    this.contextNations.length = 0;
    this.hitMeshes.length = 0;
  }
}
