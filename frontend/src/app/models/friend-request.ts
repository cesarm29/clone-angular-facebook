export interface FriendRequest {
  id: number;
  sender_id: number;
  receiver_id: number;
  status: 'PENDING' | 'ACCEPTED' | 'REJECTED';
  created_at: Date;
  updated_at: Date;
  sender_name?: string;
  sender_profile_picture?: string;
}
