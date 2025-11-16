# To-Do List Backend API

A RESTful API backend for a To-Do List application built with Node.js, Express.js, and MongoDB. This API provides authentication and task management features with JWT-based authentication.

## Features

- 🔐 User authentication (Signup, Login)
- 📝 Task CRUD operations
- 🔍 Task search functionality
- 📅 Tasks grouped by week
- 🔒 JWT-based authentication
- 🛡️ Password encryption with bcrypt
- ✅ Task status management (Open/Completed)
- 🎯 Priority levels (Low, Medium, High)

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
cp env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=3000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-list

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-characters
JWT_EXPIRES_IN=7d
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication

All task endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_token>
```

---

## API Endpoints

### Authentication Endpoints

#### 1. User Signup
**POST** `/api/auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "..."
    },
    "token": "jwt_token_here"
  }
}
```

#### 2. User Login
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "createdAt": "..."
    },
    "token": "jwt_token_here"
  }
}
```

#### 3. Get Current User
**GET** `/api/auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "User profile retrieved successfully",
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "..."
  }
}
```

---

### Task Endpoints

All task endpoints require authentication.

#### 4. Create Task
**POST** `/api/tasks`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Complete project",
  "description": "Finish the backend integration",
  "dateTime": "2024-12-25T10:00:00.000Z",
  "priority": "High"
}
```

**Priority Options:** `Low`, `Medium`, `High` (default: `Low`)

**Response (201):**
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "...",
    "user": "...",
    "title": "Complete project",
    "description": "Finish the backend integration",
    "dateTime": "2024-12-25T10:00:00.000Z",
    "priority": "High",
    "status": "Open",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

#### 5. Get All Tasks
**GET** `/api/tasks`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": [
    {
      "_id": "...",
      "title": "Complete project",
      "description": "...",
      "dateTime": "2024-12-25T10:00:00.000Z",
      "priority": "High",
      "status": "Open",
      ...
    }
  ],
  "count": 1
}
```

#### 6. Get Tasks Grouped by Week
**GET** `/api/tasks/weeks`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Tasks grouped by week retrieved successfully",
  "data": [
    {
      "weekStart": "2024-12-23T00:00:00.000Z",
      "weekEnd": "2024-12-29T23:59:59.999Z",
      "openTasksCount": 2,
      "completedTasksCount": 1,
      "tasks": [...]
    }
  ],
  "count": 1
}
```

#### 7. Search Tasks
**GET** `/api/tasks/search?q=keyword`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `q` (required): Search keyword

**Response (200):**
```json
{
  "success": true,
  "message": "Search completed successfully",
  "data": [...],
  "count": 1,
  "query": "keyword"
}
```

#### 8. Update Task
**PUT** `/api/tasks/:id`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Updated task title",
  "description": "Updated description",
  "dateTime": "2024-12-26T14:00:00.000Z",
  "priority": "Medium"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task updated successfully",
  "data": {...}
}
```

#### 9. Delete Task
**DELETE** `/api/tasks/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": {...}
}
```

#### 10. Update Task Status
**PATCH** `/api/tasks/:id/status`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "Completed"
}
```

**Status Options:** `Open`, `Completed`

**Response (200):**
```json
{
  "success": true,
  "message": "Task status updated successfully",
  "data": {...}
}
```

---

## Error Responses

All endpoints return errors in the following format:

```json
{
  "success": false,
  "message": "Error message here",
  "error": "Detailed error (in development mode)"
}
```

**Common Status Codes:**
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

---

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── auth.controller.js # Authentication logic
│   │   └── task.controller.js # Task CRUD logic
│   ├── middleware/
│   │   └── auth.middleware.js # JWT authentication middleware
│   ├── models/
│   │   ├── user.model.js      # User schema
│   │   └── task.model.js      # Task schema
│   ├── routes/
│   │   ├── auth.routes.js     # Authentication routes
│   │   └── task.routes.js     # Task routes
│   └── utils/
│       └── weekHelper.js      # Week calculation utilities
├── .env                       # Environment variables (create from env.example)
├── env.example                # Environment variables template
├── package.json               # Dependencies and scripts
├── server.js                  # Entry point
└── README.md                  # This file
```

---

## Security Notes

- Always use a strong `JWT_SECRET` in production (minimum 32 characters)
- Never commit your `.env` file to version control
- Use HTTPS in production
- Implement rate limiting for production use
- Validate and sanitize all user inputs

---

## License

ISC

---

## Author

To-Do List Backend API
