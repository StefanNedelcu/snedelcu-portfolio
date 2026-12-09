import {
  afterNextRender,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  inject,
  signal,
} from '@angular/core';
import { CV, LayerId } from './cv/cv';

/**
 * The Work tab's sticky "Layers" navigation, on desktop. It marks the layer that crosses the middle
 * of the viewport, following the Modern Web Guidance `scrollspy` guide: `scroll-target-group` and
 * `:target-current` where supported, with `aria-current` synced when scrolling ends, and an
 * IntersectionObserver elsewhere.
 *
 * The host spans the Work panel, so the sticky box stops at the panel's end instead of sliding over
 * the footer. The box sits on the right, below the hero's cross-section, so the layer text keeps
 * the page's left edge. Only the box takes pointer events; the text beside it stays selectable.
 */
@Component({
  selector: 'app-layer-gauge',
  host: { class: 'pointer-events-none absolute inset-0 z-10 max-lg:hidden' },
  template: `
    <div class="sticky top-8 mx-auto mt-8 max-w-page px-8">
      <nav [attr.aria-label]="cv.gaugeLabel">
        <ol role="list">
          @for (layer of cv.layers; track layer.id) {
            <li>
              <a
                [href]="'#' + layer.id"
                [attr.aria-current]="current() === layer.id ? 'true' : null"
                [class.target-current]="fallback() && current() === layer.id"
                >{{ layer.name }}</a
              >
            </li>
          }
        </ol>
      </nav>
    </div>
  `,
  styles: `
    nav {
      scroll-target-group: auto;
    }

    ol {
      inline-size: 11rem;
      margin-inline-start: auto;
      padding-block: 0.6rem;
      border: 2px solid var(--color-ink);
      border-radius: 0.5rem;
      background: var(--color-surface);
      font-size: 0.95rem;
      pointer-events: auto;
    }

    a {
      display: block;
      padding: 0.3rem 0.9rem;
      border-inline-start: 4px solid transparent;
      color: var(--color-ink-soft);
      text-decoration: none;
    }

    /* :is() keeps the rule valid in browsers that do not know :target-current. */
    a:is(:target-current, .target-current) {
      border-inline-start-color: var(--color-marker);
      color: var(--color-ink);
      font-weight: 700;
    }
  `,
})
export class LayerGauge {
  protected readonly cv = inject(CV);
  protected readonly current = signal<LayerId | null>(null);
  /** True where the browser cannot mark the current link itself. */
  protected readonly fallback = signal(false);

  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => this.track());
  }

  private track(): void {
    if (CSS.supports('scroll-target-group', 'auto')) {
      const sync = () => {
        const link = this.element.querySelector<HTMLAnchorElement>('a:target-current');
        this.current.set(link ? (link.hash.slice(1) as LayerId) : null);
      };
      // After an instant jump, Chrome fires scrollend before it updates :target-current, which
      // happens in the next rendering step. Read it once that step is done.
      const syncAfterRendering = () => requestAnimationFrame(() => setTimeout(sync));
      syncAfterRendering();
      this.document.addEventListener('scrollend', syncAfterRendering);
      this.destroyRef.onDestroy(() =>
        this.document.removeEventListener('scrollend', syncAfterRendering),
      );
      return;
    }
    this.fallback.set(true);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.current.set(entry.target.id as LayerId);
          }
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const layer of this.cv.layers) {
      const section = this.document.getElementById(layer.id);
      if (section) {
        observer.observe(section);
      }
    }
    this.destroyRef.onDestroy(() => observer.disconnect());
  }
}
