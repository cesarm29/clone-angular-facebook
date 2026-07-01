import pool from '../database/pool';
import { User } from '../../domain/entities/user';

export class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  }

  async findById(id: number): Promise<User | null> {
    const result = await pool.query('SELECT id, name, email, bio, profile_picture, cover_photo, created_at FROM users WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async create(name: string, email: string, password: string): Promise<User> {
    const result = await pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email, bio, profile_picture, cover_photo, created_at',
      [name, email, password]
    );
    return result.rows[0];
  }

  async update(id: number, fields: Partial<Pick<User, 'name' | 'bio' | 'profile_picture' | 'cover_photo'>>): Promise<User | null> {
    const setClauses: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;
    for (const [key, value] of Object.entries(fields)) {
      if (value !== undefined) {
        setClauses.push(`${key} = $${paramIndex}`);
        values.push(value);
        paramIndex++;
      }
    }
    if (setClauses.length === 0) return this.findById(id);
    values.push(id);
    const result = await pool.query(
      `UPDATE users SET ${setClauses.join(', ')} WHERE id = $${paramIndex} RETURNING id, name, email, bio, profile_picture, cover_photo, created_at`,
      values
    );
    return result.rows[0] || null;
  }

  async search(query: string): Promise<User[]> {
    const result = await pool.query(
      'SELECT id, name, email, bio, profile_picture, created_at FROM users WHERE name ILIKE $1 LIMIT 20',
      [`%${query}%`]
    );
    return result.rows;
  }
}
