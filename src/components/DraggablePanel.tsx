import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, GripHorizontal, X } from 'lucide-react';
import type { PanelPosition } from '../types/ottoman';

interface DraggablePanelProps {
  id: string;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  defaultPosition: PanelPosition;
  resetSignal: number;
  widthClass?: string;
  zIndex: number;
  onFocus: (id: string) => void;
  onClose?: () => void;
  children: React.ReactNode;
}

const VIEWPORT_MARGIN = 12;
const HEADER_SAFE_TOP = 64;

/**
 * Reusable independently movable panel with:
 * - Dedicated pointer drag handle
 * - Keyboard Arrow-key movement (Shift for larger steps, Home to reset)
 * - Automatic viewport clamping on drag and window resize
 * - Preserves internal clicks and list scrolling
 */
export const DraggablePanel: React.FC<DraggablePanelProps> = ({
  id,
  title,
  subtitle,
  icon,
  defaultPosition,
  resetSignal,
  widthClass = 'w-[360px]',
  zIndex,
  onFocus,
  onClose,
  children,
}) => {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<PanelPosition>(defaultPosition);
  const [collapsed, setCollapsed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const clampPosition = useCallback((next: PanelPosition): PanelPosition => {
    const el = panelRef.current;
    const width = el?.offsetWidth ?? 360;
    const height = el?.offsetHeight ?? 200;
    const maxX = Math.max(VIEWPORT_MARGIN, window.innerWidth - width - VIEWPORT_MARGIN);
    const maxY = Math.max(HEADER_SAFE_TOP, window.innerHeight - height - VIEWPORT_MARGIN);

    return {
      x: Math.min(Math.max(VIEWPORT_MARGIN, next.x), maxX),
      y: Math.min(Math.max(HEADER_SAFE_TOP, next.y), maxY),
    };
  }, []);

  // Reset layout when requested
  useEffect(() => {
    setPosition(clampPosition(defaultPosition));
  }, [resetSignal, defaultPosition, clampPosition]);

  // Keep panel inside viewport when window resizes or panel height changes
  useEffect(() => {
    const onResize = () => {
      setPosition((prev) => clampPosition(prev));
    };
    window.addEventListener('resize', onResize);

    const el = panelRef.current;
    let ro: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        setPosition((prev) => clampPosition(prev));
      });
      ro.observe(el);
    }

    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [clampPosition]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    onFocus(id);

    const startMouseX = e.clientX;
    const startMouseY = e.clientY;
    const startPos = { ...position };
    setIsDragging(true);

    const onMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startMouseX;
      const dy = moveEvent.clientY - startMouseY;
      setPosition(clampPosition({ x: startPos.x + dx, y: startPos.y + dy }));
    };

    const onUp = () => {
      setIsDragging(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleHandleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 48 : 16;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((prev) => clampPosition({ x: prev.x - step, y: prev.y }));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((prev) => clampPosition({ x: prev.x + step, y: prev.y }));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setPosition((prev) => clampPosition({ x: prev.x, y: prev.y - step }));
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setPosition((prev) => clampPosition({ x: prev.x, y: prev.y + step }));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(clampPosition(defaultPosition));
    }
  };

  return (
    <section
      ref={panelRef}
      aria-label={title}
      onPointerDown={() => onFocus(id)}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        zIndex,
      }}
      className={`fixed top-0 left-0 ${widthClass} max-w-[calc(100vw-24px)] rounded-xl border border-white/12 bg-[#090f19]/92 backdrop-blur-md shadow-[0_14px_40px_rgba(0,0,0,0.65)] transition-shadow duration-200 ${
        isDragging ? 'ring-2 ring-emerald-400/70 shadow-[0_20px_50px_rgba(0,0,0,0.85)]' : ''
      }`}
    >
      {/* Panel Header with dedicated drag handle */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2.5 select-none">
        <div
          role="button"
          tabIndex={0}
          aria-label={`${title} panelini taşı. Klavye ile ok tuşlarını, sıfırlamak için Home tuşunu kullanın.`}
          onPointerDown={handlePointerDown}
          onKeyDown={handleHandleKeyDown}
          className="flex flex-1 items-center gap-2 min-w-0 cursor-grab active:cursor-grabbing rounded-md px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          title="Sürükleyerek veya odaktayken ok tuşlarıyla taşıyın"
        >
          <GripHorizontal className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          {icon && <span className="shrink-0 text-emerald-400">{icon}</span>}
          <div className="min-w-0">
            <h2 className="font-display text-xs font-semibold tracking-wider text-slate-100 uppercase truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[11px] text-slate-400 truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? `${title} panelini genişlet` : `${title} panelini daralt`}
            className="rounded-md p-1 text-slate-400 hover:bg-amber-500/15 hover:text-amber-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {collapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={`${title} panelini kapat`}
              className="rounded-md p-1 text-slate-400 hover:bg-red-500/20 hover:text-red-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Panel Body */}
      {!collapsed && <div className="p-3">{children}</div>}
    </section>
  );
};
