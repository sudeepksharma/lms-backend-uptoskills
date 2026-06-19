# LMS Backend

A Learning Management System (LMS) backend built using Node.js, Express.js, PostgreSQL, and Sequelize ORM.

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- Express Validator
- Dotenv

---

## Project Structure

```text
lms-backend/
│
├── server.js
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── courseController.js
│   │   └── lessonController.js
│   │
│   ├── models/
│   │   ├── course.js
│   │   ├── lesson.js
│   │   └── index.js
│   │
│   ├── routes/
│   │   ├── courseRoutes.js
│   │   └── lessonRoutes.js
│   │
│   ├── validators/
│   │   ├── courseValidator.js
│   │   └── lessonValidator.js
│   │
│   ├── middlewares/
│   │   ├── validateMiddleware.js
│   │   └── errorMiddleware.js
│   │
│   └── utils/
│       └── responseHandler.js
│
└── .env
```

---

## Database Design

### Course

| Field          | Type    |
| -------------- | ------- |
| course_id      | UUID    |
| title          | STRING  |
| description    | TEXT    |
| category       | STRING  |
| level          | STRING  |
| cover_url      | STRING  |
| mentor_id      | UUID    |
| enrolled_count | INTEGER |

### Lesson

| Field        | Type    |
| ------------ | ------- |
| lesson_id    | UUID    |
| title        | STRING  |
| content      | TEXT    |
| duration_min | INTEGER |
| course_id    | UUID    |

---

## Relationships

```text
Course (1)
    │
    │ hasMany
    ▼
Lesson (N)

Lesson belongsTo Course
```

---

## API Endpoints

### Course APIs

| Method | Endpoint         | Description      |
| ------ | ---------------- | ---------------- |
| POST   | /api/courses     | Create Course    |
| GET    | /api/courses     | Get All Courses  |
| GET    | /api/courses/:id | Get Course By ID |
| PUT    | /api/courses/:id | Update Course    |
| DELETE | /api/courses/:id | Delete Course    |

---

### Lesson APIs

| Method | Endpoint         | Description      |
| ------ | ---------------- | ---------------- |
| POST   | /api/lessons     | Create Lesson    |
| GET    | /api/lessons     | Get All Lessons  |
| GET    | /api/lessons/:id | Get Lesson By ID |
| PUT    | /api/lessons/:id | Update Lesson    |
| DELETE | /api/lessons/:id | Delete Lesson    |

---

## Request Flow

```text
Client Request
      │
      ▼
Routes
      │
      ▼
Validators
      │
      ▼
Controllers
      │
      ▼
Sequelize Models
      │
      ▼
PostgreSQL Database
      │
      ▼
Response Handler
      │
      ▼
Client Response
```

---

## Validation

### Course Validation

- Title is required
- Description is optional

### Lesson Validation

- Title is required
- Content is required
- Course ID must be a valid UUID

---

## Error Handling

Global error handling is implemented using:

```js
errorMiddleware.js;
```

Validation errors are handled through:

```js
validateMiddleware.js;
```

Standard response format:

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

Error format:

```json
{
  "success": false,
  "message": "Error Message"
}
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

### Configure Environment Variables

Create a `.env` file:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=lms_db
DB_USER=postgres
DB_PASSWORD=password
```

### Run Application

```bash
npm start
```

Server starts on:

```text
http://localhost:5000
```

---

## Team Responsibility

### Sudeep Sharma – Lesson & Content Management

Implemented:

- Lesson CRUD APIs
- Course-Lesson Relationship
- Lesson Validation
- Course Update API
- Course Delete API
- Response Handling
- Error Handling
- PostgreSQL Integration using Sequelize

---

## Future Enhancements

- Authentication & Authorization
- Enrollment Management
- Progress Tracking
- AI Mentor Integration
- Search & Filtering
- Pagination & Sorting

---

## Author

Sudeep Sharma
