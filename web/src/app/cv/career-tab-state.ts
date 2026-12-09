import { Service, signal } from '@angular/core';
import type { TabId } from './cv';

/**
 * The career tabs' state, shared by the tabs and the hero's cross-section links. `selected` is the
 * selected tab; `shown` is the panel on screen, which follows it through a short cross-fade.
 */
@Service()
export class CareerTabState {
  readonly selected = signal<TabId>('work');
  readonly shown = signal<TabId>('work');

  /** Selects a tab and shows its panel at once, for links, find-in-page, and the URL hash. */
  showNow(id: TabId): void {
    this.selected.set(id);
    this.shown.set(id);
  }
}
