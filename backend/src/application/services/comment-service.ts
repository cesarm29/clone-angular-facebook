import { CommentRepository } from '../../infrastructure/repositories/comment-repository';
import { Comment } from '../../domain/entities/comment';

export class CommentService {
  constructor(private commentRepository: CommentRepository) {}

  async create(postId: number, userId: number, content: string): Promise<Comment> {
    return this.commentRepository.create(postId, userId, content);
  }

  async getByPostId(postId: number): Promise<Comment[]> {
    return this.commentRepository.findByPostId(postId);
  }

  async delete(id: number, userId: number): Promise<boolean> {
    const comment = await this.commentRepository.findById(id);
    if (!comment || comment.user_id !== userId) return false;
    return this.commentRepository.delete(id);
  }
}
