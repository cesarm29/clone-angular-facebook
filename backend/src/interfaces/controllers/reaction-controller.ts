import { Router, Response } from 'express';
import { ReactionService } from '../../application/services/reaction-service';
import { ReactionRepository } from '../../infrastructure/repositories/reaction-repository';
import { AuthRequest, authMiddleware } from '../middleware/auth-middleware';
import { ReactionType } from '../../domain/value-objects/reaction-type';

export function createReactionRouter(): Router {
  const router = Router();
  const reactionRepository = new ReactionRepository();
  const reactionService = new ReactionService(reactionRepository);

  router.post('/toggle', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { post_id, type } = req.body;
      if (!post_id || !type) { res.status(400).json({ error: 'post_id and type are required' }); return; }
      if (!Object.values(ReactionType).includes(type as ReactionType)) {
        res.status(400).json({ error: 'Invalid reaction type' }); return;
      }
      const result = await reactionService.toggle(post_id, req.userId!, type as ReactionType);
      res.json(result);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/:postId', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const reactions = await reactionService.getByPostId(Number(req.params.postId));
      res.json(reactions);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
