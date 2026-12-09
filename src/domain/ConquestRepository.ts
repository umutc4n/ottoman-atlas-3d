import { DEFAULT_OTTOMAN_CONQUESTS } from '../data/ottomanConquests';
import type {
  DirectoryFilter,
  SettlementRecord,
  SettlementStatusAtYear,
} from '../types/ottoman';

const STORAGE_KEY = 'ottoman_atlas_3d_records_v2';

/**
 * Encapsulates persistence, CRUD operations, filtering, and 5-state historical
 * evaluation (unconquered, conquered, lost_recent, lost, failed_attempt).
 */
export class ConquestRepository {
  private records: SettlementRecord[];

  constructor(initialRecords?: readonly SettlementRecord[]) {
    this.records = initialRecords
      ? initialRecords.map((r) => ({ ...r }))
      : this.loadFromStorage();
  }

  private loadFromStorage(): SettlementRecord[] {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return DEFAULT_OTTOMAN_CONQUESTS.map((r) => ({ ...r }));
      }
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as SettlementRecord[];
      }
    } catch {
      // Fallback to default dataset
    }
    return DEFAULT_OTTOMAN_CONQUESTS.map((r) => ({ ...r }));
  }

  private persist(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.records));
    } catch {
      // Ignore storage quota errors
    }
  }

  public getAll(): readonly SettlementRecord[] {
    return this.records;
  }

  public getById(id: string): SettlementRecord | undefined {
    return this.records.find((r) => r.id === id);
  }

  public static getStatusAtYear(
    record: SettlementRecord,
    year: number
  ): SettlementStatusAtYear {
    if (record.acquisitionMethod === 'failed_attempt') {
      return year >= record.conqueredYear ? 'failed_attempt' : 'unconquered';
    }
    if (year < record.conqueredYear) return 'unconquered';
    if (year >= record.lostYear && record.lostYear < 1922) {
      return year - record.lostYear <= 4 ? 'lost_recent' : 'lost';
    }
    return 'conquered';
  }

  public static isCapitalAtYear(record: SettlementRecord, year: number): boolean {
    if (!record.capitalRange) return false;
    return year >= record.capitalRange.start && year <= record.capitalRange.end;
  }

  public getStatsAtYear(year: number): {
    conquered: number;
    unconquered: number;
    lost: number;
    failedAttempts: number;
    newlyConquered: SettlementRecord[];
    newlyLost: SettlementRecord[];
    newlyFailed: SettlementRecord[];
  } {
    let conquered = 0;
    let unconquered = 0;
    let lost = 0;
    let failedAttempts = 0;
    const newlyConquered: SettlementRecord[] = [];
    const newlyLost: SettlementRecord[] = [];
    const newlyFailed: SettlementRecord[] = [];

    for (const r of this.records) {
      const status = ConquestRepository.getStatusAtYear(r, year);
      if (status === 'conquered') conquered++;
      else if (status === 'unconquered') unconquered++;
      else if (status === 'failed_attempt') failedAttempts++;
      else lost++;

      if (r.acquisitionMethod === 'failed_attempt') {
        if (r.conqueredYear === year) newlyFailed.push(r);
      } else {
        if (r.conqueredYear === year) newlyConquered.push(r);
        if (r.lostYear === year && r.lostYear < 1922) newlyLost.push(r);
      }
    }

    return {
      conquered,
      unconquered,
      lost,
      failedAttempts,
      newlyConquered,
      newlyLost,
      newlyFailed,
    };
  }

  public filter(filter: DirectoryFilter, year: number, locale = 'tr'): SettlementRecord[] {
    return ConquestRepository.filterRecords(this.records, filter, year, locale);
  }

  public static filterRecords(
    records: readonly SettlementRecord[],
    filter: DirectoryFilter,
    year: number,
    locale = 'tr'
  ): SettlementRecord[] {
    const q = filter.query.trim().toLocaleLowerCase(locale);
    return records
      .filter((r) => {
        // Strict chronological fog-of-time: never show future events beyond current year
        if (r.conqueredYear > year) return false;
        if (filter.region !== 'ALL' && r.region !== filter.region) return false;
        if (filter.method !== 'ALL' && r.acquisitionMethod !== filter.method) {
          return false;
        }
        if (filter.status !== 'ALL') {
          const st = ConquestRepository.getStatusAtYear(r, year);
          if (filter.status === 'lost') {
            if (st !== 'lost' && st !== 'lost_recent') return false;
          } else if (st !== filter.status) {
            return false;
          }
        }
        if (q.length > 0) {
          const haystack = [
            r.name,
            r.province,
            r.district,
            r.sultan,
            r.battleOrTreaty,
            String(r.conqueredYear),
          ]
            .join(' ')
            .toLocaleLowerCase(locale);
          return haystack.includes(q);
        }
        return true;
      })
      .sort((a, b) => b.conqueredYear - a.conqueredYear || a.name.localeCompare(b.name, locale));
  }

  public upsert(record: SettlementRecord): SettlementRecord[] {
    const idx = this.records.findIndex((r) => r.id === record.id);
    if (idx >= 0) {
      this.records = [
        ...this.records.slice(0, idx),
        { ...record },
        ...this.records.slice(idx + 1),
      ];
    } else {
      this.records = [...this.records, { ...record }];
    }
    this.persist();
    return [...this.records];
  }

  public delete(id: string): SettlementRecord[] {
    this.records = this.records.filter((r) => r.id !== id);
    this.persist();
    return [...this.records];
  }

  public resetToDefault(): SettlementRecord[] {
    this.records = DEFAULT_OTTOMAN_CONQUESTS.map((r) => ({ ...r }));
    this.persist();
    return [...this.records];
  }

  public exportJson(): string {
    return JSON.stringify(this.records, null, 2);
  }

  public importJson(
    jsonText: string
  ): { ok: true; records: SettlementRecord[] } | { ok: false; error: string } {
    try {
      const parsed: unknown = JSON.parse(jsonText);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return { ok: false, error: 'JSON dosyası geçerli bir kayıt listesi içermelidir.' };
      }
      const valid = parsed.every(
        (item) =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as SettlementRecord).id === 'string' &&
          typeof (item as SettlementRecord).name === 'string' &&
          typeof (item as SettlementRecord).conqueredYear === 'number' &&
          typeof (item as SettlementRecord).lat === 'number' &&
          typeof (item as SettlementRecord).lng === 'number'
      );
      if (!valid) {
        return {
          ok: false,
          error: 'Bazı kayıtlarda zorunlu alanlar (id, name, conqueredYear, lat, lng) eksik.',
        };
      }
      this.records = (parsed as SettlementRecord[]).map((r) => ({
        ...r,
        acquisitionMethod: r.acquisitionMethod ?? 'conquest',
      }));
      this.persist();
      return { ok: true, records: [...this.records] };
    } catch {
      return { ok: false, error: 'JSON ayrıştırılamadı. Lütfen geçerli bir dosya seçin.' };
    }
  }
}
