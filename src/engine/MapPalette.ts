import type { AcquisitionMethod, MapCategoryFilter } from '../types/ottoman';

export interface CategoryStyle {
  key: Exclude<MapCategoryFilter, 'ALL'>;
  label: string;
  shortLabel: string;
  hexFill: number;
  hexBorder: number;
  cssDot: string;
  cssBadge: string;
}

/**
 * Single source of truth for all 6 historical map states shared between
 * the Three.js WebGL layers and React UI badges/legends.
 */
export const MAP_CATEGORIES: Record<Exclude<MapCategoryFilter, 'ALL'>, CategoryStyle> = {
  conquest: {
    key: 'conquest',
    label: 'Askeri Fetih',
    shortLabel: 'Fetih',
    hexFill: 0x15803d,
    hexBorder: 0x4ade80,
    cssDot: 'bg-emerald-600 border-emerald-300',
    cssBadge: 'border-emerald-400/50 bg-emerald-500/20 text-emerald-200',
  },
  dowry: {
    key: 'dowry',
    label: 'Çeyiz / Miras',
    shortLabel: 'Çeyiz',
    hexFill: 0x7e22ce,
    hexBorder: 0xd8b4fe,
    cssDot: 'bg-purple-600 border-purple-300',
    cssBadge: 'border-purple-400/50 bg-purple-500/20 text-purple-200',
  },
  diplomacy: {
    key: 'diplomacy',
    label: 'Diplomasi / Satın Alma',
    shortLabel: 'Diplomasi',
    hexFill: 0x0284c7,
    hexBorder: 0x38bdf8,
    cssDot: 'bg-sky-600 border-sky-300',
    cssBadge: 'border-sky-400/50 bg-sky-500/20 text-sky-200',
  },
  failed_attempt: {
    key: 'failed_attempt',
    label: 'Denenmiş / Alınamadı',
    shortLabel: 'Alınamadı',
    hexFill: 0xdc2626,
    hexBorder: 0xfca5a5,
    cssDot: 'bg-red-600 border-red-300',
    cssBadge: 'border-red-400/55 bg-red-500/20 text-red-200',
  },
  lost_recent: {
    key: 'lost_recent',
    label: 'Bu Dönem Kaybedildi',
    shortLabel: 'Yeni Kayıp',
    hexFill: 0xea580c,
    hexBorder: 0xfdba74,
    cssDot: 'bg-orange-600 border-orange-300',
    cssBadge: 'border-orange-400/55 bg-orange-500/20 text-orange-200',
  },
  lost: {
    key: 'lost',
    label: 'Önceki Kayıp',
    shortLabel: 'Kaybedildi',
    hexFill: 0x475569,
    hexBorder: 0x94a3b8,
    cssDot: 'bg-slate-600 border-slate-400',
    cssBadge: 'border-slate-500/50 bg-slate-600/30 text-slate-300',
  },
};

export const MAP_CATEGORY_ORDER: readonly Exclude<MapCategoryFilter, 'ALL'>[] = [
  'conquest',
  'dowry',
  'diplomacy',
  'failed_attempt',
  'lost_recent',
  'lost',
] as const;

export function getAcquisitionStyle(method: AcquisitionMethod): CategoryStyle {
  return MAP_CATEGORIES[method];
}
