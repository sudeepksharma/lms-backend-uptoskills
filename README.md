# LMS Backend

A modular Learning Management System (LMS) backend built using Node.js, Express.js, and PostgreSQL.

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- pg
- express-validator
- dotenv

---

## Project Structure

```text
src
├── config
│   └── db.js
│
├── middlewares
│   ├── errorMiddleware.js
│   └── validateMiddleware.js
│
├── modules
│   └── lesson
│       ├── lesson.controller.js
│       ├── lesson.repository.js
│       ├── lesson.routes.js
│       ├── lesson.service.js
│       └── lesson.validation.js
│
├── utils
│   └── responseHandler.js
```

---

## Features Implemented

### Lesson Module

- Create Lesson
- Get All Lessons
- Get Lesson By ID
- Update Lesson
- Delete Lesson
- Get Lessons By Course ID

### Validation

Implemented request validation using `express-validator`.

### Error Handling

Centralized error handling using custom middleware.

### Response Handling

Standardized API responses using reusable response handlers.

### Database Layer

Implemented Repository Pattern for database operations.

---

## Environment Variables

Create a `.env` file in the root directory:

```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=lms
DB_PASSWORD=your_password
DB_PORT=5432

PORT=8000
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd lms-backend
```

### Install Dependencies

```bash
npm install
```

### Run Server

```bash
npm start
```

Server will start on:

```text
http://localhost:8000
```

---

## API Endpoints

### Get All Lessons

```http
GET /api/lessons
```

### Get Lesson By ID

```http
GET /api/lessons/:id
```

### Create Lesson

```http
POST /api/lessons
```

Request Body:

```json
{
  "course_id": 1,
  "title": "Introduction",
  "content": "Lesson Content",
  "order_index": 1,
  "duration_min": 20
}
```

### Update Lesson

```http
PUT /api/lessons/:id
```

Request Body:

```json
{
  "title": "Updated Lesson",
  "content": "Updated Content",
  "order_index": 1,
  "duration_min": 25
}
```

### Delete Lesson

```http
DELETE /api/lessons/:id
```

### Get Lessons By Course ID

```http
GET /api/lessons/course/:courseId
```

---

## Architecture

The project follows a layered architecture:

```text
Route
 ↓
Validation
 ↓
Controller
 ↓
Service
 ↓
Repository
 ↓
PostgreSQL
```

### Responsibilities

- Routes → Define API endpoints
- Controller → Handle requests and responses
- Service → Business logic
- Repository → Database operations
- Middleware → Validation and error handling
- Utils → Shared utility functions

---

## Future Enhancements

- Course Module
- User Authentication & Authorization
- UUID Support
- PATCH APIs for Partial Updates
- Logging
- Unit Testing
- API Documentation (Swagger)
