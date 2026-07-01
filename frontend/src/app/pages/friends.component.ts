import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';
import { User } from '../models/user';
import { FriendRequest } from '../models/friend-request';
import { FriendCardComponent } from '../components/friend-card.component';
import { AlertComponent } from '../components/alert.component';

@Component({
  selector: 'app-friends',
  standalone: true,
  imports: [FormsModule, FriendCardComponent, AlertComponent],
  template: `
    <div class="max-w-2xl mx-auto px-4 py-6">
      <div class="bg-white rounded-lg shadow p-4 mb-6">
        <h2 class="text-lg font-bold text-fb-text mb-4">Friend Requests</h2>
        @for (req of requests; track req.id) {
          <div class="flex items-center justify-between py-3 border-b border-fb-gray-light last:border-0">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-fb-primary text-white flex items-center justify-center font-bold">
                {{req.sender_name?.charAt(0) || 'U'}}
              </div>
              <div>
                <p class="font-semibold text-fb-text text-sm">{{req.sender_name}}</p>
              </div>
            </div>
            <div class="flex gap-2">
              <button (click)="accept(req.id)" class="bg-fb-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-fb-dark transition-colors">Confirm</button>
              <button (click)="reject(req.id)" class="bg-fb-secondary text-fb-gray px-4 py-2 rounded-lg text-sm font-semibold hover:bg-fb-gray-light transition-colors">Delete</button>
            </div>
          </div>
        }
        @if (requests.length === 0) {
          <p class="text-fb-gray text-center py-4">No pending requests</p>
        }
      </div>
      <div class="bg-white rounded-lg shadow p-4 mb-6">
        <h2 class="text-lg font-bold text-fb-text mb-4">Search Friends</h2>
        <div class="flex gap-2">
          <input [(ngModel)]="searchQuery" (keyup.enter)="search()" placeholder="Search by name..." class="flex-1 bg-fb-secondary rounded-lg px-4 py-2 text-sm outline-none">
          <button (click)="search()" class="bg-fb-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-fb-dark transition-colors">Search</button>
        </div>
        @if (searchResults.length > 0) {
          <div class="mt-4 space-y-3">
            @for (u of searchResults; track u.id) {
              <app-friend-card [user]="u" [requestStatus]="getRequestStatus(u.id)" (addFriend)="sendRequest($event)"></app-friend-card>
            }
          </div>
        }
      </div>
      <div class="bg-white rounded-lg shadow p-4">
        <h2 class="text-lg font-bold text-fb-text mb-4">My Friends ({{friends.length}})</h2>
        @for (f of friends; track f.id) {
          <div class="flex items-center gap-3 py-3 border-b border-fb-gray-light last:border-0">
            <div class="w-12 h-12 rounded-full bg-fb-primary text-white flex items-center justify-center font-bold">
              {{f.name?.charAt(0) || 'U'}}
            </div>
            <p class="font-semibold text-fb-text">{{f.name}}</p>
          </div>
        }
        @if (friends.length === 0) {
          <p class="text-fb-gray text-center py-4">No friends yet</p>
        }
      </div>
    </div>
    <app-alert [message]="alertMessage" [type]="alertType"></app-alert>
  `
})
export class FriendsComponent implements OnInit {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  friends: User[] = [];
  requests: FriendRequest[] = [];
  searchQuery = '';
  searchResults: User[] = [];
  alertMessage = '';
  alertType: 'success' | 'error' | 'info' = 'info';
  pendingIds: Set<number> = new Set();

  ngOnInit() {
    this.loadData();
    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.searchQuery = params['q'];
        this.search();
      }
    });
  }

  loadData() {
    this.api.getFriends().subscribe(f => this.friends = f);
    this.api.getFriendRequests().subscribe(r => {
      this.requests = r;
      this.pendingIds = new Set(r.map(x => x.sender_id));
    });
  }

  search() {
    if (!this.searchQuery.trim()) { this.searchResults = []; return; }
    this.api.searchUsers(this.searchQuery).subscribe(u => {
      this.searchResults = u.filter(x => x.id !== Number(localStorage.getItem('userId')));
    });
  }

  getRequestStatus(userId: number): 'none' | 'pending' | 'friends' {
    if (this.friends.some(f => f.id === userId)) return 'friends';
    if (this.pendingIds.has(userId)) return 'pending';
    return 'none';
  }

  sendRequest(receiverId: number) {
    this.api.sendFriendRequest(receiverId).subscribe({
      next: () => {
        this.pendingIds.add(receiverId);
        this.alertMessage = 'Friend request sent!';
        this.alertType = 'success';
      },
      error: (err) => {
        this.alertMessage = err.error?.error || 'Failed to send request';
        this.alertType = 'error';
      }
    });
  }

  accept(id: number) {
    this.api.acceptFriendRequest(id).subscribe({
      next: () => this.loadData(),
      error: () => {}
    });
  }

  reject(id: number) {
    this.api.rejectFriendRequest(id).subscribe({
      next: () => this.loadData(),
      error: () => {}
    });
  }
}
