import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { DatabaseConfig } from './config/database';
import config from './config';
import routes from './routes';
import { errorHandler, notFound } from './middlewares';

class App {
  public app: Application;
  private database: DatabaseConfig;

  constructor() {
    this.app = express();
    this.database = DatabaseConfig.getInstance();
    
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddlewares(): void {
    // Security middleware
    this.app.use(helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" }
    }));

    // CORS configuration
    this.app.use(cors({
      origin: config.cors.origin,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key']
    }));

    // Rate limiting
    const limiter = rateLimit({
      windowMs: config.rateLimit.windowMs,
      max: config.rateLimit.maxRequests,
      message: {
        success: false,
        error: 'Too many requests from this IP, please try again later.',
        statusCode: 429
      },
      standardHeaders: true,
      legacyHeaders: false
    });
    this.app.use('/api/', limiter);

    // Body parsing middleware
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Request logging in development
    if (config.nodeEnv === 'development') {
      this.app.use((req, res, next) => {
        console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
        next();
      });
    }
  }

  private initializeRoutes(): void {
    // API routes
    this.app.use('/api', routes);

    // Root endpoint
    this.app.get('/', (req, res) => {
      res.status(200).json({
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
  }

  private initializeErrorHandling(): void {
    // 404 handler
    this.app.use(notFound);
    
    // Global error handler
    this.app.use(errorHandler);
  }

  public async connectToDatabase(): Promise<void> {
    await this.database.connect();
  }

  public async disconnectFromDatabase(): Promise<void> {
    await this.database.disconnect();
  }

  public listen(): void {
    const port = config.port;
    
    this.app.listen(port, () => {
      console.log(`🚀 Cat Breeds API Server running on port ${port}`);
      console.log(`📖 Environment: ${config.nodeEnv}`);
      console.log(`🌐 API Base URL: http://localhost:${port}/api`);
      console.log(`📋 Health Check: http://localhost:${port}/api/health`);
    });
  }
}

export default App;