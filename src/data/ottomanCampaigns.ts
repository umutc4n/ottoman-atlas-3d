import type { OttomanCampaign } from '../types/ottoman';
import { DAGILMA_CAMPAIGNS } from './campaigns/dagilmaCampaigns';
import { DAGILMA_EXTENDED_CAMPAIGNS } from './campaigns/dagilmaExtended';
import { DURAKLAMA_CAMPAIGNS } from './campaigns/duraklamaCampaigns';
import { DURAKLAMA_EXTENDED_CAMPAIGNS } from './campaigns/duraklamaExtended';
import { GERILEME_CAMPAIGNS } from './campaigns/gerilemeCampaigns';
import { GERILEME_EXTENDED_CAMPAIGNS } from './campaigns/gerilemeExtended';
import { KURULUS_CAMPAIGNS } from './campaigns/kurulusCampaigns';
import { KURULUS_EXTENDED_CAMPAIGNS } from './campaigns/kurulusExtended';
import { YUKSELME_CAMPAIGNS } from './campaigns/yukselmeCampaigns';
import { YUKSELME_EXTENDED_CAMPAIGNS } from './campaigns/yukselmeExtended';

export {
  KURULUS_CAMPAIGNS,
  KURULUS_EXTENDED_CAMPAIGNS,
  YUKSELME_CAMPAIGNS,
  YUKSELME_EXTENDED_CAMPAIGNS,
  DURAKLAMA_CAMPAIGNS,
  DURAKLAMA_EXTENDED_CAMPAIGNS,
  GERILEME_CAMPAIGNS,
  GERILEME_EXTENDED_CAMPAIGNS,
  DAGILMA_CAMPAIGNS,
  DAGILMA_EXTENDED_CAMPAIGNS,
};

/**
 * Encyclopedic chronological Ottoman campaign archive (1299–1922, 272 recorded campaigns)
 * composed from 10 modular era datasets so no single data file bloats.
 */
export const OTTOMAN_CAMPAIGNS: readonly OttomanCampaign[] = [
  ...KURULUS_CAMPAIGNS,
  ...KURULUS_EXTENDED_CAMPAIGNS,
  ...YUKSELME_CAMPAIGNS,
  ...YUKSELME_EXTENDED_CAMPAIGNS,
  ...DURAKLAMA_CAMPAIGNS,
  ...DURAKLAMA_EXTENDED_CAMPAIGNS,
  ...GERILEME_CAMPAIGNS,
  ...GERILEME_EXTENDED_CAMPAIGNS,
  ...DAGILMA_CAMPAIGNS,
  ...DAGILMA_EXTENDED_CAMPAIGNS,
].sort((a, b) => a.year - b.year);
