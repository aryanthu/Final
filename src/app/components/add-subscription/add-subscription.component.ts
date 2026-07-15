import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SubscriptionService } from '../../services/subscription.service';
import { CATEGORIES } from '../../models/subscription';

const KNOWN_SERVICES = [
  'Netflix',
  'Spotify',
  'Amazon Prime',
  'Disney+',
  'YouTube Premium',
  'Apple Music',
  'iCloud+',
  'Google One',
  'Notion',
  'Adobe Creative Cloud',
  'PlayStation Plus',
  'Xbox Game Pass',
];

@Component({
  selector: 'app-add-subscription',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-subscription.component.html',
  styleUrl: './add-subscription.component.css',
})
export class AddSubscriptionComponent {
  private readonly fb = inject(FormBuilder);
  private readonly subs = inject(SubscriptionService);
  private readonly router = inject(Router);

  readonly categories = CATEGORIES;
  readonly knownServices = KNOWN_SERVICES;
  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(40)]],
    cost: [null as number | null, [Validators.required, Validators.min(0.01)]],
    renewalDate: ['', Validators.required],
    category: ['Streaming', Validators.required],
  });

  quickFill(name: string): void {
    this.form.patchValue({ name });
  }

  submit(): void {
    this.submitted.set(true);
    if (this.form.invalid) return;

    const { name, cost, renewalDate, category } = this.form.getRawValue();
    this.subs.add({
      name: name.trim(),
      cost: Number(cost),
      renewalDate,
      category: category as (typeof CATEGORIES)[number],
    });

    this.router.navigate(['/subscriptions']);
  }
}
