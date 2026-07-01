import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <app-header></app-header>
    <main class="min-h-screen bg-fb-secondary pt-14">
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent {}
