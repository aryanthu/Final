import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SubscriptionService } from '../../services/subscription.service';

@Component({
  selector: 'app-my-subscriptions',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './my-subscriptions.component.html',
  styleUrl: './my-subscriptions.component.css',
})
export class MySubscriptionsComponent {
  private readonly subs = inject(SubscriptionService);

  readonly query = signal('');
  readonly total = this.subs.totalMonthlySpending;

  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    const all = this.subs.subscriptions();
    if (!q) return all;
    return all.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q),
    );
  });

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  remove(id: string): void {
    this.subs.remove(id);
  }
}
