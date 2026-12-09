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

export const MapNavigationControls: React.FC<MapNavigationControlsProps> = ({
  cameraMode,
  onZoomIn,
  onZoomOut,
  onResetCamera,
  onToggleCameraMode,
}) => {
  return (
    <div className="fixed bottom-3 right-3 z-20 flex flex-col items-end gap-1.5">
      <div className="flex flex-col overflow-hidden rounded-lg border border-[#e7dfd1]/14 bg-[#141311]/92 shadow-lg backdrop-blur-md">
        <button
          type="button"
          onClick={onZoomIn}
          aria-label="Haritaya yakınlaş"
          title="Yakınlaş"
          className="flex h-8 w-8 items-center justify-center border-b border-[#e7dfd1]/10 text-[#c7bfb2] hover:bg-[#f4efe6]/10 hover:text-[#f4efe6] transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onZoomOut}
          aria-label="Haritadan uzaklaş"
          title="Uzaklaş"
          className="flex h-8 w-8 items-center justify-center border-b border-[#e7dfd1]/10 text-[#c7bfb2] hover:bg-[#f4efe6]/10 hover:text-[#f4efe6] transition-colors"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onToggleCameraMode}
          aria-label="Kamera açısını değiştir"
          title={cameraMode === 'topdown' ? '3B Eğimli Görünüm' : 'Kuşbakışı Görünüm'}
          className="flex h-8 w-8 items-center justify-center border-b border-[#e7dfd1]/10 text-[#c7bfb2] hover:bg-[#f4efe6]/10 hover:text-[#c8a45d] transition-colors"
        >
          <Layers className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onResetCamera}
          aria-label="Haritayı ana görünüme sıfırla"
          title="Ana Görünüm"
          className="flex h-8 w-8 items-center justify-center text-[#c7bfb2] hover:bg-[#f4efe6]/10 hover:text-[#c8a45d] transition-colors"
        >
          <Compass className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
