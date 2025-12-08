export type PostStatus = 'draft' | 'published' | 'scheduled' | 'archived';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  thumbnailUrl: string | null;
  status: PostStatus;
  publishedAt: string | null;
  scheduledAt: string | null;
  authorId: string;
  categoryId: string | null;
  tags: string[]; // Array of Tag IDs
  isFeatured: boolean;
  seoTitle?: string | null;
  seoDescription?: string | null;
  ogImage?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  isActive: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface BlogTag {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogFilters {
  status?: PostStatus;
  categoryId?: string;
  tagId?: string;
  isFeatured?: boolean;
  search?: string;
}
