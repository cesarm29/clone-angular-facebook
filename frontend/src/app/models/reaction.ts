export interface Reaction {
  id: number;
  post_id: number;
  user_id: number;
  type: string;
  created_at: Date;
}

export type ReactionType = 'LIKE' | 'LOVE' | 'HAHA' | 'WOW' | 'SAD' | 'ANGRY';
