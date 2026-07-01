import { Router, Response } from 'express';
import { UserService } from '../../application/services/user-service';
import { UserRepository } from '../../infrastructure/repositories/user-repository';
import { AuthRequest, authMiddleware } from '../middleware/auth-middleware';

export function createUserRouter(): Router {
  const router = Router();
  const userRepository = new UserRepository();
  const userService = new UserService(userRepository);

  router.get('/search', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const q = req.query.q as string;
      if (!q) { res.json([]); return; }
      const users = await userService.search(q);
      res.json(users);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const user = await userService.getById(Number(req.params.id));
      if (!user) { res.status(404).json({ error: 'User not found' }); return; }
      res.json(user);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.put('/profile', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { name, bio, profile_picture, cover_photo } = req.body;
      const user = await userService.updateProfile(req.userId!, { name, bio, profile_picture, cover_photo });
      res.json(user);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
