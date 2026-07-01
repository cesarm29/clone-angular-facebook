import { Router, Response } from 'express';
import { FriendService } from '../../application/services/friend-service';
import { FriendRepository } from '../../infrastructure/repositories/friend-repository';
import { AuthRequest, authMiddleware } from '../middleware/auth-middleware';

export function createFriendRouter(): Router {
  const router = Router();
  const friendRepository = new FriendRepository();
  const friendService = new FriendService(friendRepository);

  router.post('/request', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { receiver_id } = req.body;
      if (!receiver_id) { res.status(400).json({ error: 'receiver_id is required' }); return; }
      const request = await friendService.sendRequest(req.userId!, receiver_id);
      res.status(201).json(request);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  router.put('/accept/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const request = await friendService.acceptRequest(Number(req.params.id), req.userId!);
      if (!request) { res.status(404).json({ error: 'Request not found' }); return; }
      res.json(request);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.put('/reject/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const request = await friendService.rejectRequest(Number(req.params.id), req.userId!);
      if (!request) { res.status(404).json({ error: 'Request not found' }); return; }
      res.json(request);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const friends = await friendService.getFriends(req.userId!);
      res.json(friends);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/requests', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const requests = await friendService.getRequests(req.userId!);
      res.json(requests);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
