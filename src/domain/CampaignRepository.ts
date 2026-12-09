import { OTTOMAN_CAMPAIGNS } from '../data/ottomanCampaigns';
import type { OttomanCampaign } from '../types/ottoman';

/**
 * Modular OOP repository for querying, filtering, and stepping through
 * the 121-campaign Ottoman military & diplomatic archive.
 */
export class CampaignRepository {
  private readonly campaigns: readonly OttomanCampaign[];

  constructor(campaigns: readonly OttomanCampaign[] = OTTOMAN_CAMPAIGNS) {
    this.campaigns = [...campaigns].sort((a, b) => a.year - b.year);
  }

  public getAll(): readonly OttomanCampaign[] {
    return this.campaigns;
  }

  public getUpToYear(year: number): OttomanCampaign[] {
    return this.campaigns
      .filter((c) => c.year <= year)
      .sort((a, b) => b.year - a.year);
  }

  public getActiveInYear(year: number): OttomanCampaign[] {
    return this.campaigns.filter((c) => year >= c.year && year <= c.endYear);
  }

  public findNextFromYear(year: number, direction: -1 | 1): OttomanCampaign {
    if (direction === 1) {
      return this.campaigns.find((c) => c.year > year) ?? this.campaigns[0];
    }
    for (let i = this.campaigns.length - 1; i >= 0; i--) {
      if (this.campaigns[i].year < year) {
        return this.campaigns[i];
      }
    }
    return this.campaigns[this.campaigns.length - 1];
  }
}
