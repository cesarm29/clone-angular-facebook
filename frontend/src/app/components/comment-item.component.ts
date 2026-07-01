import { Component, Input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Comment } from '../models/comment';

@Component({
  selector: 'app-comment-item',
  standalone: true,
  imports: [DatePipe],
  template: `
    <div class="flex gap-2">
      <div class="w-8 h-8 rounded-full bg-fb-primary text-white flex items-center justify-center font-bold text-xs shrink-0">
        {{comment.author_name?.charAt(0) || 'U'}}
      </div>
      <div class="bg-fb-secondary rounded-2xl px-3 py-2 flex-1">
        <p class="font-semibold text-xs text-fb-text">{{comment.author_name}}</p>
        <p class="text-sm text-fb-text">{{comment.content}}</p>
        <p class="text-xs text-fb-gray mt-1">{{comment.created_at | date:'short'}}</p>
      </div>
    </div>
  `
})
export class CommentItemComponent {
  @Input() comment!: Comment;
}
