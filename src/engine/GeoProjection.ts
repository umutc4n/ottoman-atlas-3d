export interface ProjectedPoint {
  x: number;
  z: number;
}

/**
 * Wide WebMercator (EPSG:3857) projection covering Europe, Mediterranean,
 * Africa, Middle East, and Western Asia so panning feels like a true world map.
 */
export class GeoProjection {
  public readonly tileZoom = 5;
  public readonly tileMinX = 13; // ~ -33.75° W (Atlantic / Spain / UK)
  public readonly tileMaxX = 22; // ~ +78.75° E (Volga / Iran / India)
  public readonly tileMinY = 9;  // ~ +61.6° N (Northern Europe / Russia)
  public readonly tileMaxY = 15; // ~ +0° (Equatorial Africa / Indian Ocean)

  public readonly centerMercX: number;
  public readonly centerMercY: number;
  public readonly worldUnitsPerTile = 12;

  constructor() {
    this.centerMercX = (this.tileMinX + this.tileMaxX + 1) / 2;
    this.centerMercY = (this.tileMinY + this.tileMaxY + 1) / 2;
  }

  public latLngToTileSpace(lat: number, lng: number): { tx: number; ty: number } {
    const n = Math.pow(2, this.tileZoom);
    const clampedLat = Math.max(-85, Math.min(85, lat));
    const latRad = (clampedLat * Math.PI) / 180;
    const tx = ((lng + 180) / 360) * n;
    const ty =
      ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;
    return { tx, ty };
  }

  public project(lat: number, lng: number): ProjectedPoint {
    const { tx, ty } = this.latLngToTileSpace(lat, lng);
    const x = (tx - this.centerMercX) * this.worldUnitsPerTile;
    const z = (ty - this.centerMercY) * this.worldUnitsPerTile;
    return { x, z };
  }

  public getMosaicWorldSize(): { width: number; height: number; cols: number; rows: number } {
    const cols = this.tileMaxX - this.tileMinX + 1;
    const rows = this.tileMaxY - this.tileMinY + 1;
    return {
      cols,
      rows,
      width: cols * this.worldUnitsPerTile,
      height: rows * this.worldUnitsPerTile,
    };
  }
}
