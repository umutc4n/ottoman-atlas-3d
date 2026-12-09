import type { HistoricalEvent } from '../data/ottomanChronicle';
import type {
  CapitalReign,
  OttomanCampaign,
  SettlementRecord,
  SultanReign,
} from '../types/ottoman';
import { arContent } from './content/ar';
import { arCampaigns } from './content/campaigns/ar';
import { arExtendedCampaigns } from './content/campaigns/arExtended';
import { enCampaigns } from './content/campaigns/en';
import { enExtendedCampaigns } from './content/campaigns/enExtended';
import { frCampaigns } from './content/campaigns/fr';
import { frExtendedCampaigns } from './content/campaigns/frExtended';
import { ruCampaigns } from './content/campaigns/ru';
import { ruExtendedCampaigns } from './content/campaigns/ruExtended';
import { enContent } from './content/en';
import { frContent } from './content/fr';
import { ruContent } from './content/ru';
import type { HistoricalContentPack, LocalizedCampaign } from './content/types';
import type { LocaleCode } from './types';

const CONTENT_PACKS: Partial<Record<LocaleCode, HistoricalContentPack>> = {
  en: enContent,
  ar: arContent,
  fr: frContent,
  ru: ruContent,
};

const CAMPAIGN_PACKS: Partial<Record<LocaleCode, Record<string, LocalizedCampaign>>> = {
  en: { ...enCampaigns, ...enExtendedCampaigns },
  ar: { ...arCampaigns, ...arExtendedCampaigns },
  fr: { ...frCampaigns, ...frExtendedCampaigns },
  ru: { ...ruCampaigns, ...ruExtendedCampaigns },
};

/**
 * Modular OOP localizer for canonical Ottoman historical datasets:
 * capitals, sultans, chronicle events, campaigns, and settlement records.
 * Turkish ('tr') is the canonical source language and passes through with zero allocation.
 */
export class HistoricalContentLocalizer {
  private getPack(locale: LocaleCode): HistoricalContentPack | null {
    if (locale === 'tr') return null;
    return CONTENT_PACKS[locale] ?? null;
  }

  public localizeCapital(capital: CapitalReign, locale: LocaleCode): CapitalReign {
    const pack = this.getPack(locale);
    if (!pack) return capital;
    const translatedName = pack.capitals[capital.name];
    if (!translatedName) return capital;
    return { ...capital, name: translatedName };
  }

  public localizeSultan(sultan: SultanReign, locale: LocaleCode): SultanReign {
    const pack = this.getPack(locale);
    if (!pack) return sultan;
    const entry = pack.sultans[sultan.name];
    if (!entry) return sultan;
    return { ...sultan, name: entry.name, title: entry.title };
  }

  public localizeChronicleEvent(event: HistoricalEvent, locale: LocaleCode): HistoricalEvent {
    const pack = this.getPack(locale);
    if (!pack) return event;
    const entry = pack.chronicle[event.id];
    if (!entry) return event;
    return {
      ...event,
      title: entry.title,
      summary: entry.summary,
      actor: entry.actor ?? event.actor,
    };
  }

  public localizeChronicle(
    events: readonly HistoricalEvent[],
    locale: LocaleCode
  ): HistoricalEvent[] {
    if (locale === 'tr') return [...events];
    return events.map((ev) => this.localizeChronicleEvent(ev, locale));
  }

  public localizeCampaign(campaign: OttomanCampaign, locale: LocaleCode): OttomanCampaign {
    if (locale === 'tr') return campaign;
    const entry =
      CAMPAIGN_PACKS[locale]?.[campaign.id] ??
      CONTENT_PACKS[locale]?.campaigns[campaign.id];
    if (!entry) return campaign;
    return {
      ...campaign,
      title: entry.title,
      commander: entry.commander,
      targets: entry.targets,
      reasonOrResult: entry.reasonOrResult,
    };
  }

  public localizeCampaigns(
    campaigns: readonly OttomanCampaign[],
    locale: LocaleCode
  ): OttomanCampaign[] {
    if (locale === 'tr') return [...campaigns];
    return campaigns.map((c) => this.localizeCampaign(c, locale));
  }

  public localizeSettlement(record: SettlementRecord, locale: LocaleCode): SettlementRecord {
    const pack = this.getPack(locale);
    if (!pack) return record;
    const entry = pack.settlements[record.id];
    if (!entry) return record;
    return {
      ...record,
      name: entry.name,
      province: entry.province,
      district: entry.district,
      sultan: entry.sultan,
      battleOrTreaty: entry.battleOrTreaty,
      lossEvent: entry.lossEvent,
      summary: entry.summary,
    };
  }

  public localizeSettlements(
    records: readonly SettlementRecord[],
    locale: LocaleCode
  ): SettlementRecord[] {
    if (locale === 'tr') return [...records];
    return records.map((r) => this.localizeSettlement(r, locale));
  }
}
