import { ReactionRepository } from '../../infrastructure/repositories/reaction-repository';
import { ReactionType } from '../../domain/value-objects/reaction-type';

export class ReactionService {
  constructor(private reactionRepository: ReactionRepository) {}

  async toggle(postId: number, userId: number, type: ReactionType) {
    return this.reactionRepository.toggle(postId, userId, type);
  }

  async getByPostId(postId: number) {
    return this.reactionRepository.findByPostId(postId);
  }
}
