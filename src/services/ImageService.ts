import axios, { AxiosInstance } from 'axios';
import { ICatImage, IImageService } from '../interfaces';
import { ExternalApiError, ValidationError } from '../utils/errors';
import config from '../config';

export class ImageService implements IImageService {
  private readonly apiClient: AxiosInstance;

  constructor() {
    this.apiClient = axios.create({
      baseURL: config.catApi.baseUrl,
      headers: {
        'x-api-key': config.catApi.apiKey
      },
      timeout: 10000
    });
  }

  async getImagesByBreedId(breedId: string, limit: number = 10): Promise<ICatImage[]> {
    if (!breedId || breedId.trim() === '') {
      throw new ValidationError('Breed ID is required');
    }

    if (limit < 1 || limit > 100) {
      throw new ValidationError('Limit must be between 1 and 100');
    }

    try {
      const response = await this.apiClient.get('/images/search', {
        params: {
          breed_ids: breedId,
          limit,
          has_breeds: 1,
          order: 'RANDOM'
        }
      });
      
      return response.data;
    } catch (error: any) {
      console.error('Error fetching images by breed ID:', error.message);
      throw new ExternalApiError('Failed to fetch cat images from external API');
    }
  }

  // Additional method for getting image by specific image ID
  async getImageById(imageId: string): Promise<ICatImage | null> {
    if (!imageId || imageId.trim() === '') {
      throw new ValidationError('Image ID is required');
    }

    try {
      const response = await this.apiClient.get(`/images/${imageId}`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      console.error('Error fetching image by ID:', error.message);
      throw new ExternalApiError('Failed to fetch cat image from external API');
    }
  }

  // Method for getting random images
  async getRandomImages(limit: number = 10): Promise<ICatImage[]> {
    if (limit < 1 || limit > 100) {
      throw new ValidationError('Limit must be between 1 and 100');
    }

    try {
      const response = await this.apiClient.get('/images/search', {
        params: {
          limit,
          order: 'RANDOM'
        }
      });
      
      return response.data;
    } catch (error: any) {
      console.error('Error fetching random images:', error.message);
      throw new ExternalApiError('Failed to fetch random cat images from external API');
    }
  }
}