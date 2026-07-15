export type Category =
  | 'Streaming'
  | 'Music'
  | 'Software'
  | 'Gaming'
  | 'Cloud Storage'
  | 'News'
  | 'Fitness'
  | 'Other';

export const CATEGORIES: Category[] = [
  'Streaming',
  'Music',
  'Software',
  'Gaming',
  'Cloud Storage',
  'News',
  'Fitness',
  'Other',
];

export interface Subscription {
  id: string;
  name: string;
  cost: number; // monthly cost
  renewalDate: string; // ISO date (yyyy-mm-dd) of next renewal
  category: Category;
}
