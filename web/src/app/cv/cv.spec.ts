import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { CV } from './cv';
import { cvRo } from './cv.ro';

function allText(value: unknown): string[] {
  if (typeof value === 'string') {
    return [value];
  }
  return value && typeof value === 'object' ? Object.values(value).flatMap(allText) : [];
}

describe('CV', () => {
  it('is the Romanian text in the Romanian build', () => {
    TestBed.configureTestingModule({ providers: [{ provide: LOCALE_ID, useValue: 'ro' }] });

    expect(TestBed.inject(CV)).toBe(cvRo);
  });

  it('writes Romanian with comma-below letters, never the cedilla forms', () => {
    const cedilla = allText(cvRo).filter((text) => /[\u015E\u015F\u0162\u0163]/.test(text));

    expect(cedilla).toEqual([]);
  });
});
