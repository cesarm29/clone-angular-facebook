import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpInterceptorFn } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { Post } from '../models/post';
import { Comment } from '../models/comment';
import { FriendRequest } from '../models/friend-request';
import { Notification } from '../models/notification';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if (token) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }
  return next(req);
};

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);

  register(name: string, email: string, password: string): Observable<{ user: User; token: string }> {
    return this.http.post<{ user: User; token: string }>('/api/auth/register', { name, email, password });
  }

  login(email: string, password: string): Observable<{ user: User; token: string }> {
    return this.http.post<{ user: User; token: string }>('/api/auth/login', { email, password });
  }

  getUser(id: number): Observable<User> {
    return this.http.get<User>(`/api/users/${id}`);
  }

  updateProfile(data: Partial<User>): Observable<User> {
    return this.http.put<User>('/api/users/profile', data);
  }

  searchUsers(q: string): Observable<User[]> {
    return this.http.get<User[]>('/api/users/search', { params: { q } });
  }

  createPost(content: string, imageUrl?: string): Observable<Post> {
    return this.http.post<Post>('/api/posts', { content, image_url: imageUrl });
  }

  getFeed(offset: number = 0, limit: number = 10): Observable<Post[]> {
    return this.http.get<Post[]>('/api/posts/feed', { params: { offset, limit } as any });
  }

  getUserPosts(userId: number): Observable<Post[]> {
    return this.http.get<Post[]>(`/api/posts/user/${userId}`);
  }

  deletePost(id: number): Observable<any> {
    return this.http.delete(`/api/posts/${id}`);
  }

  createComment(postId: number, content: string): Observable<Comment> {
    return this.http.post<Comment>('/api/comments', { post_id: postId, content });
  }

  getComments(postId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`/api/comments/${postId}`);
  }

  deleteComment(id: number): Observable<any> {
    return this.http.delete(`/api/comments/${id}`);
  }

  toggleReaction(postId: number, type: string): Observable<any> {
    return this.http.post('/api/reactions/toggle', { post_id: postId, type });
  }

  getReactions(postId: number): Observable<any[]> {
    return this.http.get<any[]>(`/api/reactions/${postId}`);
  }

  sendFriendRequest(receiverId: number): Observable<FriendRequest> {
    return this.http.post<FriendRequest>('/api/friends/request', { receiver_id: receiverId });
  }

  acceptFriendRequest(id: number): Observable<FriendRequest> {
    return this.http.put<FriendRequest>(`/api/friends/accept/${id}`, {});
  }

  rejectFriendRequest(id: number): Observable<FriendRequest> {
    return this.http.put<FriendRequest>(`/api/friends/reject/${id}`, {});
  }

  getFriends(): Observable<User[]> {
    return this.http.get<User[]>('/api/friends');
  }

  getFriendRequests(): Observable<FriendRequest[]> {
    return this.http.get<FriendRequest[]>('/api/friends/requests');
  }

  getNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>('/api/notifications');
  }

  markNotificationRead(id: number): Observable<Notification> {
    return this.http.put<Notification>(`/api/notifications/${id}/read`, {});
  }
}
