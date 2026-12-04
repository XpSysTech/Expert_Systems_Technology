import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  it('renders the catalog’s featured projects and measured data without inventing publications', async () => {
    TestBed.configureTestingModule({ imports: [Home], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('h1')).toHaveLength(1);
    expect(page.textContent).toContain('Help Me Namibia');
    expect(page.textContent).toContain('What ships in the Angular package?');
    expect(page.querySelector('xpsys-chart')).not.toBeNull();
    expect(page.querySelector('#home-insights')).toBeNull();
  });
});
