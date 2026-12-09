import { Component, computed, inject } from '@angular/core';
import { CareerTabState } from './cv/career-tab-state';
import { CV } from './cv/cv';

/**
 * The language slider: a link to this page in the other language, shown as that language's code.
 * Like the theme slider, the knob marks what is on screen: on the left on the English page, with
 * "RO" on the right, and on the right on the Romanian page, with "EN" on the left. The link keeps
 * the Education or Teaching tab as the URL hash; from the Work tab it opens the other page at the
 * top, where this link is.
 */
@Component({
  selector: 'app-language-link',
  host: { '[style.--knob]': 'knob' },
  template: `
    <a
      class="slider"
      [href]="href()"
      [attr.hreflang]="language.lang"
      [attr.lang]="language.lang"
      [attr.aria-label]="label"
      >{{ language.code }}</a
    >
  `,
  styles: `
    a {
      font-size: 0.95rem;
      font-weight: 700;
      line-height: 1;
      text-decoration: none;
    }
  `,
})
export class LanguageLink {
  protected readonly language = inject(CV).otherLanguage;
  /** "RO, Română": the visible code, then the language's name. */
  protected readonly label = `${this.language.code}, ${this.language.name}`;
  protected readonly knob = this.language.lang === 'en' ? 1 : 0;
  private readonly tab = inject(CareerTabState).selected;
  protected readonly href = computed(() => {
    const tab = this.tab();
    return this.language.path + (tab === 'work' ? '' : `#${tab}`);
  });
}
