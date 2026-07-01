export interface Post {
  id: number;
  user_id: number;
  content: string;
  image_url?: string;
  created_at: Date;
  author_name?: string;
  author_profile_picture?: string;
  reaction_counts?: { [key: string]: number };
  comment_count?: number;
}
