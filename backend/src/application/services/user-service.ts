import { UserRepository } from '../../infrastructure/repositories/user-repository';
import { User } from '../../domain/entities/user';

export class UserService {
  constructor(private userRepository: UserRepository) {}

  async getById(id: number): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  async updateProfile(id: number, fields: Partial<Pick<User, 'name' | 'bio' | 'profile_picture' | 'cover_photo'>>): Promise<User | null> {
    return this.userRepository.update(id, fields);
  }

  async search(query: string): Promise<User[]> {
    return this.userRepository.search(query);
  }
}
