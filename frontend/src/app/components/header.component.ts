import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <header class="fixed top-0 left-0 right-0 z-50 bg-white shadow-md h-14 flex items-center px-4">
      <div class="max-w-6xl w-full mx-auto flex items-center justify-between">
        <div class="flex items-center gap-2">
          <a routerLink="/home" class="text-fb-primary text-2xl font-bold">FB</a>
          <div class="hidden sm:block relative">
            <input [(ngModel)]="searchQuery" (keyup.enter)="search()" placeholder="Search Facebook" class="bg-fb-secondary rounded-full py-2 px-4 pl-10 text-sm w-48 lg:w-64 outline-none">
            <svg class="absolute left-3 top-2.5 h-4 w-4 text-fb-gray" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </div>
        </div>
        <nav class="hidden md:flex items-center gap-1">
          <a routerLink="/home" class="px-6 py-1 text-fb-gray hover:bg-fb-secondary rounded-md transition-colors">
            <svg class="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          </a>
          <a routerLink="/friends" class="px-6 py-1 text-fb-gray hover:bg-fb-secondary rounded-md transition-colors">
            <svg class="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
          </a>
          <a routerLink="/profile/{{userId}}" class="px-6 py-1 text-fb-gray hover:bg-fb-secondary rounded-md transition-colors">
            <svg class="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
          </a>
          <button class="px-6 py-1 text-fb-gray hover:bg-fb-secondary rounded-md transition-colors relative">
            <svg class="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
          </button>
        </nav>
        <div class="flex items-center gap-2">
          <button (click)="logout()" class="text-fb-gray hover:text-red-500 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          </button>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {
  private api = inject(ApiService);
  private router = inject(Router);
  searchQuery = '';
  userId = Number(localStorage.getItem('userId'));

  search() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/friends'], { queryParams: { q: this.searchQuery } });
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    this.router.navigate(['/']);
  }
}
