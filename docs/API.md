# API Documentation

Complete API reference for the Todo Application backend.

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require an Authorization header:

```
Authorization: Bearer <access_token>
```

## Response Format

All responses are in JSON format:

```json
{
  "message": "Success message",
  "data": { ... }
}
```

## Endpoints

### Auth Routes

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "username": "string (required, unique)",
  "email": "string (required, unique, valid email)",
  "password": "string (required, min 6 chars)"
}

Response: 201 Created
{
  "message": "User created successfully",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "created_at": "2024-05-03T10:00:00"
  }
}
```

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "username": "string (required)",
  "password": "string (required)"
}

Response: 200 OK
{
  "message": "Login successful",
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "created_at": "2024-05-03T10:00:00"
  }
}
```

#### Get Profile
```http
GET /auth/profile
Authorization: Bearer <token>

Response: 200 OK
{
  "id": 1,
  "username": "john_doe",
  "email": "john@example.com",
  "created_at": "2024-05-03T10:00:00"
}
```

### Todo Routes

#### Get All Todos
```http
GET /todos?status=pending&priority=high&category_id=1&sort_by=due_date&order=asc
Authorization: Bearer <token>

Query Parameters:
- status: pending | in_progress | completed | cancelled (optional)
- priority: low | medium | high | urgent (optional)
- category_id: integer (optional)
- sort_by: created_at | due_date | priority (optional, default: created_at)
- order: asc | desc (optional, default: desc)

Response: 200 OK
[
  {
    "id": 1,
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "priority": "high",
    "status": "pending",
    "due_date": "2024-05-10T00:00:00",
    "completed_at": null,
    "created_at": "2024-05-03T10:00:00",
    "updated_at": "2024-05-03T10:00:00",
    "category": {
      "id": 1,
      "name": "Shopping",
      "color": "#3498db",
      "todo_count": 5
    },
    "is_overdue": false,
    "days_until_due": 7,
    "completion_percentage": 100,
    "subtasks": [
      {
        "id": 1,
        "title": "Buy milk",
        "completed": true,
        "created_at": "2024-05-03T10:00:00"
      }
    ]
  }
]
```

#### Create Todo
```http
POST /todos
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "string (required, max 255)",
  "description": "string (optional, max 500)",
  "priority": "medium | low | high | urgent (optional, default: medium)",
  "category_id": "integer (optional)",
  "due_date": "ISO 8601 datetime (optional)"
}

Response: 201 Created
{
  "message": "Todo created",
  "todo": { ... }
}
```

#### Get Single Todo
```http
GET /todos/1
Authorization: Bearer <token>

Response: 200 OK
{
  "id": 1,
  "title": "Buy groceries",
  ... (full todo object with subtasks)
}
```

#### Update Todo
```http
PUT /todos/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "string (optional)",
  "description": "string (optional)",
  "priority": "string (optional)",
  "status": "string (optional)",
  "due_date": "ISO 8601 datetime (optional)",
  "category_id": "integer (optional)"
}

Response: 200 OK
{
  "message": "Todo updated",
  "todo": { ... }
}
```

#### Delete Todo
```http
DELETE /todos/1
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Todo deleted"
}
```

### Subtask Routes

#### Create Subtask
```http
POST /todos/1/subtasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "string (required, max 255)"
}

Response: 201 Created
{
  "message": "Subtask created",
  "subtask": {
    "id": 1,
    "title": "Buy milk",
    "completed": false,
    "created_at": "2024-05-03T10:00:00"
  }
}
```

#### Update Subtask
```http
PUT /subtasks/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "string (optional)",
  "completed": "boolean (optional)"
}

Response: 200 OK
{
  "message": "Subtask updated",
  "subtask": { ... }
}
```

#### Delete Subtask
```http
DELETE /subtasks/1
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Subtask deleted"
}
```

### Category Routes

#### Get All Categories
```http
GET /categories
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": 1,
    "name": "Shopping",
    "color": "#3498db",
    "todo_count": 5
  }
]
```

#### Create Category
```http
POST /categories
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "string (required, max 50)",
  "color": "hex color code (optional, default: #3498db)"
}

Response: 201 Created
{
  "message": "Category created",
  "category": { ... }
}
```

#### Delete Category
```http
DELETE /categories/1
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Category deleted"
}
```

### Analytics Routes

#### Get Dashboard Analytics
```http
GET /analytics/dashboard
Authorization: Bearer <token>

Response: 200 OK
{
  "total_tasks": 25,
  "completed_tasks": 15,
  "pending_tasks": 8,
  "in_progress_tasks": 2,
  "overdue_tasks": 3,
  "high_priority_tasks": 5,
  "completion_rate": 60.0,
  "by_priority": {
    "urgent": 1,
    "high": 4,
    "medium": 12,
    "low": 8
  },
  "by_status": {
    "pending": 8,
    "in_progress": 2,
    "completed": 15,
    "cancelled": 0
  }
}
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid username or password"
}
```

### 404 Not Found
```json
{
  "error": "Todo not found"
}
```

### 409 Conflict
```json
{
  "error": "Username already exists"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Rate Limiting

Currently no rate limiting is implemented. For production, implement rate limiting using Flask-Limiter.

## Pagination

Currently no pagination is implemented. For large datasets, implement pagination in the GET endpoints.

## Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `401 Unauthorized` - Authentication required
- `404 Not Found` - Resource not found
- `409 Conflict` - Resource already exists
- `500 Internal Server Error` - Server error

---

For more information, see the main README.md
