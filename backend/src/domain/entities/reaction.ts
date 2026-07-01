import { ReactionType } from '../value-objects/reaction-type';

export interface Reaction {
  id: number;
  post_id: number;
  user_id: number;
  type: ReactionType;
  created_at: Date;
}
