import { Component, Input, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Post } from '../models/post';
import { Comment } from '../models/comment';
import { ApiService } from '../services/api.service';
import { CommentItemComponent } from './comment-item.component';

@Component({
  selector: 'app-post-card',
  standalone: true,
  imports: [DatePipe, FormsModule, CommentItemComponent],
  template: `
    <div class="bg-white rounded-lg shadow mb-4 p-4">
      <div class="flex items-center gap-3 mb-3">
        <div class="w-10 h-10 rounded-full bg-fb-primary text-white flex items-center justify-center font-bold text-sm">
          {{post.author_name?.charAt(0) || 'U'}}
        </div>
        <div>
          <p class="font-semibold text-sm text-fb-text">{{post.author_name}}</p>
          <p class="text-xs text-fb-gray">{{post.created_at | date:'medium'}}</p>
        </div>
      </div>
      <p class="text-fb-text mb-3">{{post.content}}</p>
      @if (post.image_url) {
        <img [src]="post.image_url" class="w-full rounded-lg mb-3 max-h-96 object-cover" alt="Post image">
      }
      <div class="flex items-center gap-1 text-xs text-fb-gray mb-2 px-1">
        @if (post.reaction_counts) {
          @for (entry of reactionEntries; track entry.key) {
            @if (entry.value > 0) {
              <span>{{entry.key}} {{entry.value}}</span>
            }
          }
        }
        @if (post.comment_count && post.comment_count > 0) {
          <span class="ml-auto">{{post.comment_count}} comments</span>
        }
      </div>
      <div class="border-t border-fb-gray-light pt-1">
        <div class="flex justify-around">
          @for (reaction of reactions; track reaction) {
            <button (click)="toggleReaction(reaction.type)" class="flex items-center gap-1 px-3 py-1 rounded hover:bg-fb-secondary transition-colors text-sm" [class.text-fb-primary]="reaction.active" [class.text-fb-gray]="!reaction.active">
              <span>{{reaction.emoji}}</span>
              <span>{{reaction.label}}</span>
            </button>
          }
        </div>
      </div>
      <div class="border-t border-fb-gray-light mt-2 pt-2">
        <button (click)="toggleComments()" class="text-fb-primary text-sm hover:underline">
          @if (showComments) { Hide Comments } @else { View Comments ({{post.comment_count || 0}}) }
        </button>
        @if (showComments) {
          <div class="mt-3 space-y-3">
            @for (comment of comments; track comment.id) {
              <app-comment-item [comment]="comment"></app-comment-item>
            }
            <div class="flex gap-2 mt-2">
              <input [(ngModel)]="newComment" (keyup.enter)="addComment()" placeholder="Write a comment..." class="flex-1 bg-fb-secondary rounded-full px-4 py-2 text-sm outline-none">
              <button (click)="addComment()" class="text-fb-primary font-semibold text-sm">Post</button>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class PostCardComponent {
  @Input() post!: Post;
  private api = inject(ApiService);
  showComments = false;
  comments: Comment[] = [];
  newComment = '';

  reactions = [
    { type: 'LIKE', emoji: '👍', label: 'Like', active: false },
    { type: 'LOVE', emoji: '❤️', label: 'Love', active: false },
    { type: 'HAHA', emoji: '😂', label: 'Haha', active: false },
    { type: 'WOW', emoji: '😮', label: 'Wow', active: false },
    { type: 'SAD', emoji: '😢', label: 'Sad', active: false },
    { type: 'ANGRY', emoji: '😡', label: 'Angry', active: false },
  ];

  get reactionEntries() {
    if (!this.post.reaction_counts) return [];
    return Object.entries(this.post.reaction_counts).map(([key, value]) => ({ key, value }));
  }

  toggleReaction(type: string) {
    this.api.toggleReaction(this.post.id, type).subscribe({
      next: (res) => {
        if (res.action === 'removed') {
          if (this.post.reaction_counts) {
            this.post.reaction_counts[type] = Math.max(0, (this.post.reaction_counts[type] || 0) - 1);
          }
        } else {
          if (!this.post.reaction_counts) this.post.reaction_counts = {};
          this.post.reaction_counts[type] = (this.post.reaction_counts[type] || 0) + 1;
        }
      }
    });
  }

  toggleComments() {
    this.showComments = !this.showComments;
    if (this.showComments) {
      this.api.getComments(this.post.id).subscribe(c => this.comments = c);
    }
  }

  addComment() {
    if (!this.newComment.trim()) return;
    this.api.createComment(this.post.id, this.newComment).subscribe({
      next: (comment) => {
        this.comments.push(comment);
        this.newComment = '';
        this.post.comment_count = (this.post.comment_count || 0) + 1;
      }
    });
  }
}
