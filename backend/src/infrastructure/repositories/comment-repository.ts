import pool from '../database/pool';
import { Comment } from '../../domain/entities/comment';

export class CommentRepository {
  async create(postId: number, userId: number, content: string): Promise<Comment> {
    const result = await pool.query(
      'INSERT INTO comments (post_id, user_id, content) VALUES ($1, $2, $3) RETURNING *',
      [postId, userId, content]
    );
    return result.rows[0];
  }

  async findByPostId(postId: number): Promise<Comment[]> {
    const result = await pool.query(`
      SELECT c.*, u.name as author_name, u.profile_picture as author_profile_picture
      FROM comments c
      JOIN users u ON c.user_id = u.id
      WHERE c.post_id = $1
      ORDER BY c.created_at ASC
    `, [postId]);
    return result.rows;
  }

  async findById(id: number): Promise<Comment | null> {
    const result = await pool.query('SELECT * FROM comments WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async delete(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM comments WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }
}
