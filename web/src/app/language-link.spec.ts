import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CareerTabState } from './cv/career-tab-state';
import { LanguageLink } from './language-link';

describe('LanguageLink', () => {
  async function render() {
    const fixture = TestBed.createComponent(LanguageLink);
    await fixture.whenStable();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a')!;
    return { fixture, link };
  }

  it('links to the Romanian page, named by its code and the language', async () => {
    const { link } = await render();

    expect(link.getAttribute('href')).toBe('/ro/');
    expect(link.getAttribute('hreflang')).toBe('ro');
    expect(link.getAttribute('lang')).toBe('ro');
    expect(link.textContent).toBe('RO');
    expect(link.getAttribute('aria-label')).toBe('RO, Română');
  });

  it('links to the English page from the Romanian one', async () => {
    TestBed.configureTestingModule({ providers: [{ provide: LOCALE_ID, useValue: 'ro' }] });
    const { link } = await render();

    expect(link.getAttribute('href')).toBe('/');
    expect(link.getAttribute('aria-label')).toBe('EN, English');
  });

  it('keeps the Education or Teaching tab, and opens the Work tab at the top', async () => {
    const { fixture, link } = await render();
    const tabs = TestBed.inject(CareerTabState);

    tabs.showNow('teaching');
    await fixture.whenStable();
    expect(link.getAttribute('href')).toBe('/ro/#teaching');

    tabs.showNow('work');
    await fixture.whenStable();
    expect(link.getAttribute('href')).toBe('/ro/');
  });
});
