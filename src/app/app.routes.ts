import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { MySubscriptionsComponent } from './components/my-subscriptions/my-subscriptions.component';
import { AddSubscriptionComponent } from './components/add-subscription/add-subscription.component';
import { StatisticsComponent } from './components/statistics/statistics.component';
import { AboutComponent } from './components/about/about.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Ledger — Home' },
  {
    path: 'subscriptions',
    component: MySubscriptionsComponent,
    title: 'Ledger — My Subscriptions',
  },
  {
    path: 'add',
    component: AddSubscriptionComponent,
    title: 'Ledger — Add Subscription',
  },
  {
    path: 'statistics',
    component: StatisticsComponent,
    title: 'Ledger — Statistics',
  },
  { path: 'about', component: AboutComponent, title: 'Ledger — About' },
  { path: '**', redirectTo: '' },
];
