import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../../infrastructure/repositories/user-repository';
import { User } from '../../domain/entities/user';

const JWT_SECRET = 'facebook-clone-secret-key-2024';
const JWT_EXPIRES_IN = '7d';

export class AuthService {
  constructor(private userRepository: UserRepository) {}

  async register(name: string, email: string, password: string): Promise<{ user: Partial<User>; token: string }> {
    const existing = await this.userRepository.findByEmail(email);
    if (existing) throw new Error('Email already in use');
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await this.userRepository.create(name, email, hashedPassword);
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  async login(email: string, password: string): Promise<{ user: Partial<User>; token: string }> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) throw new Error('Invalid credentials');
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error('Invalid credentials');
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    const { password: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  static verifyToken(token: string): { id: number; email: string } {
    return jwt.verify(token, JWT_SECRET) as { id: number; email: string };
  }
}
