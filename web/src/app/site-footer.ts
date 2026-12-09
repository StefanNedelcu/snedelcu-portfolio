import { Component, inject } from '@angular/core';
import { build, repository } from './build-info';
import { CV } from './cv/cv';
import { formatDay } from './cv/period';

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
        <div class="mt-20 grid max-w-measure gap-3 text-[0.95rem] text-on-dark-soft max-sm:mt-16">
          <p>
            {{ cv.built.note }}
            <a class="text-on-dark underline" [href]="cv.built.linkHref">{{
              cv.built.linkLabel
            }}</a>
          </p>
          @if (version) {
            <p>
              {{ cv.footer.colophon.version }}
              <a class="text-on-dark underline" [href]="version.href">{{ version.label }}</a>,
              {{ version.date }}.
            </p>
          }
          <p>{{ cv.footer.colophon.privacy }}</p>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooter {
  protected readonly cv = inject(CV);
  /** The commit the page was built from, linked to its changes. Absent in development. */
  protected readonly version = build.commit
    ? {
        label: build.commit.slice(0, 7),
        href: `${repository}/commit/${build.commit}`,
        date: formatDay(build.date, this.cv.dates),
      }
    : null;
}
