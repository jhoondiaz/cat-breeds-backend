import { Router } from 'express';
import catBreedsRoutes from './catBreeds';
import imageRoutes from './images';
import userRoutes from './users';

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Cat Breeds API is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API routes
router.use('/breeds', catBreedsRoutes);
router.use('/images', imageRoutes); // Images routes include /imagesbybreedid
router.use('/users', userRoutes); // User routes include /login, /register

export default router;