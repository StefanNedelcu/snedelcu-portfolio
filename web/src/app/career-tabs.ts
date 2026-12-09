import {
  afterNextRender,
  afterRenderEffect,
  ApplicationRef,
  Component,
  DestroyRef,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  PLATFORM_ID,
  untracked,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Tab, TabList, Tabs } from '@angular/aria/tabs';
import { CareerTabState } from './cv/career-tab-state';
import { CV, TabId } from './cv/cv';
import { spanOf } from './cv/period';
import { PeriodPipe } from './cv/period-pipe';
import { EntryList } from './entry-list';
import { LayerGauge } from './layer-gauge';
import { layerStyles } from './layer-styles';

const tabIds: readonly TabId[] = ['work', 'education', 'teaching'];

function isTabId(value: string): value is TabId {
  return (tabIds as readonly string[]).includes(value);
}

/** Scrolls the tab row, never the page, so that `tab` is clear of the row's edge fades. */
function scrollIntoRow(row: HTMLElement, tab: HTMLElement): void {
  const style = getComputedStyle(row);
  const box = row.getBoundingClientRect();
  const start = box.left + (parseFloat(style.scrollPaddingInlineStart) || 0);
  const end = box.right - (parseFloat(style.scrollPaddingInlineEnd) || 0);
  const { left, right } = tab.getBoundingClientRect();
  if (left < start) {
    row.scrollLeft -= start - left;
  } else if (right > end) {
    row.scrollLeft += right - end;
  }
}

/**
 * Angular Aria provides the tab list: roles, arrow keys, and focus. The panels are plain elements
 * rather than ngTabPanel, which renders content only in the browser and makes hidden panels inert.
 * Here every panel is prerendered, and hidden="until-found" lets find-in-page and links reveal one.
 * Angular Aria warns in development that the tabs have no ngTabPanel; that is expected.
 */
@Component({
  selector: 'app-career-tabs',
  imports: [EntryList, LayerGauge, PeriodPipe, Tab, TabList, Tabs],
  template: `
    <div ngTabs>
      <div class="mx-auto max-w-page px-8 max-sm:px-5">
        <div class="border-b-2 border-ink">
          <div
            #tabRow
            ngTabList
            class="tab-row flex gap-1 overflow-x-auto [scrollbar-width:none]"
            [attr.aria-label]="cv.tabs.label"
            [(selectedTab)]="selected"
          >
            @for (tab of tabs; track tab.id) {
              <button
                ngTab
                class="flex-none rounded-t-md px-[1.3rem] py-[0.7rem] text-[1.05rem] font-[650] whitespace-nowrap text-ink-soft aria-selected:bg-ink aria-selected:text-surface max-sm:px-[0.9rem] max-sm:py-[0.65rem]"
                [id]="'tab-' + tab.id"
                [value]="tab.id"
              >
                {{ tab.label }}
              </button>
            }
          </div>
        </div>
      </div>

      <div (beforematch)="reveal($event)">
        <div
          id="work"
          class="relative"
          role="tabpanel"
          aria-labelledby="tab-work"
          [attr.hidden]="hiddenUnless('work')"
          [attr.tabindex]="tabIndexFor('work')"
        >
          <!-- Desktop only: on phones the gauge is hidden, never enters the viewport, and never starts. -->
          @defer (on immediate; hydrate on viewport) {
            <app-layer-gauge />
          }
          @for (layer of layers; track layer.id) {
            <section
              class="pt-28 pb-30 max-sm:pt-18 max-sm:pb-20"
              tabindex="-1"
              [class]="layer.colors"
              [id]="layer.id"
              [attr.aria-labelledby]="layer.id + '-heading'"
              [style.--soft]="layer.soft"
            >
              <!-- Static text: it stays as prerendered, so the browser skips it at start-up. -->
              @defer (on immediate; hydrate never) {
                <div class="mx-auto max-w-page px-8 max-sm:px-5">
                  <h2 class="text-layer" [class]="layer.stretch" [id]="layer.id + '-heading'">
                    {{ layer.name }}
                  </h2>
                  <p class="mt-3 text-[1.05rem] font-semibold text-[color:var(--soft)]">
                    {{ layer.period | period: 'years' }}, {{ layer.place }}
                  </p>
                  <p class="mt-6 max-w-measure text-thesis max-sm:text-[1.25rem]">
                    {{ layer.thesis }}
                  </p>
                  <app-entry-list class="mt-12 block" [entries]="layer.entries" [level]="3" />
                </div>
              }
            </section>
          }
        </div>

        @for (panel of otherPanels; track panel.id) {
          <div
            role="tabpanel"
            [id]="panel.id"
            [attr.aria-labelledby]="'tab-' + panel.id"
            [attr.hidden]="hiddenUnless(panel.id)"
            [attr.tabindex]="tabIndexFor(panel.id)"
          >
            @defer (on immediate; hydrate never) {
              <div
                class="mx-auto max-w-page px-8 pt-20 pb-28 max-sm:px-5 max-sm:pt-14 max-sm:pb-20"
              >
                <p class="max-w-measure text-thesis max-sm:text-[1.25rem]">
                  {{ panel.content.thesis }}
                </p>
                <app-entry-list class="mt-12 block" [entries]="panel.content.entries" [level]="2" />
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    /* The tab row scrolls, so it clips a focus ring drawn outside a tab. Draw it inside instead. */
    [role='tab']:focus-visible {
      outline-offset: -2px;
      box-shadow: inset 0 0 0 4px var(--color-marker);
    }

    /* Forced colours remove the selected tab's fill, so mark it with a border instead. */
    @media (forced-colors: active) {
      [role='tab'][aria-selected='true'] {
        position: relative;
      }

      [role='tab'][aria-selected='true']::after {
        content: '';
        position: absolute;
        inset: auto 0 0;
        border-block-end: 3px solid;
      }
    }
  `,
})
export class CareerTabs {
  protected readonly cv = inject(CV);
  private readonly state = inject(CareerTabState);
  protected readonly selected = this.state.selected;
  private readonly shown = this.state.shown;
  private readonly document = inject(DOCUMENT);
  private readonly appRef = inject(ApplicationRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly tabRow = viewChild.required<ElementRef<HTMLElement>>('tabRow');

  protected readonly tabs = tabIds.map((id) => ({ id, label: this.cv.tabs[id] }));
  protected readonly layers = this.cv.layers.map((layer) => ({
    ...layer,
    period: spanOf(layer.entries),
    ...layerStyles[layer.id],
  }));
  protected readonly otherPanels = [
    { id: 'education', content: this.cv.education },
    { id: 'teaching', content: this.cv.teaching },
  ] as const;

  constructor() {
    if (isPlatformBrowser(inject(PLATFORM_ID))) {
      const id = this.document.location.hash.slice(1);
      if (isTabId(id)) {
        this.state.showNow(id);
      }
    }

    // A tab chosen in the tab list: show its panel, through a cross-fade when motion is allowed.
    effect(() => {
      const next = this.selected();
      if (next !== untracked(this.shown)) {
        untracked(() => this.crossFadeTo(next));
      }
    });

    afterRenderEffect(() => {
      const row = this.tabRow().nativeElement;
      const tab = row.querySelector<HTMLElement>(`#tab-${this.selected()}`);
      if (tab) {
        scrollIntoRow(row, tab);
      }
    });

    afterNextRender(() => {
      if (!CSS.supports('animation-timeline', 'scroll()')) {
        this.markRowEdges(this.tabRow().nativeElement);
      }
    });
  }

  protected hiddenUnless(id: TabId): 'until-found' | null {
    return this.shown() === id ? null : 'until-found';
  }

  protected tabIndexFor(id: TabId): 0 | null {
    return this.shown() === id ? 0 : null;
  }

  /** Find-in-page or a link revealed a hidden panel: select its tab. */
  protected reveal(event: Event): void {
    const id = (event.target as HTMLElement).id;
    if (isTabId(id)) {
      this.state.showNow(id);
    }
  }

  /** A short root cross-fade (Modern Web Guidance `same-document-transitions` guide). */
  private crossFadeTo(next: TabId): void {
    const animate =
      typeof this.document.startViewTransition === 'function' &&
      !this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate) {
      this.shown.set(next);
      return;
    }
    this.document.startViewTransition(() => {
      this.shown.set(next);
      this.appRef.tick();
    });
  }

  /**
   * Where scroll-driven animations are missing, the row's edge fades follow the `more-start` and
   * `more-end` classes instead (Modern Web Guidance `scrollability-affordance-hints` guide).
   */
  private markRowEdges(row: HTMLElement): void {
    const [first, last] = [row.firstElementChild, row.lastElementChild];
    if (!first || !last) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          row.classList.toggle(target === first ? 'more-start' : 'more-end', intersectionRatio < 1);
        }
      },
      // Without the margin, sub-pixel widths can leave an edge tab just short of fully visible.
      { root: row, threshold: 1, rootMargin: '1px' },
    );
    observer.observe(first);
    observer.observe(last);
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
