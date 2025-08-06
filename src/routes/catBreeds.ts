import { Router } from 'express';
import { CatBreedsController } from '../controllers';
import { validateBreedId, validateBreedSearch, validatePagination } from '../middlewares/validation';

const router = Router();
const catBreedsController = new CatBreedsController();

/**
 * @route   GET /breeds
 * @desc    Get all cat breeds
 * @access  Public
 */
router.get('/', validatePagination, catBreedsController.getAllBreeds);

/**
 * @route   GET /breeds/search
 * @desc    Search cat breeds by query
 * @access  Public
 * @note    This route must be defined before /:breed_id to avoid conflicts
 */
router.get('/search', validateBreedSearch, catBreedsController.searchBreeds);

/**
 * @route   GET /breeds/random
 * @desc    Get random cat breeds
 * @access  Public
 */
router.get('/random', validatePagination, catBreedsController.getRandomBreeds);

/**
 * @route   GET /breeds/:breed_id
 * @desc    Get cat breed by ID
 * @access  Public
 */
router.get('/:breed_id', validateBreedId, catBreedsController.getBreedById);

export default router;