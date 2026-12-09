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
const HEADER_SAFE_TOP = 58;

/**
 * Restrained, matte editorial floating panel with dedicated drag handle,
 * keyboard arrow-key movement (Shift for larger steps, Home to reset),
 * and automatic viewport clamping.
 */
export const DraggablePanel: React.FC<DraggablePanelProps> = ({
  id,
  title,
  subtitle,
  icon,
  defaultPosition,
  resetSignal,
  widthClass = 'w-[320px]',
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
    const width = el?.offsetWidth ?? 320;
    const height = el?.offsetHeight ?? 160;
    const maxX = Math.max(VIEWPORT_MARGIN, window.innerWidth - width - VIEWPORT_MARGIN);
    const maxY = Math.max(HEADER_SAFE_TOP, window.innerHeight - height - VIEWPORT_MARGIN);

    return {
      x: Math.min(Math.max(VIEWPORT_MARGIN, next.x), maxX),
      y: Math.min(Math.max(HEADER_SAFE_TOP, next.y), maxY),
    };
  }, []);

  useEffect(() => {
    setPosition(clampPosition(defaultPosition));
  }, [resetSignal, defaultPosition, clampPosition]);

  useEffect(() => {
    const onResize = () => setPosition((prev) => clampPosition(prev));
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
      setPosition(
        clampPosition({
          x: startPos.x + (moveEvent.clientX - startMouseX),
          y: startPos.y + (moveEvent.clientY - startMouseY),
        })
      );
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
      className={`fixed top-0 left-0 ${widthClass} max-w-[calc(100vw-24px)] rounded-lg border border-[#e7dfd1]/14 bg-[#141311]/94 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.55)] transition-shadow duration-150 ${
        isDragging ? 'border-[#c8a45d]/55 shadow-[0_18px_48px_rgba(0,0,0,0.75)]' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#e7dfd1]/10 px-3 py-2 select-none">
        <div
          role="button"
          tabIndex={0}
          aria-label={`${title} panelini taşı. Ok tuşlarıyla hareket ettirebilir, Home ile sıfırlayabilirsiniz.`}
          onPointerDown={handlePointerDown}
          onKeyDown={handleHandleKeyDown}
          className="flex flex-1 items-center gap-2 min-w-0 cursor-grab active:cursor-grabbing rounded px-0.5 py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#c8a45d]"
          title="Sürükleyerek veya odaktayken ok tuşlarıyla taşıyın"
        >
          <GripHorizontal className="h-3.5 w-3.5 shrink-0 text-[#7d756b]" aria-hidden="true" />
          {icon && <span className="shrink-0 text-[#c8a45d]">{icon}</span>}
          <div className="min-w-0 flex items-baseline gap-2">
            <h2 className="text-[11px] font-semibold tracking-[0.08em] text-[#f4efe6] uppercase truncate">
              {title}
            </h2>
            {subtitle && (
              <span className="text-[10.5px] text-[#8c8479] truncate hidden sm:inline">
                {subtitle}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? `${title} panelini genişlet` : `${title} panelini daralt`}
            className="rounded p-1 text-[#8c8479] hover:bg-[#f4efe6]/8 hover:text-[#f4efe6] transition-colors"
          >
            {collapsed ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={`${title} panelini kapat`}
              className="rounded p-1 text-[#8c8479] hover:bg-[#f4efe6]/8 hover:text-[#f4efe6] transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {!collapsed && <div className="p-3">{children}</div>}
    </section>
  );
};
