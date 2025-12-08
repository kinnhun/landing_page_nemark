const fs = require('fs').promises;
const path = require('path');

class FileStorage {
  constructor(dataDir) {
    this.dataDir = dataDir;
  }

  /**
   * Ensure directory exists
   */
  async ensureDir() {
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
    } catch (err) {
      console.error('Error creating data directory:', err);
      throw err;
    }
  }

  /**
   * Get file path
   */
  getFilePath(filename) {
    return path.join(this.dataDir, filename);
  }

  /**
   * Read JSON file
   */
  async read(filename) {
    try {
      const filePath = this.getFilePath(filename);
      const data = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch (err) {
      if (err.code === 'ENOENT') {
        return null; // File not found
      }
      throw err;
    }
  }

  /**
   * Write JSON file
   */
  async write(filename, data) {
    try {
      await this.ensureDir();
      const filePath = this.getFilePath(filename);
      const jsonData = JSON.stringify(data, null, 2);
      await fs.writeFile(filePath, jsonData, 'utf-8');
      return data;
    } catch (err) {
      console.error('Error writing file:', err);
      throw err;
    }
  }

  /**
   * Check if file exists
   */
  async exists(filename) {
    try {
      const filePath = this.getFilePath(filename);
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Delete file
   */
  async delete(filename) {
    try {
      const filePath = this.getFilePath(filename);
      await fs.unlink(filePath);
      return true;
    } catch (err) {
      if (err.code === 'ENOENT') {
        return false; // File not found
      }
      throw err;
    }
  }

  /**
   * List all files in directory
   */
  async list() {
    try {
      await this.ensureDir();
      const files = await fs.readdir(this.dataDir);
      return files.filter(file => file.endsWith('.json'));
    } catch (err) {
      console.error('Error listing files:', err);
      throw err;
    }
  }

  /**
   * Delete uploaded image file from public/uploads directory
   * @param {string} imageUrl - URL or filename of the image
   * @returns {Promise<boolean>} - true if deleted, false if not found
   */
  static async deleteUploadedImage(imageUrl) {
    try {
      if (!imageUrl) return false;
      
      // Extract filename from URL
      // Handle both /uploads/filename.jpg and full URLs
      let filename = imageUrl;
      if (imageUrl.includes('/uploads/')) {
        filename = imageUrl.split('/uploads/').pop();
      }
      
      // Construct the full path to the file
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      const filePath = path.join(uploadsDir, filename);
      
      // Check if file exists before deleting
      try {
        await fs.access(filePath);
        await fs.unlink(filePath);
        console.log(`Deleted image: ${filename}`);
        return true;
      } catch (err) {
        if (err.code === 'ENOENT') {
          console.log(`Image not found: ${filename}`);
          return false;
        }
        throw err;
      }
    } catch (err) {
      console.error('Error deleting image:', err);
      return false;
    }
  }

  /**
   * Extract all image URLs from HTML content
   * @param {string} htmlContent - HTML content to extract images from
   * @returns {Array<string>} - Array of image URLs
   */
  static extractImagesFromContent(htmlContent) {
    if (!htmlContent) return [];
    
    const imageUrls = [];
    // Match img src attributes and figure data-url attributes
    const imgRegex = /<img[^>]+src="([^">]+)"/g;
    const figureRegex = /data-url="([^">]+)"/g;
    
    let match;
    while ((match = imgRegex.exec(htmlContent)) !== null) {
      const url = match[1];
      // Only include our uploaded images (contains /uploads/)
      if (url.includes('/uploads/')) {
        imageUrls.push(url);
      }
    }
    
    while ((match = figureRegex.exec(htmlContent)) !== null) {
      const url = match[1];
      if (url.includes('/uploads/')) {
        imageUrls.push(url);
      }
    }
    
    return [...new Set(imageUrls)]; // Remove duplicates
  }
}

module.exports = FileStorage;
