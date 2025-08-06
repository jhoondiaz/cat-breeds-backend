# Cat Breeds API Backend

Un backend completo desarrollado con Node.js 22, Express, TypeScript y MongoDB que implementa Clean Architecture y principios SOLID.

## 🚀 Características

- **Node.js 22** con **Express** y **TypeScript**
- **MongoDB** con Mongoose ODM
- **Clean Architecture** con separación de responsabilidades
- **Principios SOLID** aplicados consistentemente
- **Pruebas unitarias** completas con Jest
- **Validación robusta** con express-validator
- **Autenticación JWT** segura
- **Rate limiting** y middlewares de seguridad
- **Manejo de errores** centralizado
- **Documentación** completa de API

## 📁 Estructura del Proyecto

```
cat-breeds-backend/
├── src/
│   ├── config/                 # Configuraciones
│   │   ├── database.ts        # Configuración MongoDB
│   │   └── index.ts           # Configuración general
│   ├── controllers/           # Controladores (Capa de presentación)
│   │   ├── CatBreedsController.ts
│   │   ├── ImageController.ts
│   │   ├── UserController.ts
│   │   └── index.ts
│   ├── services/              # Servicios (Lógica de negocio)
│   │   ├── CatBreedsService.ts
│   │   ├── ImageService.ts
│   │   ├── UserService.ts
│   │   └── index.ts
│   ├── models/                # Modelos de datos
│   │   ├── User.ts
│   │   └── index.ts
│   ├── interfaces/            # Interfaces TypeScript
│   │   └── index.ts
│   ├── middlewares/           # Middlewares
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   ├── validation.ts
│   │   └── index.ts
│   ├── routes/                # Definición de rutas
│   │   ├── catBreeds.ts
│   │   ├── images.ts
│   │   ├── users.ts
│   │   └── index.ts
│   ├── utils/                 # Utilidades
│   │   ├── errors.ts
│   │   ├── helpers.ts
│   │   └── index.ts
│   ├── __tests__/             # Pruebas unitarias
│   │   ├── CatBreedsService.test.ts
│   │   ├── ImageService.test.ts
│   │   ├── UserService.test.ts
│   │   └── app.test.ts
│   ├── app.ts                 # Configuración de Express
│   └── index.ts               # Punto de entrada
├── package.json
├── tsconfig.json
├── jest.config.js
├── .env
└── README.md
```

## 🛠️ Instalación y Configuración

### Prerrequisitos

- **Node.js 22** o superior
- **MongoDB** (local o MongoDB Atlas)
- **npm** o **yarn**

### 1. Clonar e instalar dependencias

```bash
cd cat-breeds-backend
npm install
```

### 2. Configurar variables de entorno

El archivo `.env` ya está configurado con valores por defecto:

```env
NODE_ENV=development
PORT=3000

# Database
MONGODB_URI=mongodb://localhost:27017/catbreeds

# Cat API
CAT_API_URL=https://api.thecatapi.com/v1
CAT_API_KEY=live_JBT0Ah0Nt12iyl2IpjQVLDWjcLk0GQwf4zI9wBMfmfejKmcC31mOJp4yJz5TsOUP

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h

# CORS
FRONTEND_URL=http://localhost:4200
```

### 3. Iniciar MongoDB

```bash
# Si usas MongoDB local
mongod

# O configura MongoDB Atlas y actualiza MONGODB_URI
```

### 4. Ejecutar la aplicación

```bash
# Desarrollo
npm run dev

# Producción
npm run build
npm start
```

## 📋 API Endpoints

### 🐱 **Controlador Gatos**

#### `GET /api/breeds`
Obtiene todas las razas de gatos
```bash
curl http://localhost:3000/api/breeds
```

#### `GET /api/breeds/:breed_id`
Obtiene una raza específica por ID
```bash
curl http://localhost:3000/api/breeds/abys
```

#### `GET /api/breeds/search?q=query`
Busca razas por nombre o características
```bash
curl "http://localhost:3000/api/breeds/search?q=persian"
```

### 🖼️ **Controlador Imágenes**

#### `GET /api/imagesbybreedid?breed_id=:breed_id&limit=10`
Obtiene imágenes de una raza específica
```bash
curl "http://localhost:3000/api/imagesbybreedid?breed_id=abys&limit=5"
```

### 👤 **Controlador Usuarios**

#### `POST /api/register`
Registra un nuevo usuario
```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

#### `POST /api/login`
Autentica un usuario
```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

#### `GET /api/profile` (Protegida)
Obtiene el perfil del usuario autenticado
```bash
curl http://localhost:3000/api/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 🧪 Pruebas

### Ejecutar todas las pruebas
```bash
npm test
```

### Ejecutar pruebas en modo watch
```bash
npm run test:watch
```

### Generar reporte de cobertura
```bash
npm run test:coverage
```

### Tipos de pruebas incluidas

- **Pruebas unitarias** para servicios
- **Pruebas de integración** para la aplicación
- **Mocking** de dependencias externas
- **Validación** de errores y casos edge
- **Cobertura** de código completa

## 🏗️ Arquitectura

### Clean Architecture

El proyecto sigue los principios de Clean Architecture:

1. **Capa de Presentación** (`controllers/`): Maneja las peticiones HTTP
2. **Capa de Aplicación** (`services/`): Contiene la lógica de negocio
3. **Capa de Infraestructura** (`models/`, `config/`): Acceso a datos y configuración
4. **Capa de Dominio** (`interfaces/`): Entidades y contratos

### Principios SOLID

- **S** - Single Responsibility: Cada clase tiene una responsabilidad única
- **O** - Open/Closed: Abierto para extensión, cerrado para modificación
- **L** - Liskov Substitution: Las interfaces son intercambiables
- **I** - Interface Segregation: Interfaces específicas y pequeñas
- **D** - Dependency Inversion: Dependencias inyectadas, no creadas

## 🔒 Seguridad

- **Helmet**: Headers de seguridad HTTP
- **CORS**: Configuración de origen cruzado
- **Rate Limiting**: Limitación de peticiones por IP
- **JWT**: Tokens seguros para autenticación
- **Bcrypt**: Hash seguro de contraseñas
- **Validación**: Validación robusta de entrada
- **Error Handling**: Manejo seguro de errores

## 🚀 Despliegue

### Docker (Opcional)

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

### Variables de entorno de producción

```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/catbreeds
JWT_SECRET=your-super-secure-secret-key
FRONTEND_URL=https://your-frontend-domain.com
```

## 📊 Monitoreo

La aplicación incluye:

- **Health Check**: `GET /api/health`
- **Logging**: Logs estructurados
- **Error Tracking**: Manejo centralizado de errores
- **Performance**: Métricas de respuesta

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 🔧 Scripts Disponibles

```json
{
  "build": "tsc",
  "start": "node dist/index.js",
  "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
  "test": "jest",
  "test:watch": "jest --watch",
  "test:coverage": "jest --coverage",
  "lint": "eslint src/**/*.ts",
  "lint:fix": "eslint src/**/*.ts --fix"
}
```

## 📞 Soporte

Si tienes alguna pregunta o problema, por favor abre un issue en el repositorio.

---

**Desarrollado con ❤️ usando Node.js 22, Express, TypeScript y MongoDB**