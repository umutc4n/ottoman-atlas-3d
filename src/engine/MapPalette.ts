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
 * Single unified surface for all UI badges/labels — category distinction is
 * carried purely by the crisp color dot (`cssDot`), eliminating multi-colored box clutter.
 */
const UNIFIED_BADGE = 'border-[#e7dfd1]/16 bg-[#1c1a17] text-[#e7dfd1]';

export const MAP_CATEGORIES: Record<Exclude<MapCategoryFilter, 'ALL'>, CategoryStyle> = {
  conquest: {
    key: 'conquest',
    label: 'Askeri Fetih',
    shortLabel: 'Fetih',
    hexFill: 0x2d6a4f,
    hexBorder: 0x529471,
    cssDot: 'bg-[#3d8c68] border-[#6fb38f]',
    cssBadge: UNIFIED_BADGE,
  },
  dowry: {
    key: 'dowry',
    label: 'Çeyiz / Miras',
    shortLabel: 'Çeyiz',
    hexFill: 0x6b4c7a,
    hexBorder: 0xa682b8,
    cssDot: 'bg-[#8d64a3] border-[#b796c9]',
    cssBadge: UNIFIED_BADGE,
  },
  diplomacy: {
    key: 'diplomacy',
    label: 'Diplomasi / Satın Alma',
    shortLabel: 'Diplomasi',
    hexFill: 0x2b5f82,
    hexBorder: 0x6ba3c7,
    cssDot: 'bg-[#4682ab] border-[#7fb5d6]',
    cssBadge: UNIFIED_BADGE,
  },
  failed_attempt: {
    key: 'failed_attempt',
    label: 'Denenmiş / Alınamadı',
    shortLabel: 'Alınamadı',
    hexFill: 0xa33232,
    hexBorder: 0xd97373,
    cssDot: 'bg-[#c94a4a] border-[#e08282]',
    cssBadge: UNIFIED_BADGE,
  },
  lost_recent: {
    key: 'lost_recent',
    label: 'Bu Dönem Kaybedildi',
    shortLabel: 'Yeni Kayıp',
    hexFill: 0xb85828,
    hexBorder: 0xe39468,
    cssDot: 'bg-[#d4713b] border-[#e69f75]',
    cssBadge: UNIFIED_BADGE,
  },
  lost: {
    key: 'lost',
    label: 'Önceki Kayıp',
    shortLabel: 'Kaybedildi',
    hexFill: 0x5c5a54,
    hexBorder: 0x8f8c84,
    cssDot: 'bg-[#7d7a72] border-[#99968d]',
    cssBadge: UNIFIED_BADGE,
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
