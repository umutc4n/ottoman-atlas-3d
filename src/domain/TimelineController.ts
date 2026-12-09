import {
  OTTOMAN_CAPITALS,
  OTTOMAN_MAX_YEAR,
  OTTOMAN_MIN_YEAR,
  OTTOMAN_PERIODS,
  OTTOMAN_SULTANS,
} from '../data/ottomanPeriods';
import type { CapitalReign, OttomanPeriodMeta, SultanReign } from '../types/ottoman';

export interface TimelineSnapshot {
  year: number;
  isPlaying: boolean;
  speedYearsPerSecond: number;
  period: OttomanPeriodMeta;
  sultan: SultanReign;
  capital: CapitalReign;
}

/**
 * Controls the historical timeline (1299–1922), playback speed,
 * and resolves active Era, Sultan, and Capital for any given year.
 */
export class TimelineController {
  private year: number;
  private isPlaying = false;
  private speedYearsPerSecond = 1;

  constructor(initialYear = 1299) {
    this.year = TimelineController.clampYear(initialYear);
  }

  public static clampYear(year: number): number {
    return Math.max(OTTOMAN_MIN_YEAR, Math.min(OTTOMAN_MAX_YEAR, Math.round(year)));
  }

  public static resolvePeriod(year: number): OttomanPeriodMeta {
    const lastIdx = OTTOMAN_PERIODS.length - 1;
    const found = OTTOMAN_PERIODS.find((p, idx) =>
      idx === lastIdx ? year >= p.startYear && year <= p.endYear : year >= p.startYear && year < p.endYear
    );
    return found ?? OTTOMAN_PERIODS[lastIdx];
  }

  public static resolveSultan(year: number): SultanReign {
    const found = OTTOMAN_SULTANS.find((s) => year >= s.startYear && year <= s.endYear);
    return found ?? OTTOMAN_SULTANS[OTTOMAN_SULTANS.length - 1];
  }

  public static resolveCapital(year: number): CapitalReign {
    const found = OTTOMAN_CAPITALS.find((c) => year >= c.startYear && year <= c.endYear);
    return found ?? OTTOMAN_CAPITALS[OTTOMAN_CAPITALS.length - 1];
  }

  public getSnapshot(): TimelineSnapshot {
    return {
      year: this.year,
      isPlaying: this.isPlaying,
      speedYearsPerSecond: this.speedYearsPerSecond,
      period: TimelineController.resolvePeriod(this.year),
      sultan: TimelineController.resolveSultan(this.year),
      capital: TimelineController.resolveCapital(this.year),
    };
  }

  public setYear(year: number): TimelineSnapshot {
    this.year = TimelineController.clampYear(year);
    if (this.year >= OTTOMAN_MAX_YEAR) {
      this.isPlaying = false;
    }
    return this.getSnapshot();
  }

  public stepYear(delta: number): TimelineSnapshot {
    return this.setYear(this.year + delta);
  }

  public setPlaying(playing: boolean): TimelineSnapshot {
    if (playing && this.year >= OTTOMAN_MAX_YEAR) {
      this.year = OTTOMAN_MIN_YEAR;
    }
    this.isPlaying = playing;
    return this.getSnapshot();
  }

  public togglePlay(): TimelineSnapshot {
    return this.setPlaying(!this.isPlaying);
  }

  public setSpeed(yearsPerSecond: number): TimelineSnapshot {
    this.speedYearsPerSecond = Math.max(0.5, Math.min(15, yearsPerSecond));
    return this.getSnapshot();
  }
}
