import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Sitemap } from './sitemap';

describe('Sitemap', () => {
  it('lists the current project workspaces and legal destinations', async () => {
    TestBed.configureTestingModule({ imports: [Sitemap], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Sitemap);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('h1')).toHaveLength(1);
    expect(element.querySelector('a[href="/projects/help-me-namibia"]')).toBeTruthy();
    expect(element.querySelector('a[href="/projects/xpsys-component-library"]')).toBeTruthy();
    expect(element.querySelector('a[href="/legal/privacy"]')).toBeTruthy();
  });
});
