import { TestBed } from '@angular/core/testing';
import { ThemeButton } from './theme-button';

describe('ThemeButton', () => {
  let meta: HTMLMetaElement;
  let systemDark: boolean;

  beforeEach(() => {
    systemDark = false;
    localStorage.clear();
    meta = document.createElement('meta');
    meta.name = 'color-scheme';
    meta.content = 'light dark';
    document.head.append(meta);
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (media: string) => ({ media, matches: systemDark }),
    });
  });

  afterEach(() => {
    meta.remove();
    localStorage.clear();
  });

  async function render() {
    const fixture = TestBed.createComponent(ThemeButton);
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).querySelector('button')!;
  }

  it('stores dark when the system setting is light', async () => {
    const button = await render();

    button.click();

    expect(meta.content).toBe('dark');
    expect(localStorage.getItem('color-scheme')).toBe('dark');
  });

  it('follows the system setting again when switched back', async () => {
    const button = await render();

    button.click();
    button.click();

    expect(meta.content).toBe('light dark');
    expect(localStorage.getItem('color-scheme')).toBeNull();
  });

  it('switches from a stored choice that the system setting now matches', async () => {
    localStorage.setItem('color-scheme', 'dark');
    meta.content = 'dark';
    systemDark = true;
    const button = await render();

    button.click();

    expect(meta.content).toBe('light');
    expect(localStorage.getItem('color-scheme')).toBe('light');
  });
});
