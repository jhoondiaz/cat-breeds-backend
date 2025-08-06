import { Request, Response, NextFunction } from 'express';
import { CatBreedsService } from '../services';
import { ResponseUtil } from '../utils/helpers';
import { ValidationError } from '../utils/errors';

export class CatBreedsController {
  private catBreedsService: CatBreedsService;

  constructor() {
    this.catBreedsService = new CatBreedsService();
  }

  /**
   * GET /breeds
   * Retrieve all cat breeds
   */
  getAllBreeds = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 20;

      let breeds;
      
      if (req.query.page !== undefined || req.query.limit !== undefined) {
        breeds = await this.catBreedsService.getBreedsWithPagination(page, limit);
      } else {
        breeds = await this.catBreedsService.getAllBreeds();
      }

      res.status(200).json(
        ResponseUtil.success(breeds, 'Cat breeds retrieved successfully')
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /breeds/:breed_id
   * Retrieve a specific cat breed by ID
   */
  getBreedById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { breed_id } = req.params;

      if (!breed_id || breed_id.trim() === '') {
        throw new ValidationError('Breed ID is required');
      }

      const breed = await this.catBreedsService.getBreedById(breed_id);
      
      res.status(200).json(
        ResponseUtil.success(breed, 'Cat breed retrieved successfully')
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /breeds/search
   * Search cat breeds by query parameters
   */
  searchBreeds = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const query = req.query.q as string;

      if (!query || query.trim() === '') {
        throw new ValidationError('Search query parameter "q" is required');
      }

      const breeds = await this.catBreedsService.searchBreeds(query.trim());
      
      res.status(200).json(
        ResponseUtil.success(
          breeds, 
          `Found ${breeds.length} cat breeds matching "${query}"`
        )
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /breeds/random
   * Get random cat breeds (additional endpoint)
   */
  getRandomBreeds = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const limit = parseInt(req.query.limit as string) || 5;
      
      if (limit < 1 || limit > 50) {
        throw new ValidationError('Limit must be between 1 and 50');
      }

      const allBreeds = await this.catBreedsService.getAllBreeds();
      const shuffled = allBreeds.sort(() => 0.5 - Math.random());
      const randomBreeds = shuffled.slice(0, limit);
      
      res.status(200).json(
        ResponseUtil.success(randomBreeds, `Retrieved ${randomBreeds.length} random cat breeds`)
      );
    } catch (error) {
      next(error);
    }
  };
}