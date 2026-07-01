import { Router, Response } from 'express';
import { NotificationService } from '../../application/services/notification-service';
import { NotificationRepository } from '../../infrastructure/repositories/notification-repository';
import { AuthRequest, authMiddleware } from '../middleware/auth-middleware';

export function createNotificationRouter(): Router {
  const router = Router();
  const notificationRepository = new NotificationRepository();
  const notificationService = new NotificationService(notificationRepository);

  router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const notifications = await notificationService.getByUserId(req.userId!);
      res.json(notifications);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.put('/:id/read', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const notification = await notificationService.markAsRead(Number(req.params.id), req.userId!);
      if (!notification) { res.status(404).json({ error: 'Notification not found' }); return; }
      res.json(notification);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
