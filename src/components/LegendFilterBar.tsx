import React from 'react';
import { MAP_CATEGORIES, MAP_CATEGORY_ORDER } from '../engine/MapPalette';
import type { MapCategoryFilter } from '../types/ottoman';

interface LegendFilterBarProps {
  activeFilter: MapCategoryFilter;
  onChangeFilter: (next: MapCategoryFilter) => void;
}

/**
 * Interactive clickable legend allowing the user to immediately recognize
 * and isolate Conquests, Dowry/Inheritance, Diplomacy/Purchase, Failed Sieges,
 * Recently Lost, and Previously Lost territories on the map.
 */
export const LegendFilterBar: React.FC<LegendFilterBarProps> = ({
  activeFilter,
  onChangeFilter,
}) => {
  return (
    <div
      role="group"
      aria-label="Harita kategori filtresi"
      className="fixed top-16 right-3 z-25 hidden sm:flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#090f19]/90 p-1.5 shadow-xl backdrop-blur-md"
    >
      <button
        type="button"
        onClick={() => onChangeFilter('ALL')}
        aria-pressed={activeFilter === 'ALL'}
        className={`rounded-lg px-2 py-1 text-[11px] font-medium transition-colors ${
          activeFilter === 'ALL'
            ? 'bg-white/15 text-white'
            : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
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
            title={`${cat.label} bölgelerini haritada vurgula`}
            className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium transition-all ${
              active
                ? `${cat.cssBadge} ring-1 ring-white/40`
                : 'border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className={`h-2.5 w-2.5 rounded-sm border ${cat.cssDot}`} />
            <span>{cat.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
};
