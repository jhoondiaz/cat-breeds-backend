import { Router } from 'express';
import { ImageController } from '../controllers';
import { validateImagesByBreed } from '../middlewares/validation';
import { authMiddleware } from '../middlewares/auth';

const router = Router();
const imageController = new ImageController();

/**
 * @route   GET /imagesbybreedid
 * @desc    Get images by breed ID
 * @access  Public
 */
router.get('/imagesbybreedid', authMiddleware, validateImagesByBreed, imageController.getImagesByBreedId);

/**
 * @route   GET /images/random
 * @desc    Get random cat images
 * @access  Public
 */
router.get('/random', authMiddleware, imageController.getRandomImages);

/**
 * @route   GET /images/:image_id
 * @desc    Get image by ID
 * @access  Public
 */
router.get('/:image_id', authMiddleware, imageController.getImageById);

export default router;