import { ApplicationRef, Component, inject } from '@angular/core';
import { buildDay } from './build-info';
import { CareerTabState } from './cv/career-tab-state';
import { CV } from './cv/cv';
import { lengthInYears, spanOf } from './cv/period';
import { PeriodPipe } from './cv/period-pipe';
import { LanguageLink } from './language-link';
import { layerStyles } from './layer-styles';
import { ThemeButton } from './theme-button';

@Component({
  selector: 'app-hero',
  imports: [LanguageLink, PeriodPipe, ThemeButton],
  template: `
    <header
      class="mx-auto max-w-page px-8 pt-16 pb-20 max-lg:pt-12 max-lg:pb-16 max-sm:px-5 max-sm:pt-8 max-sm:pb-14"
    >
      <div class="flex items-center justify-between gap-6">
        <img
          class="size-22 rounded-full"
          src="images/portrait-176.avif"
          srcset="
            images/portrait-88.avif  1x,
            images/portrait-176.avif 2x,
            images/portrait-264.avif 3x
          "
          width="88"
          height="88"
          [alt]="cv.portraitAlt"
        />
        <div class="flex items-center gap-3">
          <app-language-link />
          <app-theme-button />
        </div>
      </div>
      <div
        class="mt-7 grid items-end gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(19rem,1fr)]"
      >
        <div>
          <h1 class="text-hero font-stretch-125%">{{ cv.name }}</h1>
          <p class="mt-6 text-role">{{ cv.role }}</p>
          <p class="mt-3.5 max-w-[34rem] text-lede text-ink-soft">{{ cv.story }}</p>
          <ul class="mt-9 flex flex-wrap gap-3" role="list">
            <li><a class="link-button" rel="me" [href]="cv.links.linkedIn">LinkedIn</a></li>
            <li><a class="link-button" rel="me" [href]="cv.links.gitHub">GitHub</a></li>
          </ul>
          <p class="mt-6 text-[0.95rem] text-ink-soft">
            {{ cv.built.note }}
            <a class="text-ink underline" [href]="cv.built.linkHref">{{ cv.built.linkLabel }}</a>
          </p>
        </div>

        <figure>
          <ol role="list">
            @for (band of bands; track band.id) {
              <li class="first:rounded-t-lg last:rounded-b-lg" [class]="band.colors">
                <a
                  class="group flex min-h-[calc(2rem+var(--years)*1.25rem)] items-center justify-between gap-4 px-[1.1rem] text-[0.98rem] no-underline"
                  [href]="'#' + band.id"
                  [style.--years]="band.years"
                  (click)="showWork()"
                >
                  <span class="font-bold group-hover:underline" [class]="band.stretch">
                    {{ band.name }}
                  </span>
                  @if (band.current) {
                    <span
                      class="inline-flex items-center gap-[0.45rem] font-[650] before:size-[0.65rem] before:rounded-full before:bg-marker before:content-['']"
                      >{{ band.period | period: 'years' }}</span
                    >
                  } @else {
                    <span>{{ band.period | period: 'years' }}</span>
                  }
                </a>
              </li>
            }
          </ol>
          <figcaption class="mt-3 text-[0.92rem] text-ink-soft">
            {{ cv.crossSectionCaption }}
          </figcaption>
        </figure>
      </div>
    </header>
  `,
})
export class Hero {
  protected readonly cv = inject(CV);
  private readonly tabs = inject(CareerTabState);
  private readonly appRef = inject(ApplicationRef);

  /** One band per layer, as thick as the time spent there. */
  protected readonly bands = this.cv.layers.map((layer) => {
    const period = spanOf(layer.entries);
    return {
      id: layer.id,
      name: layer.name,
      period,
      current: !period.to,
      years: lengthInYears(period, buildDay()),
      ...layerStyles[layer.id],
    };
  });

  /**
   * The layers are in the Work tab. Show it and update the page before the browser follows the
   * link, so the target is visible in every browser, including those without hidden="until-found".
   */
  protected showWork(): void {
    if (this.tabs.shown() !== 'work') {
      this.tabs.showNow('work');
      this.appRef.tick();
    }
  }
}
