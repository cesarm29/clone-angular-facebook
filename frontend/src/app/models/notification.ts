export interface Notification {
  id: number;
  user_id: number;
  type: string;
  message: string;
  related_id?: number;
  is_read: boolean;
  created_at: Date;
}
