import { Component, inject } from '@angular/core';
import { CV } from './cv/cv';

@Component({
  selector: 'app-site-footer',
  template: `
    <footer class="bg-deep pt-28 pb-16 text-on-dark max-sm:pt-20">
      <div class="mx-auto max-w-page px-8 max-sm:px-5">
        <h2 class="text-footer font-stretch-75%">{{ cv.footer.heading }}</h2>
        <p class="mt-6 max-w-measure text-thesis max-sm:text-[1.25rem]">{{ cv.footer.thesis }}</p>
        <ul class="mt-9 flex flex-wrap gap-3" role="list">
          <li><a class="link-button" rel="me" [href]="cv.links.linkedIn">LinkedIn</a></li>
          <li><a class="link-button" rel="me" [href]="cv.links.gitHub">GitHub</a></li>
        </ul>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly cv = inject(CV);
}
