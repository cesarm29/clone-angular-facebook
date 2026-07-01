import { FriendRepository } from '../../infrastructure/repositories/friend-repository';
import { FriendRequestStatus } from '../../domain/value-objects/friend-request-status';
import { FriendRequest } from '../../domain/entities/friend-request';

export class FriendService {
  constructor(private friendRepository: FriendRepository) {}

  async sendRequest(senderId: number, receiverId: number): Promise<FriendRequest> {
    if (senderId === receiverId) throw new Error('Cannot send friend request to yourself');
    const existing = await this.friendRepository.findByUsers(senderId, receiverId);
    if (existing) throw new Error('Friend request already exists');
    return this.friendRepository.create(senderId, receiverId);
  }

  async acceptRequest(id: number, userId: number): Promise<FriendRequest | null> {
    const request = await this.friendRepository.findById(id);
    if (!request || request.receiver_id !== userId) return null;
    return this.friendRepository.updateStatus(id, FriendRequestStatus.ACCEPTED);
  }

  async rejectRequest(id: number, userId: number): Promise<FriendRequest | null> {
    const request = await this.friendRepository.findById(id);
    if (!request || request.receiver_id !== userId) return null;
    return this.friendRepository.updateStatus(id, FriendRequestStatus.REJECTED);
  }

  async getFriends(userId: number): Promise<any[]> {
    return this.friendRepository.findFriends(userId);
  }

  async getRequests(userId: number): Promise<FriendRequest[]> {
    return this.friendRepository.findRequests(userId);
  }
}
