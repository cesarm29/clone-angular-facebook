import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Post } from '../models/post';
import { PostCardComponent } from '../components/post-card.component';
import { AlertComponent } from '../components/alert.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, PostCardComponent, AlertComponent],
  template: `
    <div class="max-w-2xl mx-auto px-4 py-6">
      <div class="bg-white rounded-lg shadow p-4 mb-6">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-full bg-fb-primary text-white flex items-center justify-center font-bold">{{userInitial}}</div>
          <p class="text-fb-text font-semibold">What's on your mind, {{userName}}?</p>
        </div>
        <textarea [(ngModel)]="newPostContent" placeholder="Write something..." class="w-full bg-fb-secondary rounded-lg p-3 text-sm outline-none resize-none min-h-[80px]"></textarea>
        <input [(ngModel)]="newPostImageUrl" placeholder="Image URL (optional)" class="w-full bg-fb-secondary rounded-lg p-3 text-sm outline-none mt-2">
        <div class="flex justify-end mt-3">
          <button (click)="createPost()" class="bg-fb-primary text-white px-6 py-2 rounded-lg font-semibold text-sm hover:bg-fb-dark transition-colors">Post</button>
        </div>
      </div>
      @for (post of posts; track post.id) {
        <app-post-card [post]="post"></app-post-card>
      }
      @if (posts.length === 0) {
        <div class="text-center text-fb-gray py-10">
          <p class="text-lg">No posts yet. Add friends to see their posts!</p>
        </div>
      }
    </div>
    <app-alert [message]="alertMessage" [type]="alertType"></app-alert>
  `
})
export class HomeComponent implements OnInit {
  private api = inject(ApiService);
  posts: Post[] = [];
  newPostContent = '';
  newPostImageUrl = '';
  alertMessage = '';
  alertType: 'success' | 'error' | 'info' = 'info';
  userName = '';
  userInitial = 'U';

  ngOnInit() {
    const storedName = localStorage.getItem('userName');
    if (storedName) {
      this.userName = storedName;
      this.userInitial = storedName.charAt(0).toUpperCase();
    }
    this.loadFeed();
  }

  loadFeed() {
    this.api.getFeed().subscribe({
      next: (posts) => this.posts = posts,
      error: () => {}
    });
  }

  createPost() {
    if (!this.newPostContent.trim()) return;
    this.api.createPost(this.newPostContent, this.newPostImageUrl || undefined).subscribe({
      next: (post) => {
        this.posts.unshift(post);
        this.newPostContent = '';
        this.newPostImageUrl = '';
      },
      error: (err) => {
        this.alertMessage = err.error?.error || 'Failed to create post';
        this.alertType = 'error';
      }
    });
  }
}
