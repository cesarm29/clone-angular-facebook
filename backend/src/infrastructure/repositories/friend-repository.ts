import pool from '../database/pool';
import { FriendRequest } from '../../domain/entities/friend-request';
import { FriendRequestStatus } from '../../domain/value-objects/friend-request-status';

export class FriendRepository {
  async create(senderId: number, receiverId: number): Promise<FriendRequest> {
    const result = await pool.query(
      'INSERT INTO friend_requests (sender_id, receiver_id) VALUES ($1, $2) RETURNING *',
      [senderId, receiverId]
    );
    return result.rows[0];
  }

  async findByUsers(userId1: number, userId2: number): Promise<FriendRequest | null> {
    const result = await pool.query(
      'SELECT * FROM friend_requests WHERE (sender_id = $1 AND receiver_id = $2) OR (sender_id = $2 AND receiver_id = $1)',
      [userId1, userId2]
    );
    return result.rows[0] || null;
  }

  async updateStatus(id: number, status: FriendRequestStatus): Promise<FriendRequest | null> {
    const result = await pool.query(
      'UPDATE friend_requests SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [status, id]
    );
    return result.rows[0] || null;
  }

  async findFriends(userId: number): Promise<any[]> {
    const result = await pool.query(`
      SELECT u.id, u.name, u.email, u.profile_picture, u.bio
      FROM users u
      JOIN friend_requests fr ON (
        (fr.sender_id = $1 AND fr.receiver_id = u.id) OR
        (fr.receiver_id = $1 AND fr.sender_id = u.id)
      )
      WHERE fr.status = 'ACCEPTED'
    `, [userId]);
    return result.rows;
  }

  async findRequests(userId: number): Promise<FriendRequest[]> {
    const result = await pool.query(`
      SELECT fr.*, u.name as sender_name, u.profile_picture as sender_profile_picture
      FROM friend_requests fr
      JOIN users u ON fr.sender_id = u.id
      WHERE fr.receiver_id = $1 AND fr.status = 'PENDING'
      ORDER BY fr.created_at DESC
    `, [userId]);
    return result.rows;
  }

  async findById(id: number): Promise<FriendRequest | null> {
    const result = await pool.query('SELECT * FROM friend_requests WHERE id = $1', [id]);
    return result.rows[0] || null;
  }
}
