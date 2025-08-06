import { UserService } from '../services/UserService';
import { User } from '../models/User';
import { ValidationError, UnauthorizedError, ConflictError } from '../utils/errors';
import { JwtUtil } from '../utils/helpers';

// Mock dependencies
jest.mock('../models/User');
jest.mock('../utils/helpers');

const MockedUser = User as jest.MockedClass<typeof User>;
const MockedJwtUtil = JwtUtil as jest.Mocked<typeof JwtUtil>;

describe('UserService', () => {
  let userService: UserService;
  let mockUser: any;

  beforeEach(() => {
    userService = new UserService();
    
    // Create mock user document
    mockUser = {
      _id: 'user123',
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
      password: 'hashedpassword',
      createdAt: new Date(),
      updatedAt: new Date(),
      comparePassword: jest.fn(),
      save: jest.fn()
    };

    // Reset all mocks
    jest.clearAllMocks();
  });

  describe('register', () => {
    const validRegistrationData = {
      email: 'test@example.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe'
    };

    it('should register a new user successfully', async () => {
      // Arrange
      MockedUser.findOne = jest.fn().mockResolvedValue(null);
      MockedUser.prototype.save = jest.fn().mockResolvedValue(mockUser);
      MockedJwtUtil.generateToken = jest.fn().mockReturnValue('mock-jwt-token');

      // Act
      const result = await userService.register(validRegistrationData);

      // Assert
      expect(result).toEqual({
        user: {
          id: mockUser._id,
          email: mockUser.email,
          firstName: mockUser.firstName,
          lastName: mockUser.lastName,
          createdAt: mockUser.createdAt,
          updatedAt: mockUser.updatedAt
        },
        token: 'mock-jwt-token'
      });
      expect(MockedUser.findOne).toHaveBeenCalledWith({ email: 'test@example.com' });
    });

    it('should throw ConflictError when user already exists', async () => {
      // Arrange
      MockedUser.findOne = jest.fn().mockResolvedValue(mockUser);

      // Act & Assert
      await expect(userService.register(validRegistrationData)).rejects.toThrow(ConflictError);
      await expect(userService.register(validRegistrationData)).rejects.toThrow(
        'User with this email already exists'
      );
    });

    it('should throw ValidationError for invalid email', async () => {
      // Arrange
      const invalidData = { ...validRegistrationData, email: 'invalid-email' };

      // Act & Assert
      await expect(userService.register(invalidData)).rejects.toThrow(ValidationError);
    });

    it('should throw ValidationError for short password', async () => {
      // Arrange
      const invalidData = { ...validRegistrationData, password: '123' };

      // Act & Assert
      await expect(userService.register(invalidData)).rejects.toThrow(ValidationError);
    });

    it('should throw ValidationError for empty firstName', async () => {
      // Arrange
      const invalidData = { ...validRegistrationData, firstName: '' };

      // Act & Assert
      await expect(userService.register(invalidData)).rejects.toThrow(ValidationError);
    });
  });

  describe('login', () => {
    const validLoginData = {
      email: 'test@example.com',
      password: 'password123'
    };

    it('should login user successfully with valid credentials', async () => {
      // Arrange
      mockUser.comparePassword.mockResolvedValue(true);
      MockedUser.findOne = jest.fn().mockResolvedValue(mockUser);
      MockedJwtUtil.generateToken = jest.fn().mockReturnValue('mock-jwt-token');

      // Act
      const result = await userService.login(validLoginData);

      // Assert
      expect(result).toEqual({
        user: {
          id: mockUser._id,
          email: mockUser.email,
          firstName: mockUser.firstName,
          lastName: mockUser.lastName,
          createdAt: mockUser.createdAt,
          updatedAt: mockUser.updatedAt
        },
        token: 'mock-jwt-token'
      });
      expect(mockUser.comparePassword).toHaveBeenCalledWith('password123');
    });

    it('should throw UnauthorizedError when user does not exist', async () => {
      // Arrange
      MockedUser.findOne = jest.fn().mockResolvedValue(null);

      // Act & Assert
      await expect(userService.login(validLoginData)).rejects.toThrow(UnauthorizedError);
      await expect(userService.login(validLoginData)).rejects.toThrow(
        'Invalid email or password'
      );
    });

    it('should throw UnauthorizedError when password is incorrect', async () => {
      // Arrange
      mockUser.comparePassword.mockResolvedValue(false);
      MockedUser.findOne = jest.fn().mockResolvedValue(mockUser);

      // Act & Assert
      await expect(userService.login(validLoginData)).rejects.toThrow(UnauthorizedError);
    });

    it('should throw ValidationError for invalid email format', async () => {
      // Arrange
      const invalidData = { ...validLoginData, email: 'invalid-email' };

      // Act & Assert
      await expect(userService.login(invalidData)).rejects.toThrow(ValidationError);
    });
  });

  describe('findByEmail', () => {
    it('should return user when found', async () => {
      // Arrange
      MockedUser.findOne = jest.fn().mockResolvedValue(mockUser);

      // Act
      const result = await userService.findByEmail('test@example.com');

      // Assert
      expect(result).toEqual({
        _id: mockUser._id,
        email: mockUser.email,
        firstName: mockUser.firstName,
        lastName: mockUser.lastName,
        password: mockUser.password,
        createdAt: mockUser.createdAt,
        updatedAt: mockUser.updatedAt
      });
    });

    it('should return null when user not found', async () => {
      // Arrange
      MockedUser.findOne = jest.fn().mockResolvedValue(null);

      // Act
      const result = await userService.findByEmail('nonexistent@example.com');

      // Assert
      expect(result).toBeNull();
    });

    it('should throw ValidationError for invalid email', async () => {
      // Act & Assert
      await expect(userService.findByEmail('invalid-email')).rejects.toThrow(ValidationError);
    });
  });

  describe('findById', () => {
    it('should return user when found', async () => {
      // Arrange
      MockedUser.findById = jest.fn().mockResolvedValue(mockUser);

      // Act
      const result = await userService.findById('user123');

      // Assert
      expect(result).toEqual({
        _id: mockUser._id,
        email: mockUser.email,
        firstName: mockUser.firstName,
        lastName: mockUser.lastName,
        password: mockUser.password,
        createdAt: mockUser.createdAt,
        updatedAt: mockUser.updatedAt
      });
    });

    it('should return null when user not found', async () => {
      // Arrange
      MockedUser.findById = jest.fn().mockResolvedValue(null);

      // Act
      const result = await userService.findById('nonexistent');

      // Assert
      expect(result).toBeNull();
    });

    it('should throw ValidationError for empty ID', async () => {
      // Act & Assert
      await expect(userService.findById('')).rejects.toThrow(ValidationError);
    });
  });
});