import { Pool } from 'pg';

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'fb_db',
  user: 'fb_user',
  password: 'fb_pass'
});

export default pool;
