import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SubscriptionService } from '../../services/subscription.service';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.css',
})
export class StatisticsComponent {
  private readonly subs = inject(SubscriptionService);

  readonly total = this.subs.totalMonthlySpending;
  readonly breakdown = this.subs.categoryBreakdown;
  readonly upcoming = this.subs.upcomingRenewals;
  readonly count = computed(() => this.subs.subscriptions().length);
  readonly average = computed(() =>
    this.count() === 0 ? 0 : this.total() / this.count(),
  );

  readonly mostExpensive = computed(() => {
    const list = this.subs.subscriptions();
    if (list.length === 0) return null;
    return list.reduce((a, b) => (b.cost > a.cost ? b : a));
  });

  barWidth(total: number): number {
    const max = this.breakdown()[0]?.total ?? 1;
    return Math.max(6, Math.round((total / max) * 100));
  }

  formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  }
}
