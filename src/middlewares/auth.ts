import { Request, Response, NextFunction } from 'express';
import { JwtUtil } from '../utils/helpers';
import { UnauthorizedError } from '../utils/errors';
import { UserService } from '../services';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

export const authMiddleware = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = JwtUtil.extractTokenFromHeader(req.headers.authorization);
    const apikey = req.headers['x-api-key'];

    if (!token && !apikey) {
      throw new UnauthorizedError('No token or API key provided');
    }

    const decoded = JwtUtil.verifyToken(token);
    
    // Verify user still exists
    const userService = new UserService();
    const user = await userService.findById(decoded.id);
    
    if (!user || apikey != process.env.BACKEND_API_KEY) {
      throw new UnauthorizedError('User no longer exists');
    }

    req.user = {
      id: decoded.id,
      email: decoded.email
    };

    next();
  } catch (error: any) {
    next(new UnauthorizedError(error.message || 'Authentication failed'));
  }
};

export const optionalAuth = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = JwtUtil.extractTokenFromHeader(authHeader);
      const decoded = JwtUtil.verifyToken(token);
      
      req.user = {
        id: decoded.id,
        email: decoded.email
      };
    }

    next();
  } catch (error) {
    // For optional auth, we don't throw errors, just continue without user
    next();
  }
};