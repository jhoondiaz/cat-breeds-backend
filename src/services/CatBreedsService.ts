import axios, { AxiosInstance } from 'axios';
import { ICatBreed, ICatBreedsService } from '../interfaces';
import { ExternalApiError, NotFoundError } from '../utils/errors';
import config from '../config';

export class CatBreedsService implements ICatBreedsService {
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

  async getAllBreeds(): Promise<ICatBreed[]> {
    try {
      const response = await this.apiClient.get('/breeds');
      return response.data;
    } catch (error: any) {
      console.error('Error fetching all breeds:', error.message);
      throw new ExternalApiError('Failed to fetch cat breeds from external API');
    }
  }

  async getBreedById(breedId: string): Promise<ICatBreed | null> {
    try {
      const response = await this.apiClient.get(`/breeds/${breedId}`);
      return response.data;
    } catch (error: any) {
      if (error.response?.status === 404) {
        throw new NotFoundError(`Cat breed with ID '${breedId}' not found`);
      }
      console.error('Error fetching breed by ID:', error.message);
      throw new ExternalApiError('Failed to fetch cat breed from external API');
    }
  }

  async searchBreeds(query: string): Promise<ICatBreed[]> {
    try {
      const response = await this.apiClient.get('/breeds/search', {
        params: { q: query }
      });
      return response.data;
    } catch (error: any) {
      console.error('Error searching breeds:', error.message);
      throw new ExternalApiError('Failed to search cat breeds from external API');
    }
  }

  // Additional method for getting breeds with pagination
  async getBreedsWithPagination(page: number = 0, limit: number = 10): Promise<ICatBreed[]> {
    try {
      const response = await this.apiClient.get('/breeds', {
        params: {
          page,
          limit
        }
      });
      return response.data;
    } catch (error: any) {
      console.error('Error fetching breeds with pagination:', error.message);
      throw new ExternalApiError('Failed to fetch paginated cat breeds from external API');
    }
  }
}