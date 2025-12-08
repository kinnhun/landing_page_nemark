const config = require('../config');
const FileStorage = require('../utils/fileStorage');
const uuid = require('uuid');

const storage = new FileStorage(config.dataDir);

class BlogModel {
  constructor() {
    this.postsFile = 'blog-posts.json';
    this.categoriesFile = 'blog-categories.json';
    this.tagsFile = 'blog-tags.json';
  }

  // --- Posts ---

  async getAllPosts() {
    const posts = await storage.read(this.postsFile);
    return posts || [];
  }

  async getPostById(id) {
    const posts = await this.getAllPosts();
    return posts.find(p => p.id === id);
  }

  async getPostBySlug(slug) {
    const posts = await this.getAllPosts();
    return posts.find(p => p.slug === slug);
  }

  async createPost(postData) {
    const posts = await this.getAllPosts();
    const newPost = {
      id: uuid.v4(),
      ...postData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    posts.push(newPost);
    await storage.write(this.postsFile, posts);
    return newPost;
  }

  async updatePost(id, postData) {
    const posts = await this.getAllPosts();
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return null;

    const updatedPost = {
      ...posts[index],
      ...postData,
      updatedAt: new Date().toISOString()
    };
    posts[index] = updatedPost;
    await storage.write(this.postsFile, posts);
    return updatedPost;
  }

  async deletePost(id) {
    const posts = await this.getAllPosts();
    const filteredPosts = posts.filter(p => p.id !== id);
    if (posts.length === filteredPosts.length) return false;
    
    await storage.write(this.postsFile, filteredPosts);
    return true;
  }

  // --- Categories ---

  async getAllCategories() {
    const categories = await storage.read(this.categoriesFile);
    return categories || [];
  }

  async getCategoryById(id) {
    const categories = await this.getAllCategories();
    return categories.find(c => c.id === id);
  }

  async createCategory(categoryData) {
    const categories = await this.getAllCategories();
    const newCategory = {
      id: uuid.v4(),
      ...categoryData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    categories.push(newCategory);
    await storage.write(this.categoriesFile, categories);
    return newCategory;
  }

  async updateCategory(id, categoryData) {
    const categories = await this.getAllCategories();
    const index = categories.findIndex(c => c.id === id);
    if (index === -1) return null;

    const updatedCategory = {
      ...categories[index],
      ...categoryData,
      updatedAt: new Date().toISOString()
    };
    categories[index] = updatedCategory;
    await storage.write(this.categoriesFile, categories);
    return updatedCategory;
  }

  async deleteCategory(id) {
    const categories = await this.getAllCategories();
    const filteredCategories = categories.filter(c => c.id !== id);
    if (categories.length === filteredCategories.length) return false;

    await storage.write(this.categoriesFile, filteredCategories);
    return true;
  }

  // --- Tags ---

  async getAllTags() {
    const tags = await storage.read(this.tagsFile);
    return tags || [];
  }

  async createTag(tagData) {
    const tags = await this.getAllTags();
    const newTag = {
      id: uuid.v4(),
      ...tagData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    tags.push(newTag);
    await storage.write(this.tagsFile, tags);
    return newTag;
  }

  async updateTag(id, tagData) {
    const tags = await this.getAllTags();
    const index = tags.findIndex(t => t.id === id);
    if (index === -1) return null;

    const updatedTag = {
      ...tags[index],
      ...tagData,
      updatedAt: new Date().toISOString()
    };
    tags[index] = updatedTag;
    await storage.write(this.tagsFile, tags);
    return updatedTag;
  }

  async deleteTag(id) {
    const tags = await this.getAllTags();
    const filteredTags = tags.filter(t => t.id !== id);
    if (tags.length === filteredTags.length) return false;

    await storage.write(this.tagsFile, filteredTags);
    return true;
  }
}

module.exports = new BlogModel();
