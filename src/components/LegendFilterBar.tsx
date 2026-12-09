import React from 'react';
import { MAP_CATEGORIES, MAP_CATEGORY_ORDER } from '../engine/MapPalette';
import type { MapCategoryFilter } from '../types/ottoman';

interface LegendFilterBarProps {
  activeFilter: MapCategoryFilter;
  onChangeFilter: (next: MapCategoryFilter) => void;
}

export const LegendFilterBar: React.FC<LegendFilterBarProps> = ({
  activeFilter,
  onChangeFilter,
}) => {
  return (
    <div
      role="group"
      aria-label="Harita kategori filtresi"
      className="fixed top-14 right-3 z-25 hidden sm:flex flex-wrap items-center gap-0.5 rounded-lg border border-[#e7dfd1]/14 bg-[#141311]/92 p-1 shadow-lg backdrop-blur-md"
    >
      <button
        type="button"
        onClick={() => onChangeFilter('ALL')}
        aria-pressed={activeFilter === 'ALL'}
        className={`rounded px-2 py-1 text-[10.5px] font-medium transition-colors ${
          activeFilter === 'ALL'
            ? 'bg-[#f4efe6]/14 text-[#f4efe6]'
            : 'text-[#8c8479] hover:text-[#d6cec0]'
        }`}
      >
        Tümü
      </button>

      {MAP_CATEGORY_ORDER.map((key) => {
        const cat = MAP_CATEGORIES[key];
        const active = activeFilter === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChangeFilter(active ? 'ALL' : key)}
            aria-pressed={active}
            title={`${cat.label} bölgelerini vurgula`}
            className={`flex items-center gap-1.5 rounded border px-2 py-1 text-[10.5px] font-medium transition-colors ${
              active
                ? `${cat.cssBadge}`
                : 'border-transparent text-[#b8b0a3] hover:bg-[#f4efe6]/6 hover:text-[#f4efe6]'
            }`}
          >
            <span className={`h-2 w-2 rounded-xs border ${cat.cssDot}`} />
            <span>{cat.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
};
