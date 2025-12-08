const response = require('../../utils/response');
const FileStorage = require('../../utils/fileStorage');

class UploadController {
  constructor() {
    // Bind methods to preserve 'this' context when used as callbacks
    this.uploadImage = this.uploadImage.bind(this);
    this.deleteImage = this.deleteImage.bind(this);
  }

  /**
   * @route   POST /api/settings/upload
   * @desc    Upload an image
   * @access  Public (should be protected)
   */
  async uploadImage(req, res, next) {
    try {
      if (!req.file) {
        return next(new Error('No file uploaded'));
      }
      
      // Construct the URL
      // Assuming the server is running on the same host/port or behind a proxy
      // For now, we return a relative path or a full URL if we knew the host
      // Ideally, config should have the base URL.
      // We'll return the path relative to the server root, e.g., /uploads/filename.jpg
      
      const fileUrl = `/uploads/${req.file.filename}`;
      
      return response.success(res, { url: fileUrl }, 'Image uploaded successfully');
    } catch (err) {
      next(err);
    }
  }

  /**
   * @route   DELETE /api/settings/upload
   * @desc    Delete an uploaded image
   * @access  Public (should be protected)
   */
  async deleteImage(req, res, next) {
    try {
      const { url } = req.body;
      
      if (!url) {
        return next(new Error('Image URL is required'));
      }
      
      const deleted = await FileStorage.deleteUploadedImage(url);
      
      if (deleted) {
        return response.success(res, { deleted: true }, 'Image deleted successfully');
      } else {
        return response.success(res, { deleted: false }, 'Image not found or already deleted');
      }
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new UploadController();