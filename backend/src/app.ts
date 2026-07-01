import express from 'express';
import cors from 'cors';
import { createAuthRouter } from './interfaces/controllers/auth-controller';
import { createUserRouter } from './interfaces/controllers/user-controller';
import { createPostRouter } from './interfaces/controllers/post-controller';
import { createCommentRouter } from './interfaces/controllers/comment-controller';
import { createReactionRouter } from './interfaces/controllers/reaction-controller';
import { createFriendRouter } from './interfaces/controllers/friend-controller';
import { createNotificationRouter } from './interfaces/controllers/notification-controller';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api/auth', createAuthRouter());
  app.use('/api/users', createUserRouter());
  app.use('/api/posts', createPostRouter());
  app.use('/api/comments', createCommentRouter());
  app.use('/api/reactions', createReactionRouter());
  app.use('/api/friends', createFriendRouter());
  app.use('/api/notifications', createNotificationRouter());

  app.get('/api/health', (_, res) => {
    res.json({ status: 'ok' });
  });

  return app;
}
