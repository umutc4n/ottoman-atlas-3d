export interface LocalizedSultan {
  name: string;
  title: string;
}

export interface LocalizedChronicle {
  title: string;
  summary: string;
  actor?: string;
}

export interface LocalizedCampaign {
  title: string;
  commander: string;
  targets: string;
  reasonOrResult: string;
}

export interface LocalizedSettlement {
  name: string;
  province: string;
  district: string;
  sultan: string;
  battleOrTreaty: string;
  lossEvent: string;
  summary: string;
}

export interface HistoricalContentPack {
  capitals: Record<string, string>;
  sultans: Record<string, LocalizedSultan>;
  chronicle: Record<string, LocalizedChronicle>;
  campaigns: Record<string, LocalizedCampaign>;
  settlements: Record<string, LocalizedSettlement>;
}
