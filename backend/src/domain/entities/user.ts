export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  bio?: string;
  profile_picture?: string;
  cover_photo?: string;
  created_at: Date;
}
