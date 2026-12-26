// types.ts

export interface Course {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  level: string;
  instructor_id: string;
  status: string;
  category_id: string | null;
  price: number;
  currency: string | null;
  avg_rating: number;
  total_reviews: number;
  thumbnail_url: string | null;
  timeframe_days: number | null;
}

export interface CourseCategoryRecord {
  id: string;
  name: string;
  slug: string;
  parent_id: string | null;
}

export interface APIResponse<T> {
  count?: number;
  next?: string | null;
  previous?: string | null;
  results?: T[];
  data?: T;
}
