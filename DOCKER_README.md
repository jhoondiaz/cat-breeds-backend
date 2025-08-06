# Cat Breeds Backend - Docker Configuration

## 🐳 Docker Files Created

This directory now contains a complete Docker configuration for the Cat Breeds Backend:

### 📁 Files Generated:

1. **`Dockerfile`** - Multi-stage production-ready Docker image
2. **`.dockerignore`** - Optimized file exclusions for Docker builds
3. **`docker-compose.yml`** - Complete stack with MongoDB, Redis, and Nginx
4. **`healthcheck.js`** - Container health monitoring
5. **`nginx.conf`** - Reverse proxy configuration
6. **`.env.docker`** - Production environment variables
7. **`deploy.sh`** - Automated deployment script

## 🚀 Quick Start

### Option 1: Single Container
```bash
# Build and run the backend only
docker build -t cat-breeds-backend .
docker run -p 3000:3000 --env-file .env.docker cat-breeds-backend
```

### Option 2: Full Stack (Recommended)
```bash
# Start the complete stack (Backend + MongoDB + Redis + Nginx)
docker-compose up -d
```

### Option 3: Automated Deployment
```bash
# Make the script executable and run
chmod +x deploy.sh
./deploy.sh
```

## 🔧 Configuration

### Environment Variables (.env.docker)
Update the following variables before deployment:

- `JWT_SECRET` - Change to a secure random string
- `CAT_API_KEY` - Your Cat API key
- `CORS_ORIGIN` - Your frontend domain
- `MONGODB_URI` - Database connection string

### Database Setup
The MongoDB container will automatically:
- Create the `catbreeds` database
- Set up authentication
- Persist data in Docker volumes

## 📊 Monitoring

### Health Checks
- **Backend**: `http://localhost:3000/health`
- **MongoDB**: Built-in mongosh ping
- **Redis**: Built-in redis-cli ping

### Logs
```bash
# View backend logs
docker logs -f cat-breeds-backend

# View all services logs
docker-compose logs -f
```

## 🔒 Security Features

- **Non-root user** in container
- **Multi-stage builds** for smaller images
- **Security headers** via Nginx
- **Rate limiting** configured
- **CORS protection** enabled
- **Environment variable** isolation

## 🎯 Production Ready Features

- **Health checks** for all services
- **Automatic restarts** on failure
- **Volume persistence** for data
- **Nginx reverse proxy** with SSL support
- **Redis caching** for sessions
- **Proper signal handling** with dumb-init

## 📈 Scaling

The configuration supports horizontal scaling:

```bash
# Scale backend instances
docker-compose up -d --scale cat-breeds-api=3
```

## 🛠️ Development vs Production

### Development
```bash
# Use development compose file
docker-compose -f docker-compose.dev.yml up
```

### Production
```bash
# Use production settings
docker-compose -f docker-compose.yml up -d
```

## 🔍 Troubleshooting

### Common Issues

1. **Port conflicts**: Change ports in docker-compose.yml
2. **Permission errors**: Check file permissions and user settings
3. **Memory issues**: Increase Docker memory allocation
4. **Network issues**: Ensure Docker network is created

### Debug Commands
```bash
# Check container status
docker ps -a

# Inspect container
docker inspect cat-breeds-backend

# Access container shell
docker exec -it cat-breeds-backend sh

# View detailed logs
docker logs --details cat-breeds-backend
```

## 🎉 Success!

Your Cat Breeds Backend is now fully containerized and ready for deployment to any Docker-compatible platform including:

- **Local development**
- **AWS ECS/EKS**
- **Google Cloud Run**
- **Azure Container Instances**
- **DigitalOcean App Platform**
- **Heroku Container Registry**

The configuration follows Docker best practices for security, performance, and maintainability.