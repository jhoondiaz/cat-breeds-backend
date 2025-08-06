import { Request, Response, NextFunction } from 'express';
import { ImageService } from '../services';
import { ResponseUtil } from '../utils/helpers';
import { ValidationError } from '../utils/errors';

export class ImageController {
  private imageService: ImageService;

  constructor() {
    this.imageService = new ImageService();
  }

  /**
   * GET /imagesbybreedid
   * Retrieve images associated with a specific cat breed
   */
  getImagesByBreedId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const breedId = req.query.breed_id as string;
      const limit = parseInt(req.query.limit as string) || 10;

      if (!breedId || breedId.trim() === '') {
        throw new ValidationError('Breed ID query parameter is required');
      }

      if (limit < 1 || limit > 100) {
        throw new ValidationError('Limit must be between 1 and 100');
      }

      const images = await this.imageService.getImagesByBreedId(breedId.trim(), limit);
      
      res.status(200).json(
        ResponseUtil.success(
          images, 
          `Retrieved ${images.length} images for breed "${breedId}"`
        )
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /images/:image_id
   * Retrieve a specific image by ID (additional endpoint)
   */
  getImageById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { image_id } = req.params;

      if (!image_id || image_id.trim() === '') {
        throw new ValidationError('Image ID is required');
      }

      const image = await this.imageService.getImageById(image_id);
      
      if (!image) {
        res.status(404).json(
          ResponseUtil.error('Image not found', 404)
        );
        return;
      }

      res.status(200).json(
        ResponseUtil.success(image, 'Image retrieved successfully')
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /images/random
   * Retrieve random cat images (additional endpoint)
   */
  getRandomImages = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;

      if (limit < 1 || limit > 100) {
        throw new ValidationError('Limit must be between 1 and 100');
      }

      const images = await this.imageService.getRandomImages(limit);
      
      res.status(200).json(
        ResponseUtil.success(
          images, 
          `Retrieved ${images.length} random cat images`
        )
      );
    } catch (error) {
      next(error);
    }
  };
}