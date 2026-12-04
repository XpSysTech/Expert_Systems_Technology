import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Company } from './company';

describe('Company', () => {
  it('presents the company and exposes the explanation for each engineering step', async () => {
    TestBed.configureTestingModule({ imports: [Company], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Company);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('h1')).toHaveLength(1);
    expect(element.querySelector('#mission')?.textContent).toBe('Make complex information easier to use');
    expect(element.querySelector('#philosophy')?.textContent).toBe('Understand the problem before building');
    expect(element.querySelectorAll('app-system-flow button')).toHaveLength(6);
    const measure = Array.from(element.querySelectorAll('app-system-flow button')).find((button) =>
      button.textContent?.trim() === 'Measure');
    expect(measure).toBeTruthy();
    measure?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await fixture.whenStable();
    expect(measure?.getAttribute('aria-pressed')).toBe('true');
    expect(element.textContent).toContain('Compare the result');
  });
});
