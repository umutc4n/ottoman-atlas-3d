import React from 'react';
import { Compass, Layers, Minus, Plus } from 'lucide-react';
import type { CameraMode } from '../engine/CameraController';

interface MapNavigationControlsProps {
  cameraMode: CameraMode;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetCamera: () => void;
  onToggleCameraMode: () => void;
}

/**
 * Google-Maps-style bottom-right navigation widget for effortless zooming,
 * recentering, and switching between Top-Down and 3D perspective.
 */
export const MapNavigationControls: React.FC<MapNavigationControlsProps> = ({
  cameraMode,
  onZoomIn,
  onZoomOut,
  onResetCamera,
  onToggleCameraMode,
}) => {
  return (
    <div className="fixed bottom-4 right-4 z-20 flex flex-col items-end gap-2">
      <div className="flex flex-col overflow-hidden rounded-xl border border-white/12 bg-[#090f19]/90 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Haritaya yakınlaş"
          title="Yakınlaş"
          className="flex h-9 w-9 items-center justify-center border-b border-white/10 text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Haritadan uzaklaş"
          title="Uzaklaş"
          className="flex h-9 w-9 items-center justify-center border-b border-white/10 text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onToggleCameraMode}
          aria-label="Kamera açısını değiştir"
          title={cameraMode === 'topdown' ? '3B Eğimli Görünüme Geç' : 'Kuşbakışı Görünüme Geç'}
          className="flex h-9 w-9 items-center justify-center border-b border-white/10 text-slate-200 hover:bg-white/10 hover:text-emerald-300 transition-colors"
        >
          <Layers className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onResetCamera}
          aria-label="Haritayı ana görünüme sıfırla"
          title="Ana Görünüm"
          className="flex h-9 w-9 items-center justify-center text-slate-200 hover:bg-white/10 hover:text-emerald-300 transition-colors"
        >
          <Compass className="h-4 w-4" />
        </button>
      </div>

      <div className="pointer-events-none hidden sm:block rounded-lg border border-white/10 bg-[#090f19]/80 px-2.5 py-1 text-[10px] text-slate-400 backdrop-blur-sm">
        Sol sürükle: Kaydır · Sağ sürükle: Eğ · Tekerlek: Yakınlaş
      </div>
    </div>
  );
};
