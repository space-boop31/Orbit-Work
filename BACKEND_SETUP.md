# OrbitWork Backend Setup & Testing Guide

## Prerequisites

1. **Node.js** (v18 or higher)
2. **PostgreSQL** database (local or cloud)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env
```

Then edit `.env` with your database credentials:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/orbitwork?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=4000
```

**Quick PostgreSQL Setup (if you don't have one):**

```bash
# Using Docker (easiest)
docker run --name orbitwork-db -e POSTGRES_PASSWORD=password -e POSTGRES_DB=orbitwork -p 5432:5432 -d postgres

# Or install PostgreSQL locally and create database:
# createdb orbitwork
```

### 3. Set Up Database Schema

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations (creates tables)
npm run prisma:migrate

# Seed sample data
npm run prisma:seed
```

### 4. Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

You should see:

```
OrbitWork API listening on port 4000
```

## Testing the Backend

### Quick Health Check

Open your browser or use curl:

```bash
curl http://localhost:4000/health
```

Expected response:

```json
{ "status": "ok", "name": "OrbitWork API" }
```

### Run Automated Tests

```bash
node test-backend.js
```

This will test:

- ✅ Health endpoint
- ✅ User registration
- ✅ Login
- ✅ Get current user
- ✅ Task CRUD operations
- ✅ Todo CRUD operations
- ✅ Event CRUD operations

### Manual API Testing

#### 1. Register a User

```bash
curl -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "EMPLOYER",
    "department": "Engineering"
  }'
```

#### 2. Login

```bash
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

Save the `token` from the response.

#### 3. Get Current User

```bash
curl http://localhost:4000/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

#### 4. Create a Task (Employer only)

```bash
curl -X POST http://localhost:4000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive docs",
    "priority": "HIGH",
    "status": "PENDING",
    "dueDate": "2024-12-31T23:59:59Z",
    "assignedToUserIds": []
  }'
```

#### 5. Get All Tasks

```bash
curl http://localhost:4000/tasks \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Using Postman or Thunder Client

1. Import the collection (if available) or create requests manually
2. Set base URL: `http://localhost:4000`
3. For protected routes, add header:
   - Key: `Authorization`
   - Value: `Bearer YOUR_TOKEN_HERE`

## Common Issues

### "Cannot find module '@prisma/client'"

```bash
npm run prisma:generate
```

### "Database connection error"

- Check your `.env` file has correct `DATABASE_URL`
- Make sure PostgreSQL is running
- Verify database exists: `psql -l` (should see `orbitwork`)

### "Port already in use"

- Change `PORT` in `.env` to a different number
- Or stop the process using port 4000

### "JWT_SECRET is not defined"

- Make sure `.env` file exists and has `JWT_SECRET` set

## Next Steps

Once the backend is working:

1. Update your frontend (`index.html`) to call these API endpoints
2. Replace mock data with real API calls
3. Handle authentication tokens in your frontend

## API Endpoints Summary

| Method | Endpoint         | Auth | Role     | Description       |
| ------ | ---------------- | ---- | -------- | ----------------- |
| GET    | `/health`        | No   | -        | Health check      |
| POST   | `/auth/register` | No   | -        | Register new user |
| POST   | `/auth/login`    | No   | -        | Login             |
| GET    | `/auth/me`       | Yes  | Any      | Get current user  |
| GET    | `/users`         | Yes  | Employer | List all users    |
| GET    | `/users/:id`     | Yes  | Any\*    | Get user by ID    |
| POST   | `/tasks`         | Yes  | Employer | Create task       |
| GET    | `/tasks`         | Yes  | Any      | List tasks        |
| PATCH  | `/tasks/:id`     | Yes  | Any\*    | Update task       |
| DELETE | `/tasks/:id`     | Yes  | Employer | Delete task       |
| POST   | `/todos`         | Yes  | Any      | Create todo       |
| GET    | `/todos`         | Yes  | Any      | List todos        |
| PATCH  | `/todos/:id`     | Yes  | Any\*    | Update todo       |
| DELETE | `/todos/:id`     | Yes  | Any\*    | Delete todo       |
| POST   | `/events`        | Yes  | Employer | Create event      |
| GET    | `/events`        | Yes  | Any      | List events       |
| DELETE | `/events/:id`    | Yes  | Employer | Delete event      |

\*Role-based access restrictions apply
