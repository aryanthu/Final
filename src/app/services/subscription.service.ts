import { Injectable, computed, signal } from '@angular/core';
import { Subscription } from '../models/subscription';

const STORAGE_KEY = 'ledger.subscriptions.v1';

function addDays(date: Date, days: number): string {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function seedData(): Subscription[] {
  const today = new Date();
  return [
    {
      id: crypto.randomUUID(),
      name: 'Netflix',
      cost: 15.49,
      renewalDate: addDays(today, 4),
      category: 'Streaming',
    },
    {
      id: crypto.randomUUID(),
      name: 'Spotify',
      cost: 11.99,
      renewalDate: addDays(today, 9),
      category: 'Music',
    },
    {
      id: crypto.randomUUID(),
      name: 'Amazon Prime',
      cost: 14.98,
      renewalDate: addDays(today, 21),
      category: 'Streaming',
    },
    {
      id: crypto.randomUUID(),
      name: 'iCloud+',
      cost: 2.99,
      renewalDate: addDays(today, 2),
      category: 'Cloud Storage',
    },
    {
      id: crypto.randomUUID(),
      name: 'Notion',
      cost: 8.0,
      renewalDate: addDays(today, 30),
      category: 'Software',
    },
  ];
}

@Injectable({ providedIn: 'root' })
export class SubscriptionService {
  private readonly _subscriptions = signal<Subscription[]>(this.load());

  readonly subscriptions = this._subscriptions.asReadonly();

  readonly totalMonthlySpending = computed(() =>
    this._subscriptions().reduce((sum, s) => sum + s.cost, 0),
  );

  readonly categoryBreakdown = computed(() => {
    const totals = new Map<string, number>();
    for (const s of this._subscriptions()) {
      totals.set(s.category, (totals.get(s.category) ?? 0) + s.cost);
    }
    return [...totals.entries()]
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total);
  });

  /** Renewals happening within the next 14 days, soonest first. */
  readonly upcomingRenewals = computed(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return this._subscriptions()
      .map((s) => ({
        ...s,
        daysUntil: Math.round(
          (new Date(s.renewalDate).getTime() - now.getTime()) / 86_400_000,
        ),
      }))
      .filter((s) => s.daysUntil >= 0 && s.daysUntil <= 14)
      .sort((a, b) => a.daysUntil - b.daysUntil);
  });

  add(subscription: Omit<Subscription, 'id'>): void {
    const next: Subscription = { ...subscription, id: crypto.randomUUID() };
    this._subscriptions.update((list) => [...list, next]);
    this.persist();
  }

  remove(id: string): void {
    this._subscriptions.update((list) => list.filter((s) => s.id !== id));
    this.persist();
  }

  private load(): Subscription[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Subscription[];
    } catch {
      /* fall through to seed data */
    }
    const seeded = seedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this._subscriptions()));
  }
}
