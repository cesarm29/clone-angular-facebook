import { FriendRequestStatus } from '../value-objects/friend-request-status';

export interface FriendRequest {
  id: number;
  sender_id: number;
  receiver_id: number;
  status: FriendRequestStatus;
  created_at: Date;
  updated_at: Date;
  sender_name?: string;
  sender_profile_picture?: string;
}
