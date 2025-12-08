import { API_BASE_URL } from '../types/api';
import type { BlogPost, BlogCategory, BlogTag, BlogFilters } from '../types/blog';

const API_URL = `${API_BASE_URL}/api`;

// Helper function to handle API responses
const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  const json = await response.json();
  return json.data;
};

// --- Posts ---

export const getBlogPosts = async (filters?: BlogFilters): Promise<BlogPost[]> => {
  const params = new URLSearchParams();
  if (filters) {
    if (filters.status) params.append('status', filters.status);
    if (filters.categoryId) params.append('categoryId', filters.categoryId);
    if (filters.tagId) params.append('tagId', filters.tagId);
    if (filters.isFeatured !== undefined) params.append('isFeatured', String(filters.isFeatured));
    if (filters.search) params.append('search', filters.search);
  }
  
  const response = await fetch(`${API_URL}/blog/posts?${params.toString()}`);
  return await handleResponse<BlogPost[]>(response);
};

export const getBlogPostById = async (id: string): Promise<BlogPost> => {
  const response = await fetch(`${API_URL}/blog/posts/${id}`);
  return await handleResponse<BlogPost>(response);
};

export const getBlogPostBySlug = async (slug: string): Promise<BlogPost> => {
  const response = await fetch(`${API_URL}/blog/posts/slug/${slug}`);
  return await handleResponse<BlogPost>(response);
};

export const createBlogPost = async (data: Partial<BlogPost>): Promise<BlogPost> => {
  const response = await fetch(`${API_URL}/blog/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return await handleResponse<BlogPost>(response);
};

export const updateBlogPost = async (id: string, data: Partial<BlogPost>): Promise<BlogPost> => {
  const response = await fetch(`${API_URL}/blog/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return await handleResponse<BlogPost>(response);
};

export const deleteBlogPost = async (id: string): Promise<void> => {
  const response = await fetch(`${API_URL}/blog/posts/${id}`, {
    method: 'DELETE',
  });
  await handleResponse<void>(response);
};

// --- Categories ---

export const getBlogCategories = async (): Promise<BlogCategory[]> => {
  const response = await fetch(`${API_URL}/blog/categories`);
  return await handleResponse<BlogCategory[]>(response);
};

export const createBlogCategory = async (data: Partial<BlogCategory>): Promise<BlogCategory> => {
  const response = await fetch(`${API_URL}/blog/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return await handleResponse<BlogCategory>(response);
};

export const updateBlogCategory = async (id: string, data: Partial<BlogCategory>): Promise<BlogCategory> => {
  const response = await fetch(`${API_URL}/blog/categories/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return await handleResponse<BlogCategory>(response);
};

export const deleteBlogCategory = async (id: string): Promise<void> => {
  const response = await fetch(`${API_URL}/blog/categories/${id}`, {
    method: 'DELETE',
  });
  await handleResponse<void>(response);
};

// --- Tags ---

export const getBlogTags = async (): Promise<BlogTag[]> => {
  const response = await fetch(`${API_URL}/blog/tags`);
  return await handleResponse<BlogTag[]>(response);
};

export const createBlogTag = async (data: Partial<BlogTag>): Promise<BlogTag> => {
  const response = await fetch(`${API_URL}/blog/tags`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return await handleResponse<BlogTag>(response);
};

export const updateBlogTag = async (id: string, data: Partial<BlogTag>): Promise<BlogTag> => {
  const response = await fetch(`${API_URL}/blog/tags/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return await handleResponse<BlogTag>(response);
};

export const deleteBlogTag = async (id: string): Promise<void> => {
  const response = await fetch(`${API_URL}/blog/tags/${id}`, {
    method: 'DELETE',
  });
  await handleResponse<void>(response);
};
