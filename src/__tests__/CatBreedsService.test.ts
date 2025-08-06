import { CatBreedsService } from '../services/CatBreedsService';
import { ExternalApiError, NotFoundError } from '../utils/errors';
import axios from 'axios';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('CatBreedsService', () => {
  let catBreedsService: CatBreedsService;
  let mockAxiosInstance: any;

  beforeEach(() => {
    // Create mock axios instance
    mockAxiosInstance = {
      get: jest.fn(),
    };
    
    // Mock axios.create to return our mock instance
    mockedAxios.create = jest.fn(() => mockAxiosInstance);
    
    catBreedsService = new CatBreedsService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAllBreeds', () => {
    it('should return all cat breeds successfully', async () => {
      // Arrange
      const mockBreeds = [
        { id: 'abys', name: 'Abyssinian', temperament: 'Active, Energetic' },
        { id: 'aege', name: 'Aegean', temperament: 'Affectionate, Social' }
      ];
      mockAxiosInstance.get.mockResolvedValue({ data: mockBreeds });

      // Act
      const result = await catBreedsService.getAllBreeds();

      // Assert
      expect(result).toEqual(mockBreeds);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/breeds');
    });

    it('should throw ExternalApiError when API call fails', async () => {
      // Arrange
      mockAxiosInstance.get.mockRejectedValue(new Error('API Error'));

      // Act & Assert
      await expect(catBreedsService.getAllBreeds()).rejects.toThrow(ExternalApiError);
      await expect(catBreedsService.getAllBreeds()).rejects.toThrow(
        'Failed to fetch cat breeds from external API'
      );
    });
  });

  describe('getBreedById', () => {
    it('should return a specific breed by ID', async () => {
      // Arrange
      const breedId = 'abys';
      const mockBreed = { id: 'abys', name: 'Abyssinian', temperament: 'Active, Energetic' };
      mockAxiosInstance.get.mockResolvedValue({ data: mockBreed });

      // Act
      const result = await catBreedsService.getBreedById(breedId);

      // Assert
      expect(result).toEqual(mockBreed);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith(`/breeds/${breedId}`);
    });

    it('should throw NotFoundError when breed is not found', async () => {
      // Arrange
      const breedId = 'nonexistent';
      mockAxiosInstance.get.mockRejectedValue({
        response: { status: 404 }
      });

      // Act & Assert
      await expect(catBreedsService.getBreedById(breedId)).rejects.toThrow(NotFoundError);
      await expect(catBreedsService.getBreedById(breedId)).rejects.toThrow(
        `Cat breed with ID '${breedId}' not found`
      );
    });

    it('should throw ExternalApiError for other API errors', async () => {
      // Arrange
      const breedId = 'abys';
      mockAxiosInstance.get.mockRejectedValue(new Error('Server Error'));

      // Act & Assert
      await expect(catBreedsService.getBreedById(breedId)).rejects.toThrow(ExternalApiError);
    });
  });

  describe('searchBreeds', () => {
    it('should return breeds matching the search query', async () => {
      // Arrange
      const query = 'persian';
      const mockBreeds = [
        { id: 'pers', name: 'Persian', temperament: 'Affectionate, Loyal' }
      ];
      mockAxiosInstance.get.mockResolvedValue({ data: mockBreeds });

      // Act
      const result = await catBreedsService.searchBreeds(query);

      // Assert
      expect(result).toEqual(mockBreeds);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/breeds/search', {
        params: { q: query }
      });
    });

    it('should throw ExternalApiError when search fails', async () => {
      // Arrange
      const query = 'persian';
      mockAxiosInstance.get.mockRejectedValue(new Error('Search Error'));

      // Act & Assert
      await expect(catBreedsService.searchBreeds(query)).rejects.toThrow(ExternalApiError);
    });
  });

  describe('getBreedsWithPagination', () => {
    it('should return paginated breeds', async () => {
      // Arrange
      const page = 1;
      const limit = 5;
      const mockBreeds = [
        { id: 'abys', name: 'Abyssinian' },
        { id: 'aege', name: 'Aegean' }
      ];
      mockAxiosInstance.get.mockResolvedValue({ data: mockBreeds });

      // Act
      const result = await catBreedsService.getBreedsWithPagination(page, limit);

      // Assert
      expect(result).toEqual(mockBreeds);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/breeds', {
        params: { page, limit }
      });
    });
  });
});