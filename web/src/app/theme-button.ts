import { Component, DestroyRef, DOCUMENT, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CV } from './cv/cv';

const storageKey = 'color-scheme';

/**
 * A slider that shows only the theme it switches to: while the light theme is on screen, the knob
 * is on the left and a moon on the right; while the dark one is, the knob is on the right and a
 * sun on the left. The name ("Switch to dark mode") is visually hidden text. styles.css sets the
 * icon, `--knob`, and the visible name from the meta tag and the system setting, so all three are
 * right before scripts run. Switching follows the two-state model of the Modern Web Guidance
 * `dark-mode-toggle` guide: a choice that matches the system setting is not stored, so the page
 * follows the system again. The inline script in index.html applies a stored choice.
 */
@Component({
  selector: 'app-theme-button',
  template: `
    <button type="button" (click)="switchTheme()">
      <span class="to-dark sr-only">{{ text.toDark }}</span>
      <span class="to-light sr-only">{{ text.toLight }}</span>
    </button>
  `,
  styles: `
    button {
      --inset: 3px;
      --knob-size: 1.625rem;
      --knob-space: calc(var(--knob-size) + var(--inset));
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      inline-size: 4.5rem;
      block-size: 2.25rem;
      padding-inline: calc((1 - var(--knob, 0)) * var(--knob-space))
        calc(var(--knob, 0) * var(--knob-space));
      border: 2px solid var(--color-ink);
      border-radius: 0.375rem;
      background: var(--color-ink);
      color: var(--color-surface);
      cursor: pointer;
    }

    /* The knob. */
    button::before {
      content: '';
      position: absolute;
      inset-block: var(--inset);
      inset-inline-start: calc(
        var(--inset) + var(--knob, 0) * (100% - var(--knob-size) - 2 * var(--inset))
      );
      inline-size: var(--knob-size);
      border-radius: 0.25rem;
      background: var(--color-surface);
    }

    /* The icon of the theme to switch to, drawn in the text colour (Modern Web Guidance icons). */
    button::after {
      content: '';
      flex: none;
      inline-size: 1.25rem;
      block-size: 1.25rem;
      background-color: currentColor;
      mask: var(--theme-icon) no-repeat center / contain;
      pointer-events: none;
      forced-color-adjust: none;
    }

    @media (prefers-reduced-motion: no-preference) {
      button::before {
        transition: inset-inline-start 180ms ease-out;
      }
    }

    @media (forced-colors: active) {
      button::before {
        forced-color-adjust: none;
        background: ButtonText;
      }
    }
  `,
})
export class ThemeButton {
  protected readonly text = inject(CV).themeButton;
  private readonly document = inject(DOCUMENT);

  constructor() {
    const window = this.document.defaultView;
    if (!isPlatformBrowser(inject(PLATFORM_ID)) || !window) {
      return;
    }
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey) {
        this.show(event.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('storage', onStorage));
  }

  /** Shows the opposite of the theme on screen, and stores it if it differs from the system. */
  protected switchTheme(): void {
    const window = this.document.defaultView;
    const meta = this.meta();
    if (!window || !meta) {
      return;
    }
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const darkOnScreen = meta.content === 'dark' || (meta.content !== 'light' && systemDark);
    const target = darkOnScreen ? 'light' : 'dark';
    const choice = target === (systemDark ? 'dark' : 'light') ? null : target;
    try {
      if (choice) {
        window.localStorage.setItem(storageKey, choice);
      } else {
        window.localStorage.removeItem(storageKey);
      }
    } catch {
      // Storage can be blocked. The theme still changes on this page.
    }
    this.show(choice);
  }

  private show(choice: string | null): void {
    const meta = this.meta();
    if (meta) {
      meta.content = choice === 'light' || choice === 'dark' ? choice : 'light dark';
    }
  }

  private meta(): HTMLMetaElement | null {
    return this.document.querySelector('meta[name="color-scheme"]');
  }
}
