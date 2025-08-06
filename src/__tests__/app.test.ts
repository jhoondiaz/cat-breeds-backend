import request from 'supertest';
import App from '../app';
import { DatabaseConfig } from '../config/database';

// Mock the database
jest.mock('../config/database');
const MockedDatabaseConfig = DatabaseConfig as jest.MockedClass<typeof DatabaseConfig>;

describe('App Integration Tests', () => {
  let app: App;
  let mockDatabase: any;

  beforeAll(async () => {
    // Setup mock database
    mockDatabase = {
      connect: jest.fn().mockResolvedValue(undefined),
      disconnect: jest.fn().mockResolvedValue(undefined),
      clearDatabase: jest.fn().mockResolvedValue(undefined)
    };
    
    MockedDatabaseConfig.getInstance = jest.fn().mockReturnValue(mockDatabase);
    
    // Create app instance
    app = new App();
  });

  describe('Root Endpoint', () => {
    it('should return API information', async () => {
      const response = await request(app.app)
        .get('/')
        .expect(200);

      expect(response.body).toEqual({
        success: true,
        message: 'Cat Breeds API Server',
        version: '1.0.0',
        documentation: '/api/health',
        endpoints: {
          breeds: '/api/breeds',
          breedById: '/api/breeds/:breed_id',
          searchBreeds: '/api/breeds/search?q=query',
          imagesByBreed: '/api/imagesbybreedid?breed_id=:breed_id',
          login: '/api/login',
          register: '/api/register',
          profile: '/api/profile'
        }
      });
    });
  });

  describe('Health Check Endpoint', () => {
    it('should return health status', async () => {
      const response = await request(app.app)
        .get('/api/health')
        .expect(200);

      expect(response.body).toEqual({
        success: true,
        message: 'Cat Breeds API is running',
        timestamp: expect.any(String),
        environment: expect.any(String)
      });
    });
  });

  describe('404 Handler', () => {
    it('should return 404 for non-existent routes', async () => {
      const response = await request(app.app)
        .get('/api/nonexistent')
        .expect(404);

      expect(response.body).toEqual({
        success: false,
        error: 'Route /api/nonexistent not found',
        statusCode: 404
      });
    });
  });

  describe('CORS Headers', () => {
    it('should include proper CORS headers', async () => {
      const response = await request(app.app)
        .get('/api/health')
        .expect(200);

      expect(response.headers['access-control-allow-origin']).toBeDefined();
    });
  });

  describe('Security Headers', () => {
    it('should include security headers from helmet', async () => {
      const response = await request(app.app)
        .get('/api/health')
        .expect(200);

      expect(response.headers['x-content-type-options']).toBe('nosniff');
      expect(response.headers['x-frame-options']).toBeDefined();
    });
  });
});