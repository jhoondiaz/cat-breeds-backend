import { Router } from 'express';
import { UserController } from '../controllers';
import { validateLogin, validateRegistration } from '../middlewares/validation';
import { authMiddleware } from '../middlewares/auth';

const router = Router();
const userController = new UserController();

/**
 * @route   POST /login
 * @desc    Authenticate user and get token
 * @access  Public
 */
router.post('/login', validateLogin, userController.login);

/**
 * @route   POST /register
 * @desc    Register a new user
 * @access  Public
 */
router.post('/register', validateRegistration, userController.register);

/**
 * @route   POST /logout
 * @desc    Logout user
 * @access  Public
 */
router.post('/logout', userController.logout);

/**
 * @route   GET /profile
 * @desc    Get current user profile
 * @access  Private
 */
router.get('/profile', authMiddleware, userController.getProfile);

/**
 * @route   PUT /profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/profile', authMiddleware, userController.updateProfile);

/**
 * @route   GET /users/:id
 * @desc    Get user by ID
 * @access  Private
 */
router.get('/users/:id', authMiddleware, userController.getUserById);

export default router;