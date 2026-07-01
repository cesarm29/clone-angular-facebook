import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { AlertComponent } from '../components/alert.component';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink, AlertComponent],
  template: `
    <div class="min-h-screen bg-fb-secondary flex items-center justify-center px-4">
      <div class="max-w-md w-full">
        <div class="text-center mb-8">
          <h1 class="text-5xl font-bold text-fb-primary mb-2">facebook</h1>
          <p class="text-xl text-fb-text">Create a new account</p>
        </div>
        <div class="bg-white rounded-lg shadow-lg p-6">
          <form (ngSubmit)="register()" class="space-y-4">
            <input [(ngModel)]="name" name="name" type="text" placeholder="Full name" required class="w-full px-4 py-3 border border-fb-gray-light rounded-lg text-base outline-none focus:border-fb-primary transition-colors">
            <input [(ngModel)]="email" name="email" type="email" placeholder="Email address" required class="w-full px-4 py-3 border border-fb-gray-light rounded-lg text-base outline-none focus:border-fb-primary transition-colors">
            <input [(ngModel)]="password" name="password" type="password" placeholder="New password" required class="w-full px-4 py-3 border border-fb-gray-light rounded-lg text-base outline-none focus:border-fb-primary transition-colors">
            <button type="submit" class="w-full bg-green-500 text-white py-3 rounded-lg font-bold text-xl hover:bg-green-600 transition-colors">Sign Up</button>
          </form>
          <div class="text-center mt-4">
            <a routerLink="/" class="text-fb-primary text-sm hover:underline">Already have an account? Log in</a>
          </div>
        </div>
      </div>
    </div>
    <app-alert [message]="alertMessage" [type]="alertType"></app-alert>
  `
})
export class RegisterComponent {
  private api = inject(ApiService);
  private router = inject(Router);
  name = '';
  email = '';
  password = '';
  alertMessage = '';
  alertType: 'success' | 'error' | 'info' = 'info';

  register() {
    if (!this.name || !this.email || !this.password) return;
    this.api.register(this.name, this.email, this.password).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('userId', String(res.user.id));
        this.router.navigate(['/home']);
      },
      error: (err) => {
        this.alertMessage = err.error?.error || 'Registration failed';
        this.alertType = 'error';
      }
    });
  }
}
