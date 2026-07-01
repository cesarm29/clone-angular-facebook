import { Router, Request, Response } from 'express';
import { AuthService } from '../../application/services/auth-service';
import { UserRepository } from '../../infrastructure/repositories/user-repository';

export function createAuthRouter(): Router {
  const router = Router();
  const userRepository = new UserRepository();
  const authService = new AuthService(userRepository);

  router.post('/register', async (req: Request, res: Response) => {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        res.status(400).json({ error: 'Name, email and password are required' });
        return;
      }
      const result = await authService.register(name, email, password);
      res.status(201).json(result);
    } catch (err: any) {
      res.status(400).json({ error: err.message });
    }
  });

  router.post('/login', async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        res.status(400).json({ error: 'Email and password are required' });
        return;
      }
      const result = await authService.login(email, password);
      res.json(result);
    } catch (err: any) {
      res.status(401).json({ error: err.message });
    }
  });

  return router;
}
