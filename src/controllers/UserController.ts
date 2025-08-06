import { Request, Response, NextFunction } from 'express';
import { UserService } from '../services';
import { ResponseUtil } from '../utils/helpers';
import { AuthenticatedRequest } from '../middlewares/auth';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  /**
   * POST /login
   * Authenticate user and return JWT token
   */
  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password } = req.body;

      const authResponse = await this.userService.login({ email, password });
      
      res.status(200).json(
        ResponseUtil.success(authResponse, 'Login successful')
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /register
   * Register a new user
   */
  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password, userName, firstName, lastName } = req.body;

      const authResponse = await this.userService.register({
        email,
        password,
        userName,
        firstName,
        lastName
      });
      
      res.status(201).json(
        ResponseUtil.success(authResponse, 'User registered successfully')
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /profile
   * Get current user profile (protected route)
   */
  getProfile = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user?.id) {
        res.status(401).json(
          ResponseUtil.error('User not authenticated', 401)
        );
        return;
      }

      const user = await this.userService.getUserById(req.user.id);
      
      res.status(200).json(
        ResponseUtil.success(user, 'User profile retrieved successfully')
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * GET /users/:id
   * Get user by ID (admin or self access)
   */
  getUserById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;

      const user = await this.userService.getUserById(id);
      
      res.status(200).json(
        ResponseUtil.success(user, 'User retrieved successfully')
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * POST /logout
   * Logout user (client-side token removal, server acknowledges)
   */
  logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      // In a stateless JWT system, logout is primarily handled client-side
      // Server can acknowledge the logout request
      res.status(200).json(
        ResponseUtil.success(null, 'Logout successful')
      );
    } catch (error) {
      next(error);
    }
  };

  /**
   * PUT /profile
   * Update user profile (protected route)
   */
  updateProfile = async (req: AuthenticatedRequest, res: Response, next: NextFunction): Promise<void> => {
    try {
      if (!req.user?.id) {
        res.status(401).json(
          ResponseUtil.error('User not authenticated', 401)
        );
        return;
      }

      // This would require additional service methods for updating user data
      // For now, return current profile
      const user = await this.userService.getUserById(req.user.id);
      
      res.status(200).json(
        ResponseUtil.success(user, 'Profile update feature coming soon')
      );
    } catch (error) {
      next(error);
    }
  };
}