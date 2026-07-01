import { createApp } from './app';
import { initializeDatabase } from './infrastructure/database/schema';

const PORT = 3011;

async function main() {
  try {
    await initializeDatabase();
    console.log('Database initialized');
  } catch (err) {
    console.error('Database initialization failed:', err);
  }

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

main();
