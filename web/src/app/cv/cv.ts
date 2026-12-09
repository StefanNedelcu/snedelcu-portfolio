import { InjectionToken } from '@angular/core';
import { cvEn } from './cv.en';

export type TabId = 'work' | 'education' | 'teaching';
export type LayerId = 'browser' | 'full-stack' | 'services' | 'platform';

/** Months as `YYYY-MM` or years as `YYYY`. A period without `to` is current. */
export interface Period {
  from: string;
  to?: string;
}

export interface Entry {
  title: string;
  period: Period;
  /** Shown before the dates, such as the school of an education entry. */
  place?: string;
  body?: string;
  tools?: string;
}

/** A stretch of the career in the Work tab. Its dates come from its entries. */
export interface Layer {
  id: LayerId;
  name: string;
  place: string;
  thesis: string;
  entries: Entry[];
}

export interface TabContent {
  thesis: string;
  entries: Entry[];
}

/** Everything the page says in one language. */
export interface Cv {
  dates: {
    /** BCP 47 locale for month names. */
    locale: string;
    month: 'short' | 'long';
    /** Ends a current period, as in "2025–now". */
    now: string;
  };
  name: string;
  role: string;
  story: string;
  portraitAlt: string;
  links: { linkedIn: string; gitHub: string };
  built: { note: string; linkLabel: string; linkHref: string };
  /** Visually hidden names of the theme slider: the theme it switches to. */
  themeButton: { toDark: string; toLight: string };
  crossSectionCaption: string;
  /** Accessible name of the Work tab's layer navigation. */
  gaugeLabel: string;
  tabs: { label: string; work: string; education: string; teaching: string };
  layers: Layer[];
  education: TabContent;
  teaching: TabContent;
  footer: { heading: string; thesis: string };
}

export const CV = new InjectionToken<Cv>('CV', { providedIn: 'root', factory: () => cvEn });
