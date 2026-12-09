import { TestBed } from '@angular/core/testing';
import { CareerTabs } from './career-tabs';

describe('CareerTabs', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  async function render() {
    const fixture = TestBed.createComponent(CareerTabs);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    return {
      fixture,
      tab: (id: string) => element.querySelector<HTMLElement>(`#tab-${id}`)!,
      panel: (id: string) => element.querySelector<HTMLElement>(`#${id}`)!,
    };
  }

  it('renders every panel and shows only the Work panel', async () => {
    const { tab, panel } = await render();

    expect(tab('work').getAttribute('aria-selected')).toBe('true');
    expect(panel('work').hasAttribute('hidden')).toBe(false);
    expect(panel('education').getAttribute('hidden')).toBe('until-found');
    expect(panel('teaching').getAttribute('hidden')).toBe('until-found');
    expect(panel('teaching').textContent).toContain('Logiscool');
  });

  it('shows the panel of a clicked tab', async () => {
    const { fixture, tab, panel } = await render();

    tab('education').click();
    await fixture.whenStable();

    expect(tab('education').getAttribute('aria-selected')).toBe('true');
    expect(panel('education').hasAttribute('hidden')).toBe(false);
    expect(panel('work').getAttribute('hidden')).toBe('until-found');
  });

  it('selects the tab of a panel that find-in-page reveals', async () => {
    const { fixture, tab, panel } = await render();

    panel('teaching').dispatchEvent(new Event('beforematch', { bubbles: true }));
    await fixture.whenStable();

    expect(tab('teaching').getAttribute('aria-selected')).toBe('true');
    expect(panel('work').getAttribute('hidden')).toBe('until-found');
  });

  describe('cross-fade', () => {
    let reduceMotion: boolean;
    // Browsers run the update after capturing the old view, never inside change detection.
    const startViewTransition = vi.fn((update: () => void) => queueMicrotask(update));

    beforeEach(() => {
      reduceMotion = false;
      startViewTransition.mockClear();
      Object.defineProperty(document, 'startViewTransition', {
        configurable: true,
        value: startViewTransition,
      });
      Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: (media: string) => ({ media, matches: reduceMotion }),
      });
    });

    afterEach(() => {
      delete (document as Partial<Document>).startViewTransition;
    });

    it('cross-fades to the panel of a clicked tab', async () => {
      const { fixture, tab, panel } = await render();

      tab('education').click();
      await fixture.whenStable();

      expect(startViewTransition).toHaveBeenCalledOnce();
      expect(panel('education').hasAttribute('hidden')).toBe(false);
      expect(panel('work').getAttribute('hidden')).toBe('until-found');
    });

    it('switches panels at once when reduced motion is preferred', async () => {
      reduceMotion = true;
      const { fixture, tab, panel } = await render();

      tab('education').click();
      await fixture.whenStable();

      expect(startViewTransition).not.toHaveBeenCalled();
      expect(panel('education').hasAttribute('hidden')).toBe(false);
    });
  });

  it('marks the layer at the middle of the viewport where :target-current is missing', async () => {
    const observers: { callback: IntersectionObserverCallback; rootMargin?: string }[] = [];
    vi.spyOn(CSS, 'supports').mockReturnValue(false);
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
          observers.push({ callback, rootMargin: options?.rootMargin });
        }
        observe() {}
        disconnect() {}
      },
    );
    const { fixture, panel } = await render();
    const gauge = observers.find(({ rootMargin }) => rootMargin === '-50% 0px -50% 0px')!;

    const entry = { target: panel('services'), isIntersecting: true };
    gauge.callback([entry as unknown as IntersectionObserverEntry], {} as IntersectionObserver);
    await fixture.whenStable();

    const current = (fixture.nativeElement as HTMLElement).querySelectorAll('nav a[aria-current]');
    expect([...current].map((link) => link.textContent?.trim())).toEqual(['Services']);
    expect(current[0].getAttribute('aria-current')).toBe('true');
    expect(current[0].classList).toContain('target-current');
  });
});
