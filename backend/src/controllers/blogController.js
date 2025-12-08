const blogService = require('../services/blogService');
const { success } = require('../utils/response');

class BlogController {
  // --- Posts ---
  async getAllPosts(req, res, next) {
    try {
      const posts = await blogService.getAllPosts(req.query);
      success(res, posts);
    } catch (err) {
      next(err);
    }
  }

  async getPostById(req, res, next) {
    try {
      const post = await blogService.getPostById(req.params.id);
      success(res, post);
    } catch (err) {
      next(err);
    }
  }

  async getPostBySlug(req, res, next) {
    try {
      const post = await blogService.getPostBySlug(req.params.slug);
      success(res, post);
    } catch (err) {
      next(err);
    }
  }

  async createPost(req, res, next) {
    try {
      const post = await blogService.createPost(req.body);
      success(res, post, 'Post created successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  async updatePost(req, res, next) {
    try {
      const post = await blogService.updatePost(req.params.id, req.body);
      success(res, post);
    } catch (err) {
      next(err);
    }
  }

  async deletePost(req, res, next) {
    try {
      const result = await blogService.deletePost(req.params.id);
      success(res, result);
    } catch (err) {
      next(err);
    }
  }

  async uploadImage(req, res, next) {
    try {
      const result = await blogService.handleImageUpload(req.file);
      success(res, result, 'Image uploaded successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  // --- Categories ---
  async getAllCategories(req, res, next) {
    try {
      const categories = await blogService.getAllCategories();
      success(res, categories);
    } catch (err) {
      next(err);
    }
  }

  async createCategory(req, res, next) {
    try {
      const category = await blogService.createCategory(req.body);
      success(res, category, 'Category created successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  async updateCategory(req, res, next) {
    try {
      const category = await blogService.updateCategory(req.params.id, req.body);
      success(res, category);
    } catch (err) {
      next(err);
    }
  }

  async deleteCategory(req, res, next) {
    try {
      const result = await blogService.deleteCategory(req.params.id);
      success(res, result);
    } catch (err) {
      next(err);
    }
  }

  // --- Tags ---
  async getAllTags(req, res, next) {
    try {
      const tags = await blogService.getAllTags();
      success(res, tags);
    } catch (err) {
      next(err);
    }
  }

  async createTag(req, res, next) {
    try {
      const tag = await blogService.createTag(req.body);
      success(res, tag, 'Tag created successfully', 201);
    } catch (err) {
      next(err);
    }
  }

  async updateTag(req, res, next) {
    try {
      const tag = await blogService.updateTag(req.params.id, req.body);
      success(res, tag);
    } catch (err) {
      next(err);
    }
  }

  async deleteTag(req, res, next) {
    try {
      const result = await blogService.deleteTag(req.params.id);
      success(res, result);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new BlogController();
