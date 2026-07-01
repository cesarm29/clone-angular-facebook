import { Component, Input, Output, EventEmitter } from '@angular/core';
import { User } from '../models/user';

@Component({
  selector: 'app-friend-card',
  standalone: true,
  template: `
    <div class="bg-white rounded-lg shadow p-4 flex items-center gap-4">
      <div class="w-16 h-16 rounded-full bg-fb-primary text-white flex items-center justify-center font-bold text-xl shrink-0">
        {{user.name?.charAt(0) || 'U'}}
      </div>
      <div class="flex-1 min-w-0">
        <p class="font-semibold text-fb-text truncate">{{user.name}}</p>
        @if (user.bio) {
          <p class="text-xs text-fb-gray truncate">{{user.bio}}</p>
        }
      </div>
      @if (requestStatus === 'none') {
        <button (click)="addFriend.emit(user.id)" class="bg-fb-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-fb-dark transition-colors whitespace-nowrap">
          Add Friend
        </button>
      }
      @if (requestStatus === 'pending') {
        <button disabled class="bg-fb-gray-light text-fb-gray px-4 py-2 rounded-lg text-sm font-semibold cursor-not-allowed whitespace-nowrap">
          Pending
        </button>
      }
      @if (requestStatus === 'friends') {
        <button disabled class="bg-fb-secondary text-fb-primary px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap">
          Friends
        </button>
      }
    </div>
  `
})
export class FriendCardComponent {
  @Input() user!: User;
  @Input() requestStatus: 'none' | 'pending' | 'friends' = 'none';
  @Output() addFriend = new EventEmitter<number>();
}
