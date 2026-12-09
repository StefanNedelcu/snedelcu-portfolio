import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the name as the page heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Ștefan Nedelcu');
  });

  it('shows the Work tab before following a cross-section link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLElement>('#tab-education')!.click();
    await fixture.whenStable();
    const link = element.querySelector<HTMLAnchorElement>('a[href="#services"]')!;
    link.addEventListener('click', (event) => event.preventDefault());

    link.click();

    // Checked synchronously: the panel must be visible when the browser follows the link.
    expect(element.querySelector('#work')!.hasAttribute('hidden')).toBe(false);
  });
});
