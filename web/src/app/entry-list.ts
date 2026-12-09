import { Component, input } from '@angular/core';
import type { Entry } from './cv/cv';
import { PeriodPipe } from './cv/period-pipe';

/** Entries, oldest first. Secondary text uses `--soft` from the layer, or `ink-soft`. */
@Component({
  selector: 'app-entry-list',
  imports: [PeriodPipe],
  template: `
    <ol class="grid max-w-measure gap-11" role="list">
      @for (entry of entries(); track entry.title) {
        <li>
          @if (level() === 2) {
            <h2 class="text-entry">{{ entry.title }}</h2>
          } @else {
            <h3 class="text-entry">{{ entry.title }}</h3>
          }
          <p class="mt-1 text-base text-[color:var(--soft,var(--color-ink-soft))]">
            {{ entry.place ? entry.place + ', ' : '' }}{{ entry.period | period }}
          </p>
          @if (entry.body) {
            <p class="mt-3">{{ entry.body }}</p>
          }
          @if (entry.tools) {
            <p class="mt-3 text-base text-[color:var(--soft,var(--color-ink-soft))]">
              {{ entry.tools }}
            </p>
          }
        </li>
      }
    </ol>
  `,
})
export class EntryList {
  readonly entries = input.required<readonly Entry[]>();
  /** 3 under a layer heading, 2 directly in a tab panel. */
  readonly level = input<2 | 3>(3);
}
