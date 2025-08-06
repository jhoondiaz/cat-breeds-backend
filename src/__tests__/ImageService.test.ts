import { ImageService } from '../services/ImageService';
import { ExternalApiError, ValidationError } from '../utils/errors';
import axios from 'axios';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('ImageService', () => {
  let imageService: ImageService;
  let mockAxiosInstance: any;

  beforeEach(() => {
    // Create mock axios instance
    mockAxiosInstance = {
      get: jest.fn(),
    };
    
    // Mock axios.create to return our mock instance
    mockedAxios.create = jest.fn(() => mockAxiosInstance);
    
    imageService = new ImageService();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getImagesByBreedId', () => {
    it('should return images for a valid breed ID', async () => {
      // Arrange
      const breedId = 'abys';
      const limit = 5;
      const mockImages = [
        {
          id: 'image1',
          url: 'https://example.com/image1.jpg',
          width: 800,
          height: 600,
          breeds: []
        }
      ];
      mockAxiosInstance.get.mockResolvedValue({ data: mockImages });

      // Act
      const result = await imageService.getImagesByBreedId(breedId, limit);

      // Assert
      expect(result).toEqual(mockImages);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/images/search', {
        params: {
          breed_ids: breedId,
          limit,
          has_breeds: 1,
          order: 'RANDOM'
        }
      });
    });

    it('should throw ValidationError for empty breed ID', async () => {
      // Act & Assert
      await expect(imageService.getImagesByBreedId('', 5)).rejects.toThrow(ValidationError);
      await expect(imageService.getImagesByBreedId('', 5)).rejects.toThrow(
        'Breed ID is required'
      );
    });

    it('should throw ValidationError for invalid limit', async () => {
      // Act & Assert
      await expect(imageService.getImagesByBreedId('abys', 0)).rejects.toThrow(ValidationError);
      await expect(imageService.getImagesByBreedId('abys', 101)).rejects.toThrow(ValidationError);
    });

    it('should use default limit when not provided', async () => {
      // Arrange
      const breedId = 'abys';
      const mockImages = [];
      mockAxiosInstance.get.mockResolvedValue({ data: mockImages });

      // Act
      await imageService.getImagesByBreedId(breedId);

      // Assert
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/images/search', {
        params: {
          breed_ids: breedId,
          limit: 10,
          has_breeds: 1,
          order: 'RANDOM'
        }
      });
    });

    it('should throw ExternalApiError when API call fails', async () => {
      // Arrange
      const breedId = 'abys';
      mockAxiosInstance.get.mockRejectedValue(new Error('API Error'));

      // Act & Assert
      await expect(imageService.getImagesByBreedId(breedId)).rejects.toThrow(ExternalApiError);
    });
  });

  describe('getImageById', () => {
    it('should return image by ID', async () => {
      // Arrange
      const imageId = 'image123';
      const mockImage = {
        id: imageId,
        url: 'https://example.com/image.jpg',
        width: 800,
        height: 600,
        breeds: []
      };
      mockAxiosInstance.get.mockResolvedValue({ data: mockImage });

      // Act
      const result = await imageService.getImageById(imageId);

      // Assert
      expect(result).toEqual(mockImage);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith(`/images/${imageId}`);
    });

    it('should return null when image is not found', async () => {
      // Arrange
      const imageId = 'nonexistent';
      mockAxiosInstance.get.mockRejectedValue({
        response: { status: 404 }
      });

      // Act
      const result = await imageService.getImageById(imageId);

      // Assert
      expect(result).toBeNull();
    });

    it('should throw ValidationError for empty image ID', async () => {
      // Act & Assert
      await expect(imageService.getImageById('')).rejects.toThrow(ValidationError);
    });
  });

  describe('getRandomImages', () => {
    it('should return random images', async () => {
      // Arrange
      const limit = 5;
      const mockImages = [
        {
          id: 'random1',
          url: 'https://example.com/random1.jpg',
          width: 800,
          height: 600,
          breeds: []
        }
      ];
      mockAxiosInstance.get.mockResolvedValue({ data: mockImages });

      // Act
      const result = await imageService.getRandomImages(limit);

      // Assert
      expect(result).toEqual(mockImages);
      expect(mockAxiosInstance.get).toHaveBeenCalledWith('/images/search', {
        params: {
          limit,
          order: 'RANDOM'
        }
      });
    });

    it('should throw ValidationError for invalid limit', async () => {
      // Act & Assert
      await expect(imageService.getRandomImages(0)).rejects.toThrow(ValidationError);
      await expect(imageService.getRandomImages(101)).rejects.toThrow(ValidationError);
    });
  });
});