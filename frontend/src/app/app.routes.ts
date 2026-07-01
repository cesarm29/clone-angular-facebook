import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/login.component').then(c => c.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/register.component').then(c => c.RegisterComponent) },
  { path: 'home', loadComponent: () => import('./pages/home.component').then(c => c.HomeComponent) },
  { path: 'profile/:id', loadComponent: () => import('./pages/profile.component').then(c => c.ProfileComponent) },
  { path: 'friends', loadComponent: () => import('./pages/friends.component').then(c => c.FriendsComponent) },
];
