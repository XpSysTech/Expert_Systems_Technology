import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, InjectionToken, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { XpsysAlertComponent, XpsysButtonComponent, XpsysNativeSelectComponent } from 'ui-angular';
import { catalog } from '../../../../content/public-catalog';

export const CALLBACK_API_ENABLED = new InjectionToken<boolean>('Store callback requests through the existing API', {
  providedIn: 'root', factory: () => false,
});

const reasons = [
  { value: 'general', label: 'General enquiry' },
  { value: 'project', label: 'Project enquiry' },
  { value: 'publication', label: 'Research or publication' },
  { value: 'collaboration', label: 'Technical collaboration' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'support', label: 'Existing customer support' },
  { value: 'callback', label: 'Request a callback' },
] as const;

const contactNumber = '264815732680';

@Component({
  imports: [ReactiveFormsModule, RouterLink, XpsysAlertComponent, XpsysButtonComponent, XpsysNativeSelectComponent],
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly route = inject(ActivatedRoute);
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private readonly callbackApi = inject(CALLBACK_API_ENABLED);
  protected readonly reasons = reasons;
  protected readonly reason = signal(this.route.snapshot.queryParamMap.get('reason') ?? '');
  protected readonly selectedReason = computed(() => reasons.find((item) => item.value === this.reason()));
  protected readonly projects = catalog.projects;
  protected readonly publications = catalog.publications;
  protected readonly pending = signal(false);
  protected readonly submitted = signal(false);
  protected readonly failure = signal('');
  protected readonly draft = signal('');
  protected readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(160), Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(254)]],
    related: [''],
    phone: ['', [Validators.maxLength(40)]],
    bestTime: ['', [Validators.maxLength(160)]],
    message: ['', [Validators.required, Validators.maxLength(2000), Validators.pattern(/\S/)]],
    consent: [false, Validators.requiredTrue],
  });

  constructor() {
    this.setCallbackValidators(this.reason() === 'callback');
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => this.clearFeedback());
  }

  protected selectReason(value: string): void {
    this.reason.set(value);
    this.form.controls.related.reset();
    this.setCallbackValidators(value === 'callback');
    this.clearFeedback();
  }

  protected submit(): void {
    const reason = this.selectedReason();
    if (this.pending() || this.submitted() || !reason) return;
    this.form.markAllAsTouched();

    if (this.form.invalid) {
      this.failure.set('Review the highlighted fields before continuing.');
      return;
    }

    const values = this.form.getRawValue();
    if (reason.value === 'callback' && this.callbackApi) {
      this.pending.set(true);
      this.failure.set('');
      this.http.post('/api/v1/enquiries/callback', {
        contact: {
          name: values.name.trim(), organisation: '', phone: values.phone.trim(),
          email: values.email.trim(), bestTime: values.bestTime.trim(), consent: values.consent,
        },
        request: { serviceInterest: reason.label, projectScope: values.message.trim() },
      }).pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.pending.set(false))).subscribe({
        next: () => this.submitted.set(true),
        error: () => {
          this.failure.set('The callback request could not be saved. Try again, or review the WhatsApp draft to send it directly.');
          this.prepareDraft(reason.label);
        },
      });
    } else {
      this.prepareDraft(reason.label);
    }
  }

  private clearFeedback(): void {
    this.submitted.set(false);
    this.failure.set('');
    this.draft.set('');
  }

  private setCallbackValidators(callback: boolean): void {
    const { phone, bestTime } = this.form.controls;
    phone.setValidators(callback ? [Validators.required, Validators.maxLength(40), Validators.pattern(/\d/)] : []);
    bestTime.setValidators(callback ? [Validators.required, Validators.maxLength(160), Validators.pattern(/\S/)] : []);
    phone.updateValueAndValidity({ emitEvent: false });
    bestTime.updateValueAndValidity({ emitEvent: false });
  }

  private prepareDraft(reason: string): void {
    const values = this.form.getRawValue();
    const related = this.projects.find((item) => item.id === values.related)?.name
      ?? this.publications.find((item) => item.id === values.related)?.title;
    const callback = this.reason() === 'callback';
    const lines = [
      reason,
      'Name: ' + values.name.trim(),
      'Email: ' + values.email.trim(),
      ...(related ? ['About: ' + related] : []),
      ...(callback ? ['Phone: ' + values.phone.trim(), 'Best time: ' + values.bestTime.trim()] : []),
      '',
      values.message.trim(),
    ];
    this.draft.set('https://wa.me/' + contactNumber + '?text=' + encodeURIComponent(lines.join('\n')));
  }
}
