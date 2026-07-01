import pool from '../database/pool';
import { Notification } from '../../domain/entities/notification';

export class NotificationRepository {
  async create(userId: number, type: string, message: string, relatedId?: number): Promise<Notification> {
    const result = await pool.query(
      'INSERT INTO notifications (user_id, type, message, related_id) VALUES ($1, $2, $3, $4) RETURNING *',
      [userId, type, message, relatedId || null]
    );
    return result.rows[0];
  }

  async findByUserId(userId: number): Promise<Notification[]> {
    const result = await pool.query(
      'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC LIMIT 50',
      [userId]
    );
    return result.rows;
  }

  async markAsRead(id: number): Promise<Notification | null> {
    const result = await pool.query(
      'UPDATE notifications SET is_read = TRUE WHERE id = $1 RETURNING *',
      [id]
    );
    return result.rows[0] || null;
  }
}
