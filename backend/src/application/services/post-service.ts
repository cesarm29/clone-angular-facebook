import { PostRepository } from '../../infrastructure/repositories/post-repository';
import { Post } from '../../domain/entities/post';

export class PostService {
  constructor(private postRepository: PostRepository) {}

  async create(userId: number, content: string, imageUrl?: string): Promise<Post> {
    return this.postRepository.create(userId, content, imageUrl);
  }

  async getFeed(userId: number, offset: number = 0, limit: number = 10): Promise<Post[]> {
    return this.postRepository.findFeed(userId, offset, limit);
  }

  async getByUserId(userId: number): Promise<Post[]> {
    return this.postRepository.findByUserId(userId);
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const post = await this.postRepository.findById(id);
    if (!post || post.user_id !== userId) return false;
    return this.postRepository.delete(id);
  }
}
