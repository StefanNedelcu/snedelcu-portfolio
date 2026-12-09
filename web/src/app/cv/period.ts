import type { Cv, Entry, Period } from './cv';

interface Point {
  year: number;
  /** 1–12, or undefined for a year-only point. */
  month?: number;
}

function parse(value: string): Point {
  const [year, month] = value.split('-').map(Number);
  return { year, month };
}

function utcDate({ year, month }: Point): Date {
  return new Date(Date.UTC(year, (month ?? 1) - 1));
}

/**
 * "Jul 2020 – Jul 2022", "May – Jul 2021" within one year, "Mar 2025 – now" while current,
 * and "2020–2022" for year-only periods. Both ends of a period use the same precision.
 */
export function formatPeriod(period: Period, dates: Cv['dates']): string {
  const from = parse(period.from);
  const to = period.to ? parse(period.to) : undefined;
  if (from.month === undefined) {
    return `${from.year}–${to?.year ?? dates.now}`;
  }
  const monthYear = new Intl.DateTimeFormat(dates.locale, {
    month: dates.month,
    year: 'numeric',
    timeZone: 'UTC',
  });
  const start = monthYear.format(utcDate(from));
  if (!to) {
    return `${start} – ${dates.now}`;
  }
  if (to.year === from.year) {
    const month = new Intl.DateTimeFormat(dates.locale, { month: dates.month, timeZone: 'UTC' });
    return `${month.format(utcDate(from))} – ${monthYear.format(utcDate(to))}`;
  }
  return `${start} – ${monthYear.format(utcDate(to))}`;
}

/** "2020–2022", or "2025–now" while current. */
export function formatYears(period: Period, now: string): string {
  const from = parse(period.from).year;
  const to = period.to ? parse(period.to).year : now;
  return from === to ? `${from}` : `${from}–${to}`;
}

/** A day stored as `YYYY-MM-DD`: "Dec 9, 2026" in English, "9 decembrie 2026" in Romanian. */
export function formatDay(day: string, dates: Cv['dates']): string {
  return new Intl.DateTimeFormat(dates.locale, {
    day: 'numeric',
    month: dates.month,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${day}T00:00:00Z`));
}

/** The period covered by a list of entries, from the earliest start to the latest end. */
export function spanOf(entries: readonly Entry[]): Period {
  const from = entries.map((entry) => entry.period.from).sort()[0];
  if (entries.some((entry) => !entry.period.to)) {
    return { from };
  }
  return {
    from,
    to: entries
      .map((entry) => entry.period.to!)
      .sort()
      .at(-1),
  };
}

/**
 * Length of a period in years, rounded to a quarter. A current period runs until `today`.
 * Rounding keeps the value stable for months at a time, so prerendered and live pages agree.
 */
export function lengthInYears(period: Period, today: Date): number {
  const from = parse(period.from);
  const to = period.to
    ? parse(period.to)
    : { year: today.getUTCFullYear(), month: today.getUTCMonth() + 1 };
  const months = (to.year - from.year) * 12 + ((to.month ?? 1) - (from.month ?? 1));
  return Math.round((months / 12) * 4) / 4;
}
