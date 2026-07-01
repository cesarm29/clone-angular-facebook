import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { ApiService } from '../services/api.service';
import { User } from '../models/user';
import { Post } from '../models/post';
import { PostCardComponent } from '../components/post-card.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [DatePipe, PostCardComponent],
  template: `
    @if (user) {
      <div class="max-w-4xl mx-auto px-4 py-6">
        <div class="bg-white rounded-lg shadow overflow-hidden mb-6">
          @if (user.cover_photo) {
            <img [src]="user.cover_photo" class="w-full h-48 sm:h-64 object-cover">
          } @else {
            <div class="w-full h-48 sm:h-64 bg-gradient-to-r from-fb-primary to-blue-400"></div>
          }
          <div class="px-4 sm:px-8 pb-4">
            <div class="flex flex-col sm:flex-row items-center sm:items-end -mt-12 sm:-mt-16 gap-4">
              <div class="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white bg-fb-primary text-white flex items-center justify-center font-bold text-3xl sm:text-4xl">
                {{user.name?.charAt(0) || 'U'}}
              </div>
              <div class="text-center sm:text-left sm:pb-2">
                <h1 class="text-2xl font-bold text-fb-text">{{user.name}}</h1>
                @if (user.bio) {
                  <p class="text-fb-gray">{{user.bio}}</p>
                }
              </div>
            </div>
          </div>
        </div>
        <div class="bg-white rounded-lg shadow p-4 mb-6">
          <h2 class="text-lg font-bold text-fb-text mb-4">Posts</h2>
          @for (post of posts; track post.id) {
            <app-post-card [post]="post"></app-post-card>
          }
          @if (posts.length === 0) {
            <p class="text-fb-gray text-center py-4">No posts yet.</p>
          }
        </div>
      </div>
    }
  `
})
export class ProfileComponent implements OnInit {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  user: User | null = null;
  posts: Post[] = [];

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.api.getUser(id).subscribe(u => this.user = u);
    this.api.getUserPosts(id).subscribe(p => this.posts = p);
  }
}
