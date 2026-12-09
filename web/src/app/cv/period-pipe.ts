import { inject, Pipe, PipeTransform } from '@angular/core';
import { CV, Period } from './cv';
import { formatPeriod, formatYears } from './period';

/** Formats a period in the page's language: months by default, or `'years'`. */
@Pipe({
  name: 'period',
})
export class PeriodPipe implements PipeTransform {
  private readonly dates = inject(CV).dates;

  transform(period: Period, precision: 'months' | 'years' = 'months'): string {
    return precision === 'years'
      ? formatYears(period, this.dates.now)
      : formatPeriod(period, this.dates);
  }
}
