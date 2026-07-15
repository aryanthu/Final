import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  readonly links = [
    { path: '/', label: 'Home' },
    { path: '/subscriptions', label: 'My Subscriptions' },
    { path: '/add', label: 'Add Subscription' },
    { path: '/statistics', label: 'Statistics' },
    { path: '/about', label: 'About' },
  ];
}
