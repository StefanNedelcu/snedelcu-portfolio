import { formatDay, formatPeriod, formatYears, lengthInYears, spanOf } from './period';

const english = { locale: 'en-US', month: 'short', now: 'now' } as const;

describe('formatPeriod', () => {
  it('formats months with a spaced en dash', () => {
    expect(formatPeriod({ from: '2020-07', to: '2022-07' }, english)).toBe('Jul 2020 – Jul 2022');
  });

  it('names the year once when a period starts and ends in it', () => {
    expect(formatPeriod({ from: '2021-05', to: '2021-07' }, english)).toBe('May – Jul 2021');
  });

  it('ends a current period with now', () => {
    expect(formatPeriod({ from: '2025-10' }, english)).toBe('Oct 2025 – now');
  });

  it('formats year-only periods with an unspaced en dash', () => {
    expect(formatPeriod({ from: '2020', to: '2022' }, english)).toBe('2020–2022');
  });

  it('uses lowercase full month names in Romanian', () => {
    const romanian = { locale: 'ro', month: 'long', now: 'prezent' } as const;
    expect(formatPeriod({ from: '2023-09', to: '2025-03' }, romanian)).toBe(
      'septembrie 2023 – martie 2025',
    );
  });
});

describe('formatYears', () => {
  it('shows the years of a period, or now while current', () => {
    expect(formatYears({ from: '2020-07', to: '2022-07' }, 'now')).toBe('2020–2022');
    expect(formatYears({ from: '2025-03' }, 'now')).toBe('2025–now');
  });
});

describe('formatDay', () => {
  it('formats a day in each language', () => {
    expect(formatDay('2026-12-09', english)).toBe('Dec 9, 2026');
    expect(formatDay('2026-12-09', { locale: 'ro', month: 'long', now: 'prezent' })).toBe(
      '9 decembrie 2026',
    );
  });
});

describe('spanOf', () => {
  it('spans from the earliest start to the latest end', () => {
    const entries = [
      { title: 'B', period: { from: '2021-01', to: '2023-06' } },
      { title: 'A', period: { from: '2020-07', to: '2021-01' } },
    ];
    expect(spanOf(entries)).toEqual({ from: '2020-07', to: '2023-06' });
  });

  it('is current when any entry is current', () => {
    const entries = [
      { title: 'A', period: { from: '2023-09', to: '2025-03' } },
      { title: 'B', period: { from: '2025-03' } },
    ];
    expect(spanOf(entries)).toEqual({ from: '2023-09' });
  });
});

describe('lengthInYears', () => {
  const today = new Date(Date.UTC(2026, 11, 9));

  it('measures a finished period in years', () => {
    expect(lengthInYears({ from: '2023-09', to: '2025-03' }, today)).toBe(1.5);
  });

  it('measures a current period until today, rounded to a quarter', () => {
    expect(lengthInYears({ from: '2025-03' }, today)).toBe(1.75);
    expect(lengthInYears({ from: '2025-02' }, today)).toBe(1.75);
  });
});
