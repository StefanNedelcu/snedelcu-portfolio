import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { CareerTabs } from './career-tabs';
import { CV } from './cv/cv';
import { Hero } from './hero';
import { SiteFooter } from './site-footer';

@Component({
  selector: 'app-root',
  imports: [CareerTabs, Hero, SiteFooter],
  template: `
    <div class="scroll-progress" aria-hidden="true"></div>
    <app-hero />
    <main>
      <app-career-tabs />
    </main>
    <app-site-footer />
  `,
})
export class App {
  constructor() {
    // Written into each language's prerendered page.
    inject(Meta).updateTag({ name: 'description', content: inject(CV).description });
  }
}
