const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blogController');
const upload = require('../middleware/upload');

// --- Posts ---
router.get('/posts', blogController.getAllPosts.bind(blogController));
router.get('/posts/:id', blogController.getPostById.bind(blogController));
router.get('/posts/slug/:slug', blogController.getPostBySlug.bind(blogController));
router.post('/posts', blogController.createPost.bind(blogController));
router.put('/posts/:id', blogController.updatePost.bind(blogController));
router.delete('/posts/:id', blogController.deletePost.bind(blogController));

// --- Uploads ---
router.post(
  '/upload',
  upload.single('image'),
  blogController.uploadImage.bind(blogController)
);

// --- Categories ---
router.get('/categories', blogController.getAllCategories.bind(blogController));
router.post('/categories', blogController.createCategory.bind(blogController));
router.put('/categories/:id', blogController.updateCategory.bind(blogController));
router.delete('/categories/:id', blogController.deleteCategory.bind(blogController));

// --- Tags ---
router.get('/tags', blogController.getAllTags.bind(blogController));
router.post('/tags', blogController.createTag.bind(blogController));
router.put('/tags/:id', blogController.updateTag.bind(blogController));
router.delete('/tags/:id', blogController.deleteTag.bind(blogController));

module.exports = router;
