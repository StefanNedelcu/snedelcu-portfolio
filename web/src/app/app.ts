import { Component } from '@angular/core';
import { CareerTabs } from './career-tabs';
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
export class App {}
