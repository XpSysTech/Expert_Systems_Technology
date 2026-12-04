import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SiteHeader } from './site-header';

describe('SiteHeader', () => {
  it('links the original wordmark home and renders the five primary destinations in order', async () => {
    TestBed.configureTestingModule({ imports: [SiteHeader], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(SiteHeader);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('a.wordmark')?.getAttribute('href')).toBe('/');
    expect(element.querySelector('a.wordmark img')?.getAttribute('src')).toBe('/brand/Icon_version2_red_black.png');
    expect(Array.from(element.querySelectorAll('nav a'), (link) => link.textContent?.trim()))
      .toEqual(['Home', 'Insights', 'Projects', 'Company', 'Contact']);
  });
});
