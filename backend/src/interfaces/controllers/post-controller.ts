import { Router, Response } from 'express';
import { PostService } from '../../application/services/post-service';
import { PostRepository } from '../../infrastructure/repositories/post-repository';
import { AuthRequest, authMiddleware } from '../middleware/auth-middleware';

export function createPostRouter(): Router {
  const router = Router();
  const postRepository = new PostRepository();
  const postService = new PostService(postRepository);

  router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { content, image_url } = req.body;
      if (!content) { res.status(400).json({ error: 'Content is required' }); return; }
      const post = await postService.create(req.userId!, content, image_url);
      res.status(201).json(post);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/feed', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const offset = Number(req.query.offset) || 0;
      const limit = Number(req.query.limit) || 10;
      const posts = await postService.getFeed(req.userId!, offset, limit);
      res.json(posts);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get('/user/:userId', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const posts = await postService.getByUserId(Number(req.params.userId));
      res.json(posts);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const deleted = await postService.delete(Number(req.params.id), req.userId!);
      if (!deleted) { res.status(404).json({ error: 'Post not found or unauthorized' }); return; }
      res.json({ message: 'Post deleted' });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  return router;
}
