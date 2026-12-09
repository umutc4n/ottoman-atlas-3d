import * as THREE from 'three';
import { OTTOMAN_CAMPAIGNS } from '../data/ottomanCampaigns';
import type { AcquisitionMethod, OttomanCampaign } from '../types/ottoman';
import type { GeoProjection } from './GeoProjection';

export interface ProjectedCampaignBadge {
  id: string;
  commander: string;
  title: string;
  year: number;
  outcome: 'success' | 'failed';
  acquisitionMethod: AcquisitionMethod;
  targets: string;
  reasonOrResult: string;
  x: number;
  y: number;
}

interface ActiveArrowEntry {
  campaign: OttomanCampaign;
  group: THREE.Group;
  midPoint: THREE.Vector3;
  disposables: Array<{ dispose: () => void }>;
}

/**
 * Builds flat, tapered EU4/EU5/HOI4-style cartographic campaign arrows
 * lying cleanly on the map plane (no floating 3D tubes or traffic-cone tips):
 * - Smooth tapered ribbon widening toward the target with a crisp dark border casing
 * - Swept-back barbed arrowhead polygon for victorious/diplomatic campaigns
 * - Clean dashed ribbon + crisp flat '×' cross at the tip for failed sieges
 */
export class CampaignArrowLayer {
  public readonly group = new THREE.Group();
  private readonly projection: GeoProjection;
  private readonly activeEntries: ActiveArrowEntry[] = [];
  private readonly tempVec = new THREE.Vector3();
  private currentYear = 1299;
  private visible = true;
  private campaigns: readonly OttomanCampaign[] = OTTOMAN_CAMPAIGNS;

  constructor(projection: GeoProjection) {
    this.projection = projection;
    this.group.name = 'OttomanCampaignArrows';
  }

  public setCampaigns(campaigns: readonly OttomanCampaign[]): void {
    this.campaigns = campaigns;
    this.rebuildArrows();
  }

  public setVisible(visible: boolean): void {
    this.visible = visible;
    this.group.visible = visible;
  }

  public updateForYear(year: number): void {
    this.currentYear = year;
    this.rebuildArrows();
  }

  private clearArrows(): void {
    for (const entry of this.activeEntries) {
      this.group.remove(entry.group);
      for (const d of entry.disposables) {
        d.dispose();
      }
    }
    this.activeEntries.length = 0;
  }

  /**
   * Generates a flat XZ ribbon BufferGeometry along a 2D curve between tStart and tEnd,
   * smoothly tapering from halfWidthStart to halfWidthEnd.
   */
  private createFlatRibbonGeometry(
    curve: THREE.CatmullRomCurve3,
    tStart: number,
    tEnd: number,
    segments: number,
    halfWidthStart: number,
    halfWidthEnd: number,
    yHeight: number
  ): THREE.BufferGeometry {
    const positions: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= segments; i++) {
      const f = i / segments;
      const t = tStart + (tEnd - tStart) * f;
      const p = curve.getPoint(t);
      const tan = curve.getTangent(t);
      // Perpendicular normal in XZ plane
      const len = Math.hypot(tan.x, tan.z) || 1;
      const nx = -tan.z / len;
      const nz = tan.x / len;

      const hw = halfWidthStart + (halfWidthEnd - halfWidthStart) * f;
      positions.push(p.x + nx * hw, yHeight, p.z + nz * hw);
      positions.push(p.x - nx * hw, yHeight, p.z - nz * hw);

      if (i < segments) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Builds a classic flat swept-back barbed arrowhead lying on the XZ plane.
   */
  private createFlatArrowhead(
    tip: THREE.Vector3,
    dirX: number,
    dirZ: number,
    length: number,
    halfWidth: number,
    yHeight: number
  ): THREE.BufferGeometry {
    const nx = -dirZ;
    const nz = dirX;

    // 4-point barbed arrow: tip, left wing, indented center notch, right wing
    const tipX = tip.x + dirX * (length * 0.15);
    const tipZ = tip.z + dirZ * (length * 0.15);

    const baseX = tip.x - dirX * (length * 0.85);
    const baseZ = tip.z - dirZ * (length * 0.85);

    const notchX = tip.x - dirX * (length * 0.58);
    const notchZ = tip.z - dirZ * (length * 0.58);

    const leftX = baseX + nx * halfWidth;
    const leftZ = baseZ + nz * halfWidth;

    const rightX = baseX - nx * halfWidth;
    const rightZ = baseZ - nz * halfWidth;

    const positions = new Float32Array([
      tipX, yHeight, tipZ,     // 0: tip
      leftX, yHeight, leftZ,   // 1: left barb
      notchX, yHeight, notchZ, // 2: inner notch
      rightX, yHeight, rightZ, // 3: right barb
    ]);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    geo.computeVertexNormals();
    return geo;
  }

  /**
   * Builds a crisp flat '×' cross marker at the end of a failed siege arrow.
   */
  private createFlatCross(
    center: THREE.Vector3,
    size: number,
    thickness: number,
    yHeight: number,
    color: number,
    disposables: Array<{ dispose: () => void }>
  ): THREE.Group {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const barGeo = new THREE.PlaneGeometry(size, thickness);
    disposables.push(mat, barGeo);

    const b1 = new THREE.Mesh(barGeo, mat);
    b1.rotation.x = -Math.PI / 2;
    b1.rotation.z = Math.PI / 4;
    b1.position.set(center.x, yHeight, center.z);
    b1.renderOrder = 16;

    const b2 = new THREE.Mesh(barGeo, mat);
    b2.rotation.x = -Math.PI / 2;
    b2.rotation.z = -Math.PI / 4;
    b2.position.set(center.x, yHeight, center.z);
    b2.renderOrder = 16;

    g.add(b1, b2);
    return g;
  }

  private rebuildArrows(): void {
    this.clearArrows();

    const matching = this.campaigns.filter(
      (c) => this.currentYear >= c.year && this.currentYear <= c.endYear
    );

    for (const campaign of matching) {
      if (campaign.waypoints.length < 2) continue;

      const arrowGroup = new THREE.Group();
      const disposables: Array<{ dispose: () => void }> = [];

      const pts = campaign.waypoints.map(([lat, lng]) => {
        const { x, z } = this.projection.project(lat, lng);
        return new THREE.Vector3(x, 0.14, z);
      });

      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.4);
      const isFailed = campaign.outcome === 'failed';

      const casingMat = new THREE.MeshBasicMaterial({
        color: 0x141311,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      });
      const fillMat = new THREE.MeshBasicMaterial({
        color: isFailed ? 0xc94a4a : 0xe8d5a8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
      });
      disposables.push(casingMat, fillMat);

      if (isFailed) {
        // Crisp flat dashed ribbon for failed sieges
        const dashCount = 12;
        for (let i = 0; i < dashCount; i++) {
          const t0 = i / dashCount;
          const t1 = Math.min(0.92, t0 + 0.56 / dashCount);
          if (t1 <= t0) continue;

          const hw0 = 0.035 + 0.04 * t0;
          const hw1 = 0.035 + 0.04 * t1;

          const cGeo = this.createFlatRibbonGeometry(curve, t0, t1, 5, hw0 + 0.025, hw1 + 0.025, 0.135);
          const cMesh = new THREE.Mesh(cGeo, casingMat);
          cMesh.renderOrder = 13;
          arrowGroup.add(cMesh);

          const fGeo = this.createFlatRibbonGeometry(curve, t0, t1, 5, hw0, hw1, 0.145);
          const fMesh = new THREE.Mesh(fGeo, fillMat);
          fMesh.renderOrder = 14;
          arrowGroup.add(fMesh);

          disposables.push(cGeo, fGeo);
        }

        // Crisp flat '×' cross at the failed siege target
        const tip = curve.getPoint(1);
        const crossCasing = this.createFlatCross(tip, 0.44, 0.11, 0.14, 0x141311, disposables);
        const crossFill = this.createFlatCross(tip, 0.38, 0.065, 0.15, 0xe07070, disposables);
        arrowGroup.add(crossCasing, crossFill);
      } else {
        // Smooth tapered flat cartographic ribbon ending cleanly at the arrowhead notch
        const casingGeo = this.createFlatRibbonGeometry(curve, 0, 0.94, 48, 0.045, 0.105, 0.135);
        const casingMesh = new THREE.Mesh(casingGeo, casingMat);
        casingMesh.renderOrder = 13;
        arrowGroup.add(casingMesh);

        const ribbonGeo = this.createFlatRibbonGeometry(curve, 0, 0.94, 48, 0.024, 0.075, 0.145);
        const ribbonMesh = new THREE.Mesh(ribbonGeo, fillMat);
        ribbonMesh.renderOrder = 14;
        arrowGroup.add(ribbonMesh);

        // Swept-back barbed arrowhead
        const tip = curve.getPoint(1);
        const tan = curve.getTangent(1);
        const tLen = Math.hypot(tan.x, tan.z) || 1;
        const dirX = tan.x / tLen;
        const dirZ = tan.z / tLen;

        const headCasingGeo = this.createFlatArrowhead(tip, dirX, dirZ, 0.56, 0.25, 0.138);
        const headCasing = new THREE.Mesh(headCasingGeo, casingMat);
        headCasing.renderOrder = 14;
        arrowGroup.add(headCasing);

        const headGeo = this.createFlatArrowhead(tip, dirX, dirZ, 0.48, 0.2, 0.148);
        const headMesh = new THREE.Mesh(headGeo, fillMat);
        headMesh.renderOrder = 15;
        arrowGroup.add(headMesh);

        disposables.push(casingGeo, ribbonGeo, headCasingGeo, headGeo);
      }

      const midPoint = curve.getPoint(0.5);
      this.group.add(arrowGroup);
      this.activeEntries.push({
        campaign,
        group: arrowGroup,
        midPoint,
        disposables,
      });
    }
  }

  public projectCampaignBadges(
    camera: THREE.Camera,
    viewportWidth: number,
    viewportHeight: number
  ): ProjectedCampaignBadge[] {
    if (!this.visible) return [];
    const badges: ProjectedCampaignBadge[] = [];

    for (const entry of this.activeEntries) {
      this.tempVec.copy(entry.midPoint);
      this.tempVec.y += 0.2;
      this.tempVec.project(camera);

      if (
        this.tempVec.z > 1 ||
        this.tempVec.x < -1.05 ||
        this.tempVec.x > 1.05 ||
        this.tempVec.y < -1.05 ||
        this.tempVec.y > 1.05
      ) {
        continue;
      }

      badges.push({
        id: entry.campaign.id,
        commander: entry.campaign.commander,
        title: entry.campaign.title,
        year: entry.campaign.year,
        outcome: entry.campaign.outcome,
        acquisitionMethod: entry.campaign.acquisitionMethod,
        targets: entry.campaign.targets,
        reasonOrResult: entry.campaign.reasonOrResult,
        x: ((this.tempVec.x + 1) / 2) * viewportWidth,
        y: ((-this.tempVec.y + 1) / 2) * viewportHeight,
      });
    }

    return badges;
  }

  public dispose(): void {
    this.clearArrows();
  }
}
