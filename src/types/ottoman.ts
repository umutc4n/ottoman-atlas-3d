export type OttomanRegion =
  | 'Anadolu'
  | 'Rumeli & Balkanlar'
  | 'Orta Doğu & Hicaz'
  | 'Kuzey Afrika'
  | 'Adalar & Karadeniz'
  | 'Orta Avrupa & Akdeniz (Kuşatmalar)';

export type OttomanPeriodId =
  | 'kurulus'
  | 'yukselme'
  | 'duraklama'
  | 'gerileme'
  | 'dagilma';

export type SettlementImportance = 'capital' | 'province' | 'district';

/**
 * How a territory entered Ottoman history:
 * - conquest: Military conquest (Askeri Fetih)
 * - dowry: Dowry / Inheritance / Will (Çeyiz / Miras / Vasiyet)
 * - diplomacy: Purchase, Peaceful Vassalage, or Voluntary Submission (Diplomasi / Satın Alma)
 * - failed_attempt: Besieged / Campaigned but NOT captured (Denenmiş Ama Alınamamış)
 */
export type AcquisitionMethod =
  | 'conquest'
  | 'dowry'
  | 'diplomacy'
  | 'failed_attempt';

export type SettlementStatusAtYear =
  | 'unconquered'
  | 'conquered'
  | 'lost_recent'
  | 'lost'
  | 'failed_attempt';

export type MapCategoryFilter =
  | 'ALL'
  | 'conquest'
  | 'dowry'
  | 'diplomacy'
  | 'failed_attempt'
  | 'lost_recent'
  | 'lost';

export interface SettlementRecord {
  id: string;
  name: string;
  province: string;
  district: string;
  region: OttomanRegion;
  importance: SettlementImportance;
  acquisitionMethod: AcquisitionMethod;
  /** Fetih, diplomasi/çeyiz katılımı veya başarısız kuşatma yılı */
  conqueredYear: number;
  /** Hakimiyetten çıkış yılı (başarısız seferlerde conqueredYear ile aynı olur) */
  lostYear: number;
  /** Padişah veya komutan / sadrazam */
  sultan: string;
  period: OttomanPeriodId;
  battleOrTreaty: string;
  lossEvent: string;
  lat: number;
  lng: number;
  summary: string;
  capitalRange?: {
    start: number;
    end: number;
  };
}

export interface OttomanPeriodMeta {
  id: OttomanPeriodId;
  label: string;
  startYear: number;
  endYear: number;
  accentHex: string;
  description: string;
}

export interface SultanReign {
  name: string;
  startYear: number;
  endYear: number;
  title: string;
}

export interface CapitalReign {
  name: string;
  startYear: number;
  endYear: number;
  lat: number;
  lng: number;
}

export interface OttomanCampaign {
  id: string;
  year: number;
  endYear: number;
  outcome: 'success' | 'failed';
  acquisitionMethod: AcquisitionMethod;
  title: string;
  commander: string;
  commanderRole: 'Padişah' | 'Sadrazam' | 'Komutan / Kaptan-ı Derya';
  targets: string;
  reasonOrResult: string;
  waypoints: ReadonlyArray<readonly [number, number]>;
}

export interface DirectoryFilter {
  query: string;
  region: OttomanRegion | 'ALL';
  status: SettlementStatusAtYear | 'ALL';
  method: AcquisitionMethod | 'ALL';
}

export interface HoverInfo {
  record: SettlementRecord;
  status: SettlementStatusAtYear;
  screenX: number;
  screenY: number;
}

export interface PanelPosition {
  x: number;
  y: number;
}
