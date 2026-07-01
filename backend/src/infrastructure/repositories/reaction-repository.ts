import pool from '../database/pool';
import { Reaction } from '../../domain/entities/reaction';
import { ReactionType } from '../../domain/value-objects/reaction-type';

export class ReactionRepository {
  async toggle(postId: number, userId: number, type: ReactionType): Promise<{ action: string; reaction?: Reaction }> {
    const existing = await pool.query(
      'SELECT * FROM reactions WHERE post_id = $1 AND user_id = $2',
      [postId, userId]
    );
    if (existing.rows.length > 0) {
      if (existing.rows[0].type === type) {
        await pool.query('DELETE FROM reactions WHERE post_id = $1 AND user_id = $2', [postId, userId]);
        return { action: 'removed' };
      }
      const result = await pool.query(
        'UPDATE reactions SET type = $1 WHERE post_id = $2 AND user_id = $3 RETURNING *',
        [type, postId, userId]
      );
      return { action: 'updated', reaction: result.rows[0] };
    }
    const result = await pool.query(
      'INSERT INTO reactions (post_id, user_id, type) VALUES ($1, $2, $3) RETURNING *',
      [postId, userId, type]
    );
    return { action: 'added', reaction: result.rows[0] };
  }

  async findByPostId(postId: number): Promise<Reaction[]> {
    const result = await pool.query('SELECT * FROM reactions WHERE post_id = $1', [postId]);
    return result.rows;
  }

  async findByUserAndPost(postId: number, userId: number): Promise<Reaction | null> {
    const result = await pool.query('SELECT * FROM reactions WHERE post_id = $1 AND user_id = $2', [postId, userId]);
    return result.rows[0] || null;
  }
}
