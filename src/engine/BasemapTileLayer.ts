import * as THREE from 'three';
import type { GeoProjection } from './GeoProjection';

export type BasemapStyle = 'eu5' | 'satellite' | 'relief';

const TILE_URLS: Record<BasemapStyle, (z: number, x: number, y: number) => string> = {
  eu5: (z, x, y) =>
    `https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/${z}/${y}/${x}`,
  satellite: (z, x, y) =>
    `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`,
  relief: (z, x, y) =>
    `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${z}/${y}/${x}`,
};

interface DetailTileEntry {
  key: string;
  mesh: THREE.Mesh;
  texture: THREE.Texture;
  material: THREE.MeshBasicMaterial;
  geometry: THREE.PlaneGeometry;
}

/**
 * High-resolution multi-zoom WebMercator basemap for Three.js:
 * - Default 'eu5' mode: Paradox EU4/EU5 grand-strategy painted relief + parchment
 *   cartography aesthetic with deep maritime sea tint and crisp portolan grid.
 * - 'satellite': Esri World Imagery
 * - 'relief': Esri World Topo Map
 * Streams sharp Zoom-8 detail tiles around camera target when zoomed in.
 */
export class BasemapTileLayer {
  public readonly group = new THREE.Group();
  private readonly detailGroup = new THREE.Group();
  private readonly projection: GeoProjection;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly texture: THREE.CanvasTexture;
  private readonly mesh: THREE.Mesh;
  private readonly material: THREE.MeshBasicMaterial;
  private readonly geometry: THREE.PlaneGeometry;

  private readonly baseZoom = 6;
  private readonly baseMinX: number;
  private readonly baseMaxX: number;
  private readonly baseMinY: number;
  private readonly baseMaxY: number;

  private activeStyle: BasemapStyle = 'eu5';
  private loadVersion = 0;
  private readonly detailTiles = new Map<string, DetailTileEntry>();
  private readonly loadingDetailKeys = new Set<string>();
  private lastDetailCenterKey = '';

  constructor(projection: GeoProjection) {
    this.projection = projection;
    this.group.name = 'BasemapTileGroup';

    this.baseMinX = projection.tileMinX * 2;
    this.baseMaxX = projection.tileMaxX * 2 + 1;
    this.baseMinY = projection.tileMinY * 2;
    this.baseMaxY = projection.tileMaxY * 2 + 1;

    const cols = this.baseMaxX - this.baseMinX + 1;
    const rows = this.baseMaxY - this.baseMinY + 1;
    const { width, height } = projection.getMosaicWorldSize();

    this.canvas = document.createElement('canvas');
    this.canvas.width = cols * 256;
    this.canvas.height = rows * 256;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      throw new Error('2D context unavailable for BasemapTileLayer');
    }
    this.ctx = ctx;

    this.paintFallbackBackground('eu5');

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 8;
    this.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.texture.magFilter = THREE.LinearFilter;

    this.geometry = new THREE.PlaneGeometry(width, height);
    this.material = new THREE.MeshBasicMaterial({
      map: this.texture,
      color: new THREE.Color(0xffffff),
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.rotation.x = -Math.PI / 2;
    this.mesh.position.set(0, 0, 0);
    this.group.add(this.mesh);
    this.group.add(this.detailGroup);

    this.loadBaseTiles('eu5');
  }

  private paintFallbackBackground(style: BasemapStyle): void {
    this.ctx.fillStyle = style === 'eu5' ? '#173044' : '#0d1b2a';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private drawEu5StyledTile(
    ctx: CanvasRenderingContext2D,
    img: HTMLImageElement,
    dx: number,
    dy: number,
    size: number
  ): void {
    ctx.save();
    ctx.drawImage(img, dx, dy, size, size);
    // Warm Paradox EU4/EU5 parchment-bathymetry tint over real topographic hillshade
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = '#c9be9e';
    ctx.fillRect(dx, dy, size, size);
    ctx.globalCompositeOperation = 'source-over';
    // Subtle maritime depth veil
    ctx.fillStyle = 'rgba(18, 36, 52, 0.22)';
    ctx.fillRect(dx, dy, size, size);
    ctx.restore();
  }

  public setStyle(style: BasemapStyle): void {
    if (this.activeStyle === style) return;
    this.activeStyle = style;
    this.clearDetailTiles();
    this.lastDetailCenterKey = '';
    this.loadBaseTiles(style);
  }

  private loadBaseTiles(style: BasemapStyle): void {
    const version = ++this.loadVersion;
    this.paintFallbackBackground(style);
    this.texture.needsUpdate = true;

    for (let x = this.baseMinX; x <= this.baseMaxX; x++) {
      for (let y = this.baseMinY; y <= this.baseMaxY; y++) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        const drawX = (x - this.baseMinX) * 256;
        const drawY = (y - this.baseMinY) * 256;

        img.onload = () => {
          if (version !== this.loadVersion) return;
          if (style === 'eu5') {
            this.drawEu5StyledTile(this.ctx, img, drawX, drawY, 256);
          } else {
            this.ctx.drawImage(img, drawX, drawY, 256, 256);
          }
          this.texture.needsUpdate = true;
        };
        img.src = TILE_URLS[style](this.baseZoom, x, y);
      }
    }
  }

  public updateDetailTiles(targetX: number, targetZ: number, cameraDistance: number): void {
    if (cameraDistance > 20) {
      if (this.detailGroup.visible) this.detailGroup.visible = false;
      return;
    }
    this.detailGroup.visible = true;

    const detailZoom = 8;
    const zoomScale = Math.pow(2, detailZoom - this.projection.tileZoom);
    const tileWorldSize = this.projection.worldUnitsPerTile / zoomScale;

    const mercX = targetX / this.projection.worldUnitsPerTile + this.projection.centerMercX;
    const mercY = targetZ / this.projection.worldUnitsPerTile + this.projection.centerMercY;
    const centerTx = Math.floor(mercX * zoomScale);
    const centerTy = Math.floor(mercY * zoomScale);

    const centerKey = `${this.activeStyle}:${centerTx}:${centerTy}`;
    if (centerKey === this.lastDetailCenterKey) return;
    this.lastDetailCenterKey = centerKey;

    const radius = 2;
    const needed = new Set<string>();
    const version = this.loadVersion;
    const style = this.activeStyle;

    for (let dx = -radius; dx <= radius; dx++) {
      for (let dy = -radius; dy <= radius; dy++) {
        const tx = centerTx + dx;
        const ty = centerTy + dy;
        const key = `${style}:${detailZoom}:${tx}:${ty}`;
        needed.add(key);

        if (this.detailTiles.has(key) || this.loadingDetailKeys.has(key)) continue;
        this.loadingDetailKeys.add(key);

        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          this.loadingDetailKeys.delete(key);
          if (version !== this.loadVersion) return;

          let tex: THREE.Texture;
          if (style === 'eu5') {
            const tileCanvas = document.createElement('canvas');
            tileCanvas.width = 256;
            tileCanvas.height = 256;
            const tCtx = tileCanvas.getContext('2d');
            if (tCtx) {
              this.drawEu5StyledTile(tCtx, img, 0, 0, 256);
            }
            tex = new THREE.CanvasTexture(tileCanvas);
          } else {
            tex = new THREE.Texture(img);
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 4;
          tex.needsUpdate = true;

          const geo = new THREE.PlaneGeometry(tileWorldSize, tileWorldSize);
          const mat = new THREE.MeshBasicMaterial({
            map: tex,
            color: new THREE.Color(0xffffff),
          });
          const mesh = new THREE.Mesh(geo, mat);
          mesh.rotation.x = -Math.PI / 2;

          const worldX =
            ((tx + 0.5) / zoomScale - this.projection.centerMercX) *
            this.projection.worldUnitsPerTile;
          const worldZ =
            ((ty + 0.5) / zoomScale - this.projection.centerMercY) *
            this.projection.worldUnitsPerTile;

          mesh.position.set(worldX, 0.012, worldZ);
          mesh.renderOrder = 1;
          this.detailGroup.add(mesh);
          this.detailTiles.set(key, { key, mesh, texture: tex, material: mat, geometry: geo });
        };
        img.onerror = () => {
          this.loadingDetailKeys.delete(key);
        };
        img.src = TILE_URLS[style](detailZoom, tx, ty);
      }
    }

    if (this.detailTiles.size > 60) {
      for (const [k, entry] of this.detailTiles.entries()) {
        if (!needed.has(k)) {
          this.detailGroup.remove(entry.mesh);
          entry.geometry.dispose();
          entry.material.dispose();
          entry.texture.dispose();
          this.detailTiles.delete(k);
        }
      }
    }
  }

  private clearDetailTiles(): void {
    for (const entry of this.detailTiles.values()) {
      this.detailGroup.remove(entry.mesh);
      entry.geometry.dispose();
      entry.material.dispose();
      entry.texture.dispose();
    }
    this.detailTiles.clear();
    this.loadingDetailKeys.clear();
  }

  public dispose(): void {
    this.loadVersion++;
    this.clearDetailTiles();
    this.geometry.dispose();
    this.material.dispose();
    this.texture.dispose();
  }
}
