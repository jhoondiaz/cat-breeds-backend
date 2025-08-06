# 🏗️ Cat Breeds Backend - Diagrama de Arquitectura

## 📊 Diagrama Principal de Arquitectura

```mermaid
graph TB
    %% External Services
    subgraph "🌐 External Services"
        CATAPI[🐱 The Cat API<br/>breeds & images]
    end

    %% Client Layer
    subgraph "👥 Client Layer"
        WEB[🖥️ Web App<br/>Angular/React]
        MOBILE[📱 Mobile App]
        API_CLIENT[🔌 API Client]
    end

    %% API Gateway/Load Balancer
    subgraph "🚪 Entry Point"
        NGINX[🔧 NGINX<br/>Load Balancer]
    end

    %% Application Layer
    subgraph "🏢 Cat Breeds Backend API"
        
        subgraph "🛡️ Middleware Layer"
            CORS[🔄 CORS]
            HELMET[🛡️ Helmet Security]
            RATELIMIT[⚡ Rate Limiting]
            AUTH[🔐 JWT Auth]
            VALIDATION[✅ Request Validation]
            ERROR[❌ Error Handler]
        end

        subgraph "🎯 Controllers"
            USER_CTRL[👤 UserController<br/>register/login/profile]
            BREEDS_CTRL[🐱 CatBreedsController<br/>breeds/search/filter]
            IMAGE_CTRL[🖼️ ImageController<br/>upload/favorite/manage]
        end

        subgraph "🔧 Services (Business Logic)"
            USER_SVC[👤 UserService<br/>• Authentication<br/>• User Management<br/>• Password Hashing]
            BREEDS_SVC[🐱 CatBreedsService<br/>• External API Integration<br/>• Breed Search & Filter<br/>• Pagination]
            IMAGE_SVC[🖼️ ImageService<br/>• Image Upload<br/>• Favorites Management<br/>• File Processing]
        end

        subgraph "📊 Data Models"
            USER_MODEL[👤 User Model<br/>• email<br/>• password<br/>• profile<br/>• favorites]
        end

        subgraph "🛠️ Utilities"
            HELPERS[🔧 Helpers<br/>• Response Utils<br/>• Validation Utils]
            ERRORS[❌ Custom Errors<br/>• ValidationError<br/>• NotFoundError<br/>• ExternalApiError]
        end
    end

    %% Database Layer
    subgraph "💾 Database Layer"
        MONGODB[(🍃 MongoDB<br/>Users & Preferences)]
    end

    %% Infrastructure
    subgraph "☁️ Infrastructure"
        DOCKER[🐳 Docker Container]
        ENV[⚙️ Environment Config<br/>• Database URI<br/>• JWT Secret<br/>• API Keys]
    end

    %% Request Flow Connections
    WEB --> NGINX
    MOBILE --> NGINX
    API_CLIENT --> NGINX
    
    NGINX --> CORS
    CORS --> HELMET
    HELMET --> RATELIMIT
    RATELIMIT --> AUTH
    AUTH --> VALIDATION
    VALIDATION --> USER_CTRL
    VALIDATION --> BREEDS_CTRL
    VALIDATION --> IMAGE_CTRL

    %% Controller to Service Connections
    USER_CTRL --> USER_SVC
    BREEDS_CTRL --> BREEDS_SVC
    IMAGE_CTRL --> IMAGE_SVC

    %% Service to External/Database Connections
    USER_SVC --> USER_MODEL
    USER_MODEL --> MONGODB
    BREEDS_SVC --> CATAPI
    IMAGE_SVC --> CATAPI

    %% Utility Connections
    USER_CTRL --> HELPERS
    BREEDS_CTRL --> HELPERS
    IMAGE_CTRL --> HELPERS
    
    USER_SVC --> ERRORS
    BREEDS_SVC --> ERRORS
    IMAGE_SVC --> ERRORS

    %% Error Handling
    USER_CTRL --> ERROR
    BREEDS_CTRL --> ERROR
    IMAGE_CTRL --> ERROR

    %% Infrastructure
    DOCKER --> ENV
    MONGODB --> ENV

    %% Styling
    classDef external fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef client fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef middleware fill:#fff3e0,stroke:#e65100,stroke-width:2px
    classDef controller fill:#e8f5e8,stroke:#2e7d32,stroke-width:2px
    classDef service fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    classDef database fill:#fce4ec,stroke:#c2185b,stroke-width:2px
    classDef infra fill:#f1f8e9,stroke:#33691e,stroke-width:2px

    class CATAPI external
    class WEB,MOBILE,API_CLIENT client
    class CORS,HELMET,RATELIMIT,AUTH,VALIDATION,ERROR middleware
    class USER_CTRL,BREEDS_CTRL,IMAGE_CTRL controller
    class USER_SVC,BREEDS_SVC,IMAGE_SVC,HELPERS,ERRORS service
    class MONGODB,USER_MODEL database
    class DOCKER,ENV,NGINX infra
```

## 🔄 Flujo de Datos y Requests

```mermaid
sequenceDiagram
    participant C as 👥 Client
    participant M as 🛡️ Middleware
    participant CTRL as 🎯 Controller
    participant SVC as 🔧 Service
    participant DB as 💾 MongoDB
    participant API as 🌐 Cat API

    %% Authentication Flow
    Note over C,API: 🔐 Authentication Flow
    C->>+M: POST /auth/login
    M->>+CTRL: Validate & Route
    CTRL->>+SVC: UserService.login()
    SVC->>+DB: Find user by email
    DB-->>-SVC: User data
    SVC->>SVC: Verify password
    SVC->>SVC: Generate JWT token
    SVC-->>-CTRL: { user, token }
    CTRL-->>-M: Success response
    M-->>-C: 200 + JWT token

    %% Breeds Fetching Flow
    Note over C,API: 🐱 Breeds Fetching Flow
    C->>+M: GET /breeds?page=1&limit=10
    M->>M: Verify JWT token
    M->>+CTRL: Route to CatBreedsController
    CTRL->>+SVC: CatBreedsService.getBreedsWithPagination()
    SVC->>+API: GET /breeds
    API-->>-SVC: Breeds data
    SVC->>SVC: Apply pagination logic
    SVC-->>-CTRL: Paginated breeds
    CTRL-->>-M: Success response
    M-->>-C: 200 + breeds data

    %% Image Management Flow
    Note over C,API: 🖼️ Image Management Flow
    C->>+M: POST /images/favorite
    M->>M: Verify JWT & user
    M->>+CTRL: ImageController.favoriteImage()
    CTRL->>+SVC: ImageService.addToFavorites()
    SVC->>+DB: Update user favorites
    DB-->>-SVC: Updated user
    SVC-->>-CTRL: Success
    CTRL-->>-M: Success response
    M-->>-C: 200 + updated favorites
```

## 🏗️ Arquitectura por Capas

```mermaid
graph LR
    subgraph "📱 Presentation Layer"
        A[🌐 HTTP Requests<br/>REST API Endpoints]
    end

    subgraph "🛡️ Security & Middleware Layer"
        B[🔐 Authentication<br/>🛡️ Authorization<br/>⚡ Rate Limiting<br/>✅ Validation]
    end

    subgraph "🎯 Application Layer"
        C[🎮 Controllers<br/>📋 Request Handling<br/>📤 Response Formatting]
    end

    subgraph "💼 Business Logic Layer"
        D[🔧 Services<br/>📊 Business Rules<br/>🔄 Data Processing<br/>🌐 External API Integration]
    end

    subgraph "💾 Data Access Layer"
        E[📋 Models<br/>🗃️ Data Validation<br/>🔍 Database Queries]
    end

    subgraph "🗄️ Data Storage Layer"
        F[🍃 MongoDB<br/>📊 User Data<br/>❤️ Favorites<br/>⚙️ Configurations]
        G[🌐 The Cat API<br/>🐱 Breeds Data<br/>🖼️ Cat Images]
    end

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    D --> G

    classDef presentation fill:#e3f2fd,stroke:#1565c0
    classDef security fill:#fff3e0,stroke:#ef6c00
    classDef application fill:#e8f5e8,stroke:#2e7d32
    classDef business fill:#fff8e1,stroke:#f57f17
    classDef data fill:#fce4ec,stroke:#c2185b
    classDef storage fill:#f3e5f5,stroke:#7b1fa2

    class A presentation
    class B security
    class C application
    class D business
    class E data
    class F,G storage
```

## 🔧 Componentes Técnicos Detallados

### 📡 **API Endpoints**
```
🔐 Authentication
├── POST /auth/register    - User registration
├── POST /auth/login       - User login
└── GET  /auth/profile     - Get user profile

🐱 Cat Breeds
├── GET  /breeds           - Get all breeds (with pagination)
├── GET  /breeds/:id       - Get breed by ID
└── GET  /breeds/search    - Search breeds by name

🖼️ Images
├── POST /images/upload    - Upload cat image
├── POST /images/favorite  - Add/remove favorite
└── GET  /images/favorites - Get user favorites
```

### 🛡️ **Security Features**
- **JWT Authentication** - Secure token-based auth
- **Rate Limiting** - Prevent API abuse
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Input Validation** - Request sanitization
- **Password Hashing** - bcrypt encryption

### 🔄 **External Integrations**
- **The Cat API** - Primary data source for breeds and images
- **MongoDB** - User data and preferences storage
- **Axios HTTP Client** - External API communication

### ⚙️ **Configuration Management**
```typescript
Environment Variables:
├── DATABASE_URI     - MongoDB connection
├── JWT_SECRET      - Token signing key
├── CAT_API_KEY     - External API authentication
├── PORT            - Server port
└── NODE_ENV        - Environment mode
```

## 🚀 **Deployment Architecture**

```mermaid
graph TB
    subgraph "☁️ Production Environment"
        subgraph "🔧 Load Balancer"
            LB[⚖️ NGINX<br/>Load Balancer]
        end
        
        subgraph "🐳 Container Orchestration"
            subgraph "Pod 1"
                APP1[📦 Cat Breeds API<br/>Instance 1]
            end
            subgraph "Pod 2"
                APP2[📦 Cat Breeds API<br/>Instance 2]
            end
            subgraph "Pod 3"
                APP3[📦 Cat Breeds API<br/>Instance 3]
            end
        end
        
        subgraph "💾 Database Cluster"
            MONGO_PRIMARY[(🍃 MongoDB<br/>Primary)]
            MONGO_SECONDARY1[(🍃 MongoDB<br/>Secondary 1)]
            MONGO_SECONDARY2[(🍃 MongoDB<br/>Secondary 2)]
        end
        
        subgraph "📊 Monitoring"
            LOGS[📋 Logging<br/>Winston/ELK]
            METRICS[📈 Metrics<br/>Prometheus]
            HEALTH[💊 Health Checks]
        end
    end

    LB --> APP1
    LB --> APP2
    LB --> APP3
    
    APP1 --> MONGO_PRIMARY
    APP2 --> MONGO_PRIMARY
    APP3 --> MONGO_PRIMARY
    
    MONGO_PRIMARY --> MONGO_SECONDARY1
    MONGO_PRIMARY --> MONGO_SECONDARY2
    
    APP1 --> LOGS
    APP2 --> LOGS
    APP3 --> LOGS
    
    APP1 --> METRICS
    APP2 --> METRICS
    APP3 --> METRICS

    classDef lb fill:#e1f5fe,stroke:#01579b
    classDef app fill:#e8f5e8,stroke:#2e7d32
    classDef db fill:#fce4ec,stroke:#c2185b
    classDef monitor fill:#fff3e0,stroke:#e65100

    class LB lb
    class APP1,APP2,APP3 app
    class MONGO_PRIMARY,MONGO_SECONDARY1,MONGO_SECONDARY2 db
    class LOGS,METRICS,HEALTH monitor
```

## 📊 **Características de la Arquitectura**

### ✅ **Principios Aplicados**
- **🏗️ Clean Architecture** - Separación clara de responsabilidades
- **🔧 SOLID Principles** - Código mantenible y escalable
- **🎯 Single Responsibility** - Cada clase tiene una responsabilidad
- **🔄 Dependency Injection** - Bajo acoplamiento
- **📦 Modular Design** - Componentes reutilizables

### 🚀 **Beneficios**
- **⚡ Escalabilidad** - Fácil agregar nuevos endpoints
- **🛠️ Mantenibilidad** - Código organizado y testeable
- **🔒 Seguridad** - Múltiples capas de protección
- **📈 Performance** - Rate limiting y caching
- **🧪 Testabilidad** - Arquitectura permite testing unitario

### 🔧 **Tecnologías Utilizadas**
- **Backend**: Node.js + Express + TypeScript
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT + bcrypt
- **Testing**: Jest + Supertest
- **Linting**: ESLint + TypeScript ESLint
- **External API**: The Cat API (axios)

---

**📝 Notas:**
- La arquitectura sigue el patrón MVC con capas adicionales de servicios
- Implementa Clean Architecture para mejor mantenibilidad
- Usa TypeScript para type safety y mejor developer experience
- Incluye comprehensive error handling y logging
- Diseñada para ser escalable y cloud-ready