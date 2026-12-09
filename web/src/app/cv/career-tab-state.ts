import { Service, signal } from '@angular/core';
import type { TabId } from './cv';

/** The selected career tab, shared by the tabs and the hero's cross-section links. */
@Service()
export class CareerTabState {
  readonly selected = signal<TabId>('work');
}
