import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type CameraMode = 'topdown' | 'angled';

interface FlyAnimation {
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startTarget: THREE.Vector3;
  endTarget: THREE.Vector3;
  startTime: number;
  durationMs: number;
}

/**
 * World-map-first camera controller:
 * - Left-click drag PANS smoothly (Google Maps / strategy map feel)
 * - Right-click drag rotates / tilts into 3D perspective
 * - Mouse wheel zooms smoothly toward cursor
 * - Soft pan bounds prevent ever losing the world map
 */
export class CameraController {
  public readonly camera: THREE.PerspectiveCamera;
  public readonly controls: OrbitControls;

  // Centered on Anatolia / Marmara / Eastern Mediterranean in the expanded projection
  private readonly homeTarget = new THREE.Vector3(3.4, 0, -4.4);
  private readonly topDownPos = new THREE.Vector3(3.4, 28, -2.0);
  private readonly angledPos = new THREE.Vector3(3.4, 20, 14.5);

  private activeMode: CameraMode = 'topdown';
  private activeFly: FlyAnimation | null = null;
  private reducedMotion: boolean;

  private readonly minPanX = -45;
  private readonly maxPanX = 45;
  private readonly minPanZ = -32;
  private readonly maxPanZ = 32;

  constructor(domElement: HTMLElement, aspect: number, reducedMotion: boolean) {
    this.reducedMotion = reducedMotion;

    this.camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 400);
    this.camera.position.copy(this.topDownPos);

    this.controls = new OrbitControls(this.camera, domElement);
    this.controls.target.copy(this.homeTarget);
    this.controls.enableDamping = !reducedMotion;
    this.controls.dampingFactor = 0.1;
    this.controls.minDistance = 4.2;
    this.controls.maxDistance = 64;
    this.controls.maxPolarAngle = Math.PI / 2.3;
    this.controls.minPolarAngle = 0.04;
    this.controls.screenSpacePanning = false; // Pan strictly parallel to ground plane!
    this.controls.panSpeed = 1.15;
    this.controls.rotateSpeed = 0.65;
    this.controls.zoomSpeed = 1.1;
    this.controls.zoomToCursor = true;

    // Google Maps ergonomics: Left drag = Pan, Right drag = 3D Tilt/Rotate
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.PAN,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.ROTATE,
    };

    this.controls.update();
    this.controls.addEventListener('start', () => {
      this.activeFly = null;
    });
  }

  public setReducedMotion(reduced: boolean): void {
    this.reducedMotion = reduced;
    this.controls.enableDamping = !reduced;
  }

  public setMode(mode: CameraMode): void {
    this.activeMode = mode;
    const currentTarget = this.controls.target.clone();
    const dist = Math.max(8, Math.min(48, this.camera.position.distanceTo(currentTarget)));

    const endPos =
      mode === 'topdown'
        ? new THREE.Vector3(currentTarget.x, dist, currentTarget.z + dist * 0.08)
        : new THREE.Vector3(currentTarget.x, dist * 0.68, currentTarget.z + dist * 0.72);

    this.animateTo(endPos, currentTarget, 550);
  }

  public zoomByFactor(factor: number): void {
    const target = this.controls.target.clone();
    const offset = this.camera.position.clone().sub(target);
    const currentDist = offset.length();
    const nextDist = Math.max(
      this.controls.minDistance,
      Math.min(this.controls.maxDistance, currentDist * factor)
    );
    offset.setLength(nextDist);
    this.animateTo(target.clone().add(offset), target, 280);
  }

  public flyTo(worldX: number, worldZ: number, distance = 13): void {
    const endTarget = new THREE.Vector3(worldX, 0.1, worldZ);
    const endPos =
      this.activeMode === 'topdown'
        ? new THREE.Vector3(worldX, distance, worldZ + distance * 0.08)
        : new THREE.Vector3(worldX, distance * 0.68, worldZ + distance * 0.72);
    this.animateTo(endPos, endTarget, 600);
  }

  public resetView(): void {
    const endPos = this.activeMode === 'topdown' ? this.topDownPos.clone() : this.angledPos.clone();
    this.animateTo(endPos, this.homeTarget.clone(), 600);
  }

  private animateTo(endPos: THREE.Vector3, endTarget: THREE.Vector3, durationMs: number): void {
    if (this.reducedMotion) {
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.controls.update();
      this.activeFly = null;
      return;
    }

    this.activeFly = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget,
      startTime: performance.now(),
      durationMs,
    };
  }

  public update(nowMs: number): void {
    if (this.activeFly) {
      const t = Math.min(1, (nowMs - this.activeFly.startTime) / this.activeFly.durationMs);
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(this.activeFly.startPos, this.activeFly.endPos, ease);
      this.controls.target.lerpVectors(
        this.activeFly.startTarget,
        this.activeFly.endTarget,
        ease
      );
      if (t >= 1) {
        this.activeFly = null;
      }
    }

    this.controls.update();

    // Softly keep target within world map bounds
    const t = this.controls.target;
    const clampedX = Math.max(this.minPanX, Math.min(this.maxPanX, t.x));
    const clampedZ = Math.max(this.minPanZ, Math.min(this.maxPanZ, t.z));
    if (clampedX !== t.x || clampedZ !== t.z) {
      const dx = clampedX - t.x;
      const dz = clampedZ - t.z;
      t.x = clampedX;
      t.z = clampedZ;
      this.camera.position.x += dx;
      this.camera.position.z += dz;
    }
  }

  public resize(width: number, height: number): void {
    if (width <= 0 || height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  public dispose(): void {
    this.controls.dispose();
  }
}
