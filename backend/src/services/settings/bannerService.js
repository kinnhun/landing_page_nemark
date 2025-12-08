const BaseService = require('../../helpers/baseService');
const bannerModel = require('../../models/settings/bannerModel');
const ValidationHelper = require('../../helpers/validation');
const { ValidationError } = require('../../utils/errors');

class BannerService extends BaseService {
  constructor() {
    super(bannerModel);
  }

  validateSettings(data) {
    ValidationHelper.validateObject(data, 'banner settings');

    if (data.slides !== undefined) {
      if (!Array.isArray(data.slides)) {
        throw new ValidationError('Slides must be an array');
      }
      // Simple validation for each slide
      data.slides.forEach((slide, index) => {
        if (!slide.id) throw new ValidationError(`Slide ${index + 1} must have an ID`);
        // Optional: Validate colors if present
        if (slide.titleColor) ValidationHelper.validateString(slide.titleColor, `Slide ${index + 1} titleColor`);
        if (slide.descriptionColor) ValidationHelper.validateString(slide.descriptionColor, `Slide ${index + 1} descriptionColor`);
      });
    }

    if (data.title !== undefined) {
      ValidationHelper.validateString(data.title, 'title');
    }

    if (data.description !== undefined) {
      ValidationHelper.validateString(data.description, 'description');
    }

    return true;
  }
}

module.exports = new BannerService();

