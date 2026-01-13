# OrbitWork - Employee Management Dashboard

A modern, full-stack employee management system designed to help employers and employees stay aligned, track tasks, manage todos, and coordinate events. Built with a clean, dark-themed UI and a robust RESTful API backend.

![OrbitWork Dashboard](https://img.shields.io/badge/Status-Active-success) ![Node.js](https://img.shields.io/badge/Node.js-18+-green) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Latest-blue)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Frontend Usage](#frontend-usage)
- [Development](#development)
- [Contributing](#contributing)

## 🎯 Overview

OrbitWork is a comprehensive employee management platform that provides:

- **Role-Based Dashboards**: Separate views for Employers (managers/admins) and Employees
- **Task Management**: Create, assign, track, and manage tasks across teams
- **Personal Todos**: Private todo lists for individual employees
- **Event Scheduling**: Company-wide and team-specific event management
- **Real-time Analytics**: Task completion rates, workload distribution, and productivity metrics

The application features a modern dark-themed UI with glassmorphism design elements, smooth animations, and a responsive layout that works seamlessly across desktop, tablet, and mobile devices.

## ✨ Features

### Employer Dashboard
- **Overview Cards**: Total employees, active tasks, completion rates, upcoming events
- **Task Management**: Create, assign, update, and delete tasks with priority levels and due dates
- **Event Management**: Schedule company-wide or team-specific events
- **Analytics**: Track task completion rates and employee workload distribution
- **Multi-employee Assignment**: Assign tasks to multiple employees simultaneously

### Employee Dashboard
- **Personal Overview**: Tasks assigned to me, completion status, upcoming deadlines
- **My Tasks**: View and update status of assigned tasks
- **Personal Todos**: Private todo checklist (not visible to employers)
- **Events Calendar**: View upcoming company and team events
- **Workload Tracking**: Monitor personal productivity and deadlines

## 🛠 Tech Stack

### Frontend
- **React 18** (via CDN) - UI framework
- **Babel Standalone** - JSX transformation
- **Vanilla CSS** - Custom styling with CSS variables
- **Modern Design System** - Glassmorphism, gradients, smooth animations

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **Prisma ORM** - Database toolkit and ORM
- **JWT** - Authentication tokens
- **Bcryptjs** - Password hashing
- **Zod** - Schema validation
- **Morgan** - HTTP request logger

## 📁 Project Structure

```
figmatocode/
├── index.html              # Frontend React application (single-file)
├── styles.css              # Global styles and design system
├── package.json            # Backend dependencies and scripts
├── prisma/
│   ├── schema.prisma       # Database schema definitions
│   └── seed.js             # Database seeding script
├── src/
│   ├── server.js           # Express server entry point
│   ├── prisma.js           # Prisma client initialization
│   ├── routes/             # API route definitions
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── taskRoutes.js
│   │   ├── todoRoutes.js
│   │   └── eventRoutes.js
│   ├── controllers/        # Request handlers
│   │   ├── authController.js
│   │   ├── userController.js
│   │   ├── taskController.js
│   │   ├── todoController.js
│   │   └── eventController.js
│   ├── services/           # Business logic layer
│   │   ├── authService.js
│   │   ├── userService.js
│   │   ├── taskService.js
│   │   ├── todoService.js
│   │   └── eventService.js
│   ├── middlewares/        # Express middlewares
│   │   ├── auth.js         # JWT authentication
│   │   ├── role.js         # Role-based access control
│   │   ├── validate.js     # Input validation
│   │   └── errorHandler.js # Error handling
│   └── utils/
│       └── jwt.js           # JWT utilities
├── test-backend.js         # API testing script
├── BACKEND_SETUP.md        # Detailed backend setup guide
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **PostgreSQL** database (local or cloud)
- **npm** or **yarn** package manager

### Backend Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Up Environment Variables**
   
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/orbitwork?schema=public"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   PORT=4000
   ```

3. **Set Up Database**
   ```bash
   # Generate Prisma Client
   npm run prisma:generate
   
   # Run migrations (creates database tables)
   npm run prisma:migrate
   
   # Seed database with sample data
   npm run prisma:seed
   ```

4. **Start the Backend Server**
   ```bash
   # Development mode (with auto-reload)
   npm run dev
   
   # Production mode
   npm start
   ```

   The API will be available at `http://localhost:4000`

### Frontend Setup

The frontend is a single HTML file that can be opened directly in a browser:

1. **Open `index.html`** in your browser
   - Simply double-click the file, or
   - Use a local server: `python -m http.server 8000` then visit `http://localhost:8000`

2. **No Build Process Required**
   - React and dependencies are loaded via CDN
   - Babel Standalone handles JSX transformation in the browser
   - All styles are in `styles.css`

### Quick Start with Docker (PostgreSQL)

If you don't have PostgreSQL installed:

```bash
# Start PostgreSQL container
docker run --name orbitwork-db \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=orbitwork \
  -p 5432:5432 \
  -d postgres

# Update DATABASE_URL in .env:
# DATABASE_URL="postgresql://postgres:password@localhost:5432/orbitwork?schema=public"
```

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "role": "EMPLOYER",
  "department": "Engineering"
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "clx...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "EMPLOYER"
  }
}
```

#### Get Current User
```http
GET /auth/me
Authorization: Bearer <token>
```

### Task Endpoints

#### Create Task (Employer only)
```http
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive docs for the API",
  "priority": "HIGH",
  "dueDate": "2026-02-01T00:00:00Z",
  "assignedTo": ["user-id-1", "user-id-2"]
}
```

#### Get Tasks
```http
GET /tasks
Authorization: Bearer <token>
```
- **Employers**: Returns all tasks
- **Employees**: Returns only assigned tasks

#### Update Task
```http
PATCH /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "IN_PROGRESS",
  "priority": "HIGH"
}
```

#### Delete Task (Employer only)
```http
DELETE /tasks/:id
Authorization: Bearer <token>
```

### Todo Endpoints

#### Create Todo
```http
POST /todos
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Review pull request",
  "taskId": "optional-task-id"
}
```

#### Get Todos
```http
GET /todos
Authorization: Bearer <token>
```
Returns todos for the authenticated user.

#### Update Todo
```http
PATCH /todos/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "completed": true
}
```

#### Delete Todo
```http
DELETE /todos/:id
Authorization: Bearer <token>
```

### Event Endpoints

#### Create Event (Employer only)
```http
POST /events
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "All-hands meeting",
  "date": "2026-02-15T10:00:00Z",
  "scope": "COMPANY",
  "participants": ["user-id-1", "user-id-2"]
}
```

#### Get Events
```http
GET /events
Authorization: Bearer <token>
```

#### Delete Event (Employer only)
```http
DELETE /events/:id
Authorization: Bearer <token>
```

### User Endpoints

#### Get All Users (Employer only)
```http
GET /users
Authorization: Bearer <token>
```

#### Get User by ID
```http
GET /users/:id
Authorization: Bearer <token>
```

## 🎨 Frontend Usage

### Role Switching

The dashboard includes a role toggle in the header:
- **Employer**: Full access to all features
- **Employee**: Limited to assigned tasks and personal todos

### Key Features

1. **Task Management**
   - View all tasks (Employer) or assigned tasks (Employee)
   - Update task status via dropdown
   - Create new tasks with priority and due dates
   - Delete tasks (Employer only)

2. **Event Management**
   - View upcoming events
   - Create company-wide or team events (Employer)
   - See event participants and dates

3. **Personal Todos**
   - Create private todos (Employee)
   - Mark todos as complete
   - Todos are not visible to employers

4. **Analytics Dashboard**
   - Task completion rates
   - Active task counts
   - Employee workload distribution
   - Upcoming events count

## 🔧 Development

### Running Tests

Test the backend API endpoints:

```bash
node test-backend.js
```

### Database Management

```bash
# Create a new migration
npm run prisma:migrate

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Open Prisma Studio (database GUI)
npx prisma studio
```

### Code Structure

- **Routes**: Define API endpoints and apply middleware
- **Controllers**: Handle HTTP requests/responses
- **Services**: Contain business logic and database operations
- **Middlewares**: Authentication, authorization, validation, error handling
- **Utils**: Reusable utility functions

## 🔐 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcryptjs for password security
- **Role-Based Access Control**: Middleware enforces permissions
- **Input Validation**: Zod schemas validate all inputs
- **CORS**: Configured for cross-origin requests
- **Error Handling**: Centralized error handling middleware

## 📝 Environment Variables

Required environment variables:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/orbitwork
JWT_SECRET=your-secret-key-here
PORT=4000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

For detailed backend setup instructions, see [BACKEND_SETUP.md](./BACKEND_SETUP.md)

For issues or questions, please open an issue on the repository.

---

**Built with ❤️ for modern team management**
