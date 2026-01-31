# Seckill Demo with Spring Boot, React, Velocity, and Nginx

This demo demonstrates a seckill (flash sale) system with:
- **Backend**: Spring Boot 2.7 with Velocity template engine
- **Frontend**: React 18 with Bootstrap 5
- **Proxy**: Nginx as reverse proxy
- **Architecture**: Frontend-backend separation

## Features

1. **Product Management**:
   - Display product list with seckill information
   - Product detail page with seckill countdown
   - Real-time stock tracking

2. **Seckill Functionality**:
   - Seckill button with quantity selection
   - Countdown timer for seckill events
   - Stock reduction on successful seckill

3. **Multiple Access Methods**:
   - React frontend (modern SPA)
   - Velocity templates (server-side rendered)
   - RESTful JSON API

## Project Structure

```
nginx-velocity-demo/
├── backend/                 # Spring Boot backend
│   ├── src/
│   │   ├── main/java/com/example/seckill/
│   │   └── main/resources/
│   │       ├── templates/   # Velocity templates
│   │       └── application.yml
│   ├── pom.xml
│   └── Dockerfile
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/
│   │   └── App.js
│   ├── public/
│   ├── package.json
│   └── Dockerfile
├── nginx/                   # Nginx configuration
│   ├── nginx.conf
│   └── mime.types
├── docker-compose.yml       # Docker Compose configuration
└── README.md
```

## Quick Start

### Method 1: Docker Compose (Recommended)

```bash
# Start all services
cd /Users/hanchu/workspace/claude-workspace/nginx-velocity-demo
docker-compose up -d

# Verify services are running
docker-compose ps

# Check service logs if needed
docker-compose logs nginx
docker-compose logs backend
docker-compose logs frontend

# Test endpoints
curl http://localhost/health                    # Should return "healthy"
curl http://localhost/api/products              # Should return JSON product list
curl http://localhost/api/products/list         # Should return HTML (Velocity template)
curl http://localhost:8080/api/products         # Direct backend API access

# Access the application
# React frontend: http://localhost
# Backend API: http://localhost:8080/api
# Velocity templates: http://localhost:8080/api/products/list
# Velocity templates via Nginx: http://localhost/api/products/list
```

### Method 2: Manual Setup

#### Backend Setup:
```bash
cd backend
mvn clean package
java -jar target/*.jar
```

#### Frontend Setup:
```bash
cd frontend
npm install
npm start
```

#### Nginx Setup:
```bash
# Install nginx (if not installed)
# Copy nginx/nginx.conf to /etc/nginx/nginx.conf
# Start nginx
```

## Access Points

1. **React Frontend via Nginx**: http://localhost
   - Modern React application
   - Interactive seckill functionality

2. **Velocity Templates**: http://localhost:8080/api/products/list
   - Server-side rendered pages
   - Traditional MVC approach

3. **RESTful API**:
   - `GET /api/products` - List all products
   - `GET /api/products/{id}` - Get product details
   - `POST /api/products/{id}/seckill` - Submit seckill request

## API Examples

```bash
# Get all products
curl http://localhost:8080/api/products

# Get specific product
curl http://localhost:8080/api/products/1

# Submit seckill request
curl -X POST http://localhost:8080/api/products/1/seckill \
  -H "Content-Type: application/json" \
  -d '{"productId": 1, "quantity": 1, "userId": 123}'
```

## Architecture Overview

### Updated Architecture with Static File Caching

```
┌─────────────┐     ┌─────────────┐     ┌─────────────────┐
│   Browser   │────▶│    Nginx    │────▶│  Static Files   │
│             │     │   (Port 80) │     │  (Built by React│
└─────────────┘     └─────────────┘     └─────────────────┘
        │                   │                    │
        │                   │                    │
        │                   ▼                    │
        │           ┌─────────────┐             │
        │           │   React     │◄────────────┘
        │           │   Builder   │   Build output
        │           │  (No ports) │
        │           └─────────────┘
        │                   │
        │                   ▼
        │           ┌─────────────┐
        └──────────▶│   Spring    │
                    │   Boot      │
                    │  (Port 8080)│
                    └─────────────┘
```

- **Nginx** serves static files directly with caching headers and proxies API requests
- **React Builder** builds static files (no server running)
- **Spring Boot** provides REST API and Velocity template rendering
- **Velocity templates** provide server-side rendered alternative

### Static File Caching Strategy

| File Type | Cache Duration | Cache-Control Header | Purpose |
|-----------|----------------|----------------------|---------|
| JS, CSS, Images, Fonts | 1 year | `public, immutable, max-age=31536000` | Static assets with content hashes - never change |
| HTML files | 1 hour | `public, must-revalidate, max-age=3600` | HTML may be updated occasionally |
| API responses | No cache | No cache headers | Dynamic data changes frequently |
| Velocity templates | No cache | No cache headers | Server-side rendered content |

### Key Optimizations

1. **Direct static file serving**: Nginx serves React build files directly (not through proxy)
2. **Content-based caching**: Static assets with hash fingerprints get `immutable` cache
3. **Open file cache**: Nginx caches file descriptors for frequently accessed files
4. **SPA routing support**: All non-static routes fall back to `index.html` for client-side routing

## Development

### Backend Development:
```bash
cd backend
mvn spring-boot:run
```

### Frontend Development:
```bash
cd frontend
npm start
```

### Using Velocity Templates:
1. Templates are in `backend/src/main/resources/templates/`
2. File extension: `.vm`
3. Access via: `http://localhost:8080/api/products/view/{id}`

## Technologies Used

- **Backend**: Spring Boot 2.7, Java 11, Velocity 2.3
- **Frontend**: React 18, Axios, Bootstrap 5
- **Proxy**: Nginx
- **Container**: Docker, Docker Compose
- **Build Tools**: Maven, npm

## Notes

1. This is a demo application with simplified seckill logic
2. In production, consider:
   - Database persistence instead of in-memory storage
   - Distributed locking for seckill concurrency control
   - Message queues for high-volume seckill requests
   - Redis for caching and stock management

3. Velocity templates demonstrate traditional server-side rendering
4. React frontend demonstrates modern single-page application approach
5. Nginx demonstrates reverse proxy configuration for microservices

## FAQ (Frequently Asked Questions)

### Q1: How many lines of code does this demo have?
**A:** The entire project contains **1,587 lines** of code (including empty lines and comments). Detailed breakdown:

| Category | Lines | Percentage |
|----------|-------|------------|
| Spring Boot Backend | 265 | 16.7% |
| React Frontend | 511 | 32.2% |
| Velocity Templates | 261 | 16.4% |
| Configuration & Docs | 550 | 34.7% |
| **Total** | **1,587** | **100%** |

**File Details:**
- **Java Source**: 265 lines (8 files)
- **React Components**: 511 lines (7 files)
- **Velocity Templates**: 261 lines (2 files)
- **Configuration Files**: 550 lines (9 files)

### Q2: How do I start Nginx?
**A:** There are multiple ways to start Nginx:

#### Method 1: Docker Compose (Recommended)
```bash
# Start all services (Nginx, backend, frontend)
cd /Users/hanchu/workspace/claude-workspace/nginx-velocity-demo
docker-compose up -d

# Verify services are running
docker-compose ps

# Check Nginx logs
docker-compose logs nginx
```

#### Method 2: Docker Container Only
```bash
# Start only Nginx container
docker run -d \
  --name seckill-nginx \
  -p 80:80 \
  -v $(pwd)/nginx/nginx.conf:/etc/nginx/nginx.conf \
  -v $(pwd)/nginx/mime.types:/etc/nginx/mime.types \
  nginx:alpine
```

#### Method 3: Local Installation
```bash
# Install Nginx (macOS with Homebrew)
brew install nginx

# Replace configuration
sudo cp nginx/nginx.conf /usr/local/etc/nginx/nginx.conf
sudo cp nginx/mime.types /usr/local/etc/nginx/mime.types

# Start Nginx
sudo nginx
```

**Verification:**
- React Frontend: http://localhost
- Health Check: http://localhost/health
- Backend API: http://localhost:8080/api/products

**Important:** Nginx depends on backend (port 8080) and frontend (port 3000) services. Ensure they are running before starting Nginx.

### Q3: What are common issues when running docker-compose up -d and how to fix them?
**A:** Common issues and solutions:

1. **Docker Compose version warning**: Remove the `version` field from `docker-compose.yml` as it's obsolete in newer Docker Compose versions.

2. **OpenJDK image pull failure**: If you see errors like `failed to resolve source metadata for docker.io/library/openjdk:11-jre-slim`, use Amazon Corretto instead. Update `backend/Dockerfile`:
   ```dockerfile
   FROM amazoncorretto:11-alpine
   ```

3. **npm ci failure**: If `npm ci` fails in the frontend build, change it to `npm install` in `frontend/Dockerfile`:
   ```dockerfile
   RUN npm install
   ```

4. **Nginx 502 Bad Gateway**: If Nginx returns 502 errors, check the upstream configuration in `nginx/nginx.conf`. In Docker Compose, services communicate via service names, not localhost:
   ```nginx
   upstream backend {
       server backend:8080;
   }
   upstream frontend {
       server frontend:3000;
   }
   ```

5. **Port conflicts**: Ensure ports 80, 8080, and 3000 are not in use on your system.

**Troubleshooting commands:**
```bash
# Check container status
docker-compose ps

# View logs for a specific service
docker-compose logs nginx
docker-compose logs backend
docker-compose logs frontend

# Rebuild and restart all services
docker-compose down
docker-compose up -d --build

# Test individual endpoints
curl http://localhost/health
curl http://localhost/api/products
curl http://localhost:8080/api/products
```

### Q4: How to fix "java.lang.IllegalArgumentException: When allowCredentials is true, allowedOrigins cannot contain the special value "*""?
**A:** This is a Spring Boot CORS configuration issue. When `allowCredentials` is set to `true`, you cannot use wildcard `*` for allowed origins. The fix is to use `allowedOriginPatterns` instead.

**Solution:**
Update `backend/src/main/java/com/example/seckill/config/CorsConfig.java`:

```java
@Bean
public CorsFilter corsFilter() {
    CorsConfiguration config = new CorsConfiguration();
    // Use allowedOriginPatterns instead of addAllowedOrigin with "*" when allowCredentials is true
    config.addAllowedOriginPattern("*");
    config.addAllowedHeader("*");
    config.addAllowedMethod("*");
    config.setAllowCredentials(true);

    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", config);
    return new CorsFilter(source);
}
```

**Alternative solutions:**
1. **Remove credentials**: Set `config.setAllowCredentials(false)` (not recommended if you need cookies/auth)
2. **Specify exact origins**: Use `config.addAllowedOrigin("http://localhost")` instead of wildcard
3. **Use origin patterns**: As shown above with `addAllowedOriginPattern("*")`

**After fixing:**
```bash
# Rebuild and restart backend
docker-compose build backend
docker-compose up -d --force-recreate backend

# Test CORS headers
curl -X OPTIONS -H "Origin: http://example.com" -I http://localhost:8080/api/products/1/seckill | grep -i "access-control"
```