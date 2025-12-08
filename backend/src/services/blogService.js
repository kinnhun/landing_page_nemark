const blogModel = require('../models/blogModel');
const { NotFoundError, ValidationError } = require('../utils/errors');
const FileStorage = require('../utils/fileStorage');

class BlogService {
  // --- Posts ---
  async getAllPosts(filters = {}) {
    let posts = await blogModel.getAllPosts();

    // Filter by status
    if (filters.status) {
      posts = posts.filter(p => p.status === filters.status);
    }

    // Filter by category
    if (filters.categoryId) {
      posts = posts.filter(p => p.categoryId === filters.categoryId);
    }

    // Filter by tag
    if (filters.tagId) {
      posts = posts.filter(p => p.tags && p.tags.includes(filters.tagId));
    }
    
    // Filter by featured
    if (filters.isFeatured === 'true' || filters.isFeatured === true) {
      posts = posts.filter(p => p.isFeatured);
    }

    // Search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      posts = posts.filter(p => 
        p.title.toLowerCase().includes(searchLower) || 
        (p.excerpt && p.excerpt.toLowerCase().includes(searchLower))
      );
    }

    // Sort (default: newest first)
    posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return posts;
  }

  async getPostById(id) {
    const post = await blogModel.getPostById(id);
    if (!post) throw new NotFoundError('Post not found');
    return post;
  }

  async getPostBySlug(slug) {
    const post = await blogModel.getPostBySlug(slug);
    if (!post) throw new NotFoundError('Post not found');
    return post;
  }

  async createPost(data) {
    // Basic validation
    if (!data.title || !data.slug) {
      throw new ValidationError('Title and Slug are required');
    }
    
    // Check slug uniqueness
    const existing = await blogModel.getPostBySlug(data.slug);
    if (existing) {
      throw new ValidationError('Slug already exists');
    }

    return await blogModel.createPost(data);
  }

  async updatePost(id, data) {
    // Check if post exists
    const oldPost = await this.getPostById(id);

    // Check slug uniqueness if slug is being updated
    if (data.slug) {
      const existing = await blogModel.getPostBySlug(data.slug);
      if (existing && existing.id !== id) {
        throw new ValidationError('Slug already exists');
      }
    }

    // Handle image cleanup if content or thumbnail changed
    try {
      // Delete old thumbnail if it's being replaced
      if (data.thumbnailUrl && oldPost.thumbnailUrl && data.thumbnailUrl !== oldPost.thumbnailUrl) {
        await FileStorage.deleteUploadedImage(oldPost.thumbnailUrl);
      }

      // Handle content images
      if (data.content && oldPost.content && data.content !== oldPost.content) {
        // Extract images from old and new content
        const oldImages = FileStorage.extractImagesFromContent(oldPost.content);
        const newImages = FileStorage.extractImagesFromContent(data.content);
        
        // Find images that were removed (in old but not in new)
        const removedImages = oldImages.filter(img => !newImages.includes(img));
        
        // Delete removed images
        for (const imageUrl of removedImages) {
          await FileStorage.deleteUploadedImage(imageUrl);
        }
      }
    } catch (err) {
      console.error('Error cleaning up old images:', err);
      // Don't fail the update if image cleanup fails
    }

    return await blogModel.updatePost(id, data);
  }

  async deletePost(id) {
    // Get the post first to access its images
    const post = await this.getPostById(id);
    
    // Delete associated images
    try {
      // Delete thumbnail
      if (post.thumbnailUrl) {
        await FileStorage.deleteUploadedImage(post.thumbnailUrl);
      }
      
      // Delete images from content
      if (post.content) {
        const contentImages = FileStorage.extractImagesFromContent(post.content);
        for (const imageUrl of contentImages) {
          await FileStorage.deleteUploadedImage(imageUrl);
        }
      }
    } catch (err) {
      console.error('Error deleting post images:', err);
      // Continue with post deletion even if image cleanup fails
    }
    
    const success = await blogModel.deletePost(id);
    if (!success) throw new NotFoundError('Post not found');
    return { message: 'Post deleted successfully' };
  }

  // --- Categories ---
  async getAllCategories() {
    return await blogModel.getAllCategories();
  }

  async getCategoryById(id) {
    const category = await blogModel.getCategoryById(id);
    if (!category) throw new NotFoundError('Category not found');
    return category;
  }

  async createCategory(data) {
    if (!data.name || !data.slug) {
      throw new ValidationError('Name and Slug are required');
    }
    return await blogModel.createCategory(data);
  }

  async updateCategory(id, data) {
    await this.getCategoryById(id);
    return await blogModel.updateCategory(id, data);
  }

  async deleteCategory(id) {
    const success = await blogModel.deleteCategory(id);
    if (!success) throw new NotFoundError('Category not found');
    return { message: 'Category deleted successfully' };
  }

  // --- Tags ---
  async getAllTags() {
    return await blogModel.getAllTags();
  }

  async createTag(data) {
    if (!data.name || !data.slug) {
      throw new ValidationError('Name and Slug are required');
    }
    return await blogModel.createTag(data);
  }

  async updateTag(id, data) {
    const tags = await blogModel.getAllTags();
    const tag = tags.find(t => t.id === id);
    if (!tag) throw new NotFoundError('Tag not found');
    
    return await blogModel.updateTag(id, data);
  }

  async deleteTag(id) {
    const success = await blogModel.deleteTag(id);
    if (!success) throw new NotFoundError('Tag not found');
    return { message: 'Tag deleted successfully' };
  }
}

module.exports = new BlogService();
