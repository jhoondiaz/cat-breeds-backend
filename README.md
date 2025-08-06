# Cat Breeds Backend

Backend API for Cat Breeds application built with Node.js and Express.

## Features

- User Authentication (JWT)
- Cat Breeds Management
- External Cat API Integration
- MongoDB Database
- Docker Configuration Ready

## Setup

```bash
npm install
npm start
```

## Docker

```bash
docker build -t cat-breeds-backend .
docker run -p 3000:3000 cat-breeds-backend
```

## API Endpoints

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration  
- `GET /api/breeds` - Get cat breeds
- `GET /api/breeds/:id` - Get specific breed
- `POST /api/favorites` - Add to favorites
- `GET /api/favorites` - Get user favorites

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Docker