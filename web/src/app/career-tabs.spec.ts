import { TestBed } from '@angular/core/testing';
import { CareerTabs } from './career-tabs';

describe('CareerTabs', () => {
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
});
