import { Router, Response } from 'express';
import { CommentService } from '../../application/services/comment-service';
import { CommentRepository } from '../../infrastructure/repositories/comment-repository';
import { AuthRequest, authMiddleware } from '../middleware/auth-middleware';

export function createCommentRouter(): Router {
  const router = Router();
  const commentRepository = new CommentRepository();
  const commentService = new CommentService(commentRepository);

  router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { post_id, content } = req.body;
      if (!post_id || !content) { res.status(400).json({ error: 'post_id and content are required' }); return; }
      const comment = await commentService.create(post_id, req.userId!, content);
      res.status(201).json(comment);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/:postId', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const comments = await commentService.getByPostId(Number(req.params.postId));
      res.json(comments);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const deleted = await commentService.delete(Number(req.params.id), req.userId!);
      if (!deleted) { res.status(404).json({ error: 'Comment not found or unauthorized' }); return; }
      res.json({ message: 'Comment deleted' });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
