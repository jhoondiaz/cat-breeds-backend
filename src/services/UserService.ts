import { User, IUserDocument } from '../models';
import { 
  IUser, 
  IUserService, 
  ILoginRequest, 
  IRegisterRequest, 
  IAuthResponse, 
  IUserResponse 
} from '../interfaces';
import { 
  ValidationError, 
  UnauthorizedError, 
  ConflictError, 
  NotFoundError 
} from '../utils/errors';
import { JwtUtil, ValidationUtil } from '../utils/helpers';

export class UserService implements IUserService {
  
  async register(userData: IRegisterRequest): Promise<IAuthResponse> {
    // Validate input data
    this.validateRegistrationData(userData);

    // Check if user already exists
    const existingUser = await User.findOne({ $or: [
      { email: userData.email.toLowerCase() },
      { userName: userData.userName }
    ] });
    if (existingUser) {
      throw new ConflictError('User with this email or username already exists');
    }

    try {
      // Create new user
      const user = new User({
        email: userData.email.toLowerCase(),
        password: userData.password,
        userName: userData.userName,
        firstName: ValidationUtil.sanitizeString(userData.firstName),
        lastName: ValidationUtil.sanitizeString(userData.lastName)
      });

      const savedUser = await user.save();
      const userResponse = this.mapToUserResponse(savedUser);
      const token = JwtUtil.generateToken(userResponse);

      return {
        user: userResponse,
        token
      };
    } catch (error: any) {
      console.error('Error registering user:', error.message);
      throw new ValidationError('Failed to register user');
    }
  }

  async login(credentials: ILoginRequest): Promise<IAuthResponse> {
    // Validate input data
    this.validateLoginData(credentials);

    // Find user by email
    const user = await User.findOne({ email: credentials.email.toLowerCase() });
    if (!user) {
      throw new UnauthorizedError('Invalid email');
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(credentials.password);
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const userResponse = this.mapToUserResponse(user);
    const token = JwtUtil.generateToken(userResponse);

    return {
      user: userResponse,
      token
    };
  }

  async findByEmail(email: string): Promise<IUser | null> {
    if (!email || !ValidationUtil.isValidEmail(email)) {
      throw new ValidationError('Valid email is required');
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    return user ? this.mapToUser(user) : null;
  }

  async findById(id: string): Promise<IUser | null> {
    if (!id || id.trim() === '') {
      throw new ValidationError('User ID is required');
    }

    try {
      const user = await User.findById(id);
      return user ? this.mapToUser(user) : null;
    } catch (error: any) {
      if (error.name === 'CastError') {
        throw new ValidationError('Invalid user ID format');
      }
      throw error;
    }
  }

  async getUserById(id: string): Promise<IUserResponse> {
    const user = await this.findById(id);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    
    return {
      id: user._id!,
      email: user.email,
      userName: user.userName,
      firstName: user.firstName,
      lastName: user.lastName,
      createdAt: user.createdAt!,
      updatedAt: user.updatedAt!
    };
  }

  private validateRegistrationData(userData: IRegisterRequest): void {
    const { email, password, userName, firstName, lastName } = userData;

    if (!email || !ValidationUtil.isValidEmail(email)) {
      throw new ValidationError('Valid email is required');
    }

    if (!password || !ValidationUtil.isValidPassword(password)) {
      throw new ValidationError('Password must be at least 6 characters long');
    }

    if (!userName || userName.trim().length === 0) {
      throw new ValidationError('User name is required');
    }

    if (!firstName || firstName.trim().length === 0) {
      throw new ValidationError('First name is required');
    }

    if (!lastName || lastName.trim().length === 0) {
      throw new ValidationError('Last name is required');
    }

    if (firstName.length > 50) {
      throw new ValidationError('First name cannot exceed 50 characters');
    }

    if (lastName.length > 50) {
      throw new ValidationError('Last name cannot exceed 50 characters');
    }
  }

  private validateLoginData(credentials: ILoginRequest): void {
    const { email, password } = credentials;

    if (!email || !ValidationUtil.isValidEmail(email)) {
      throw new ValidationError('Valid email is required');
    }

    if (!password || password.trim().length === 0) {
      throw new ValidationError('Password is required');
    }
  }

  private mapToUser(userDoc: IUserDocument): IUser {
    return {
      _id: userDoc._id?.toString(),
      email: userDoc.email,
      password: userDoc.password,
      userName: userDoc.userName,
      firstName: userDoc.firstName,
      lastName: userDoc.lastName,
      createdAt: userDoc.createdAt,
      updatedAt: userDoc.updatedAt
    };
  }

  private mapToUserResponse(userDoc: IUserDocument): IUserResponse {
    return {
      id: userDoc._id?.toString() || '',
      email: userDoc.email,
      userName: userDoc.userName,
      firstName: userDoc.firstName,
      lastName: userDoc.lastName,
      createdAt: userDoc.createdAt!,
      updatedAt: userDoc.updatedAt!
    };
  }
}