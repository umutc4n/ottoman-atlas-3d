import * as THREE from 'three';
import { OTTOMAN_CAMPAIGNS } from '../data/ottomanCampaigns';
import type { AcquisitionMethod, OttomanCampaign } from '../types/ottoman';
import type { GeoProjection } from './GeoProjection';
import { MAP_CATEGORIES } from './MapPalette';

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
 * Draws directional 3D curved campaign arrows showing which Sultan or Grand Vizier
 * marched where:
 * - Successful conquest / diplomacy / dowry: solid curved arrow in category color
 * - Failed siege / expedition (Vienna 1529/1683, Malta 1565, Hotin 1621, Astrakhan 1569):
 *   segmented crimson-red dashed arrow with crimson arrowhead and ✕ badge.
 */
export class CampaignArrowLayer {
  public readonly group = new THREE.Group();
  private readonly projection: GeoProjection;
  private readonly activeEntries: ActiveArrowEntry[] = [];
  private readonly tempVec = new THREE.Vector3();
  private currentYear = 1299;
  private visible = true;

  constructor(projection: GeoProjection) {
    this.projection = projection;
    this.group.name = 'OttomanCampaignArrows';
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

  private rebuildArrows(): void {
    this.clearArrows();

    const matching = OTTOMAN_CAMPAIGNS.filter(
      (c) => this.currentYear >= c.year && this.currentYear <= c.endYear
    );

    for (const campaign of matching) {
      if (campaign.waypoints.length < 2) continue;

      const arrowGroup = new THREE.Group();
      const disposables: Array<{ dispose: () => void }> = [];

      const pts: THREE.Vector3[] = [];
      const total = campaign.waypoints.length;

      campaign.waypoints.forEach(([lat, lng], idx) => {
        const { x, z } = this.projection.project(lat, lng);
        const t = total > 1 ? idx / (total - 1) : 0;
        const arcHeight = 0.24 + Math.sin(t * Math.PI) * 0.55;
        pts.push(new THREE.Vector3(x, arcHeight, z));
      });

      const curve = new THREE.CatmullRomCurve3(pts);
      const isFailed = campaign.outcome === 'failed';
      const catStyle = MAP_CATEGORIES[campaign.acquisitionMethod];

      if (isFailed) {
        // Dashed / segmented crimson-red arrow for failed sieges
        const dashCount = 12;
        const dashMat = new THREE.MeshBasicMaterial({
          color: 0xf87171,
          transparent: true,
          opacity: 0.95,
        });
        disposables.push(dashMat);

        for (let i = 0; i < dashCount; i++) {
          const t0 = i / dashCount;
          const t1 = Math.min(1, t0 + 0.58 / dashCount);
          const segPts = [
            curve.getPoint(t0),
            curve.getPoint((t0 + t1) / 2),
            curve.getPoint(t1),
          ];
          const segCurve = new THREE.CatmullRomCurve3(segPts);
          const segGeo = new THREE.TubeGeometry(segCurve, 6, 0.085, 6, false);
          const segMesh = new THREE.Mesh(segGeo, dashMat);
          segMesh.renderOrder = 14;
          arrowGroup.add(segMesh);
          disposables.push(segGeo);
        }
      } else {
        // Solid smooth arrow for victorious / diplomatic / dowry campaigns
        const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.08, 8, false);
        const tubeMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.92,
        });
        const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
        tubeMesh.renderOrder = 14;
        arrowGroup.add(tubeMesh);

        const outlineGeo = new THREE.TubeGeometry(curve, 36, 0.125, 8, false);
        const outlineMat = new THREE.MeshBasicMaterial({
          color: catStyle.hexFill,
          transparent: true,
          opacity: 0.88,
        });
        const outlineMesh = new THREE.Mesh(outlineGeo, outlineMat);
        outlineMesh.renderOrder = 13;
        arrowGroup.add(outlineMesh);

        disposables.push(tubeGeo, tubeMat, outlineGeo, outlineMat);
      }

      // Directional arrowhead cone
      const tipPos = curve.getPoint(1);
      const tangent = curve.getTangent(1).normalize();
      const headGeo = new THREE.ConeGeometry(0.24, 0.62, 10);
      const headMat = new THREE.MeshBasicMaterial({
        color: isFailed ? 0xef4444 : 0xffffff,
      });
      const headMesh = new THREE.Mesh(headGeo, headMat);
      headMesh.position.copy(tipPos);
      headMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
      headMesh.renderOrder = 15;
      arrowGroup.add(headMesh);
      disposables.push(headGeo, headMat);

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
      this.tempVec.y += 0.35;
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
