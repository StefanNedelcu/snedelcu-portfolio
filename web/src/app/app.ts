import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <main class="mx-auto max-w-page px-8 pt-24 pb-16 max-sm:px-5 max-sm:pt-16">
      <h1 class="text-hero font-stretch-125%">Ștefan Nedelcu</h1>
      <p class="mt-6 max-w-measure text-role">
        Software engineer at Microsoft, on the Azure Storage API.
      </p>
      <p class="mt-4 max-w-measure text-ink-soft">
        I'm building this site in the open with GitHub Copilot, and hosting it on Azure. You can
        follow the work in its
        <a class="text-ink underline" href="https://github.com/StefanNedelcu/snedelcu-portfolio"
          >source code on GitHub</a
        >.
      </p>
    </main>
  `,
})
export class App {}
