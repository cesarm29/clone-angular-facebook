import pool from '../database/pool';
import { Post } from '../../domain/entities/post';

export class PostRepository {
  async create(userId: number, content: string, imageUrl?: string): Promise<Post> {
    const result = await pool.query(
      'INSERT INTO posts (user_id, content, image_url) VALUES ($1, $2, $3) RETURNING *',
      [userId, content, imageUrl || null]
    );
    return result.rows[0];
  }

  async findById(id: number): Promise<Post | null> {
    const result = await pool.query('SELECT * FROM posts WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async findFeed(userId: number, offset: number = 0, limit: number = 10): Promise<Post[]> {
    const result = await pool.query(`
      SELECT p.*, u.name as author_name, u.profile_picture as author_profile_picture,
        COALESCE(rc.reaction_counts, '{}'::jsonb) as reaction_counts,
        COALESCE(c.comment_count, 0) as comment_count
      FROM posts p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN (
        SELECT post_id, jsonb_object_agg(type, cnt) as reaction_counts
        FROM (
          SELECT post_id, type, COUNT(*) as cnt
          FROM reactions
          GROUP BY post_id, type
        ) r
        GROUP BY post_id
      ) rc ON p.id = rc.post_id
      LEFT JOIN (
        SELECT post_id, COUNT(*) as comment_count
        FROM comments
        GROUP BY post_id
      ) c ON p.id = c.post_id
      WHERE p.user_id = $1 OR p.user_id IN (
        SELECT CASE WHEN sender_id = $1 THEN receiver_id ELSE sender_id END
        FROM friend_requests
        WHERE (sender_id = $1 OR receiver_id = $1) AND status = 'ACCEPTED'
      )
      ORDER BY p.created_at DESC
      OFFSET $2 LIMIT $3
    `, [userId, offset, limit]);
    return result.rows;
  }

  async findByUserId(userId: number): Promise<Post[]> {
    const result = await pool.query(`
      SELECT p.*, u.name as author_name, u.profile_picture as author_profile_picture,
        COALESCE(rc.reaction_counts, '{}'::jsonb) as reaction_counts,
        COALESCE(c.comment_count, 0) as comment_count
      FROM posts p
      JOIN users u ON p.user_id = u.id
      LEFT JOIN (
        SELECT post_id, jsonb_object_agg(type, cnt) as reaction_counts
        FROM (
          SELECT post_id, type, COUNT(*) as cnt
          FROM reactions
          GROUP BY post_id, type
        ) r
        GROUP BY post_id
      ) rc ON p.id = rc.post_id
      LEFT JOIN (
        SELECT post_id, COUNT(*) as comment_count
        FROM comments
        GROUP BY post_id
      ) c ON p.id = c.post_id
      WHERE p.user_id = $1
      ORDER BY p.created_at DESC
    `, [userId]);
    return result.rows;
  }

  async delete(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM posts WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}
