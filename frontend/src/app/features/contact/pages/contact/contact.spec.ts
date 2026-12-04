import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { CALLBACK_API_ENABLED, Contact } from './contact';

describe('Contact', () => {
  async function showContact(enableApi: boolean, url = '/contact'): Promise<RouterTestingHarness> {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'contact', component: Contact }]),
        provideHttpClient(), provideHttpClientTesting(),
        { provide: CALLBACK_API_ENABLED, useValue: enableApi },
      ],
    });
    return RouterTestingHarness.create(url);
  }

  function input(harness: RouterTestingHarness, id: string, value: string): void {
    const element = harness.routeNativeElement?.querySelector<HTMLInputElement | HTMLTextAreaElement>('#' + id);
    if (!element) throw new Error('Missing test form control ' + id);
    element.value = value;
    element.dispatchEvent(new Event('input', { bubbles: true }));
  }

  async function selectReason(harness: RouterTestingHarness, value: string): Promise<void> {
    const select = harness.routeNativeElement?.querySelector<HTMLSelectElement>('#enquiry-reason');
    if (!select) throw new Error('Missing reason select');
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    await harness.fixture.whenStable();
  }

  function fill(harness: RouterTestingHarness): void {
    input(harness, 'enquiry-name', 'Local Test');
    input(harness, 'enquiry-email', 'test@example.org');
    input(harness, 'enquiry-message', 'Test inquiry only');
    harness.routeNativeElement?.querySelector<HTMLInputElement>('[type="checkbox"]')?.click();
  }

  function submit(harness: RouterTestingHarness): void {
    harness.routeNativeElement?.querySelector('form')?.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    harness.detectChanges();
  }

  it('shows matching fields, validates input and prepares a WhatsApp draft without sending it', async () => {
    const harness = await showContact(false);
    expect(harness.routeNativeElement?.querySelector('form')).toBeNull();
    await selectReason(harness, 'project');
    expect(harness.routeNativeElement?.querySelector('#enquiry-related')).toBeTruthy();
    expect(harness.routeNativeElement?.querySelector('#enquiry-phone')).toBeNull();
    submit(harness);
    expect(harness.routeNativeElement?.textContent).toContain('Enter a valid email address.');
    fill(harness);
    submit(harness);
    const link = harness.routeNativeElement?.querySelector<HTMLAnchorElement>('a[href^="https://wa.me/"]');
    expect(link?.textContent).toBe('Open WhatsApp');
    expect(new URL(link?.href ?? '').searchParams.get('text')).toContain('Test inquiry only');
    TestBed.inject(HttpTestingController).verify();
  });

  it('sends callbacks through the established API contract when enabled and waits for confirmation', async () => {
    const harness = await showContact(true, '/contact?reason=callback');
    fill(harness);
    input(harness, 'enquiry-phone', '+264 81 555 0123');
    input(harness, 'enquiry-time', 'Morning');
    submit(harness);
    const http = TestBed.inject(HttpTestingController);
    const request = http.expectOne('/api/v1/enquiries/callback');
    expect(request.request.method).toBe('POST');
    expect(request.request.body.contact).toMatchObject({ phone: '+264 81 555 0123', bestTime: 'Morning', consent: true });
    expect(harness.routeNativeElement?.querySelector('form')?.getAttribute('aria-busy')).toBe('true');
    request.flush({ enquiryId: 'local-test' });
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('Your request was received.');
    http.verify();
  });

  it('retains the message and provides the working fallback if callback delivery fails', async () => {
    const harness = await showContact(true, '/contact?reason=callback');
    fill(harness);
    input(harness, 'enquiry-phone', '+264 81 555 0123');
    input(harness, 'enquiry-time', 'Morning');
    submit(harness);
    const http = TestBed.inject(HttpTestingController);
    http.expectOne('/api/v1/enquiries/callback').flush({}, { status: 503, statusText: 'Unavailable' });
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('could not be saved');
    expect(harness.routeNativeElement?.querySelector('a[href^="https://wa.me/"]')).toBeTruthy();
    expect(harness.routeNativeElement?.querySelector<HTMLTextAreaElement>('textarea')?.value).toBe('Test inquiry only');
    http.verify();
  });
});
