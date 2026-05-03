# Todo API Backend

Flask-based RESTful API for the Todo application with JWT authentication, SQLAlchemy ORM, and comprehensive task management.

## Quick Start

### Setup

1. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

4. **Run server:**
   ```bash
   python app.py
   ```

Server runs on `http://localhost:5000`

## Features

### Authentication
- User registration and login
- JWT token-based authentication
- Secure password hashing
- User profile management

### Todo Management
- Create, read, update, delete todos
- Task priorities (low, medium, high, urgent)
- Task status tracking (pending, in_progress, completed, cancelled)
- Due date handling with overdue detection
- Task descriptions and detailed notes
- Subtask support for complex tasks

### Categories
- Custom category creation
- Color-coded categories
- Category-based filtering
- Task organization

### Analytics
- Dashboard statistics
- Completion rate calculation
- Task distribution by priority and status
- Overdue task detection

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Todos
- `GET /api/todos` - Get all todos (with filtering)
- `POST /api/todos` - Create todo
- `GET /api/todos/<id>` - Get specific todo
- `PUT /api/todos/<id>` - Update todo
- `DELETE /api/todos/<id>` - Delete todo

### Subtasks
- `POST /api/todos/<id>/subtasks` - Create subtask
- `PUT /api/subtasks/<id>` - Update subtask
- `DELETE /api/subtasks/<id>` - Delete subtask

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category
- `DELETE /api/categories/<id>` - Delete category

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard stats

See [docs/API.md](../docs/API.md) for complete API documentation.

## Database Models

### User
```python
- id (Integer, Primary Key)
- username (String, Unique)
- email (String, Unique)
- password_hash (String)
- created_at (DateTime)
- updated_at (DateTime)
```

### Todo
```python
- id (Integer, Primary Key)
- title (String)
- description (Text)
- priority (String: low, medium, high, urgent)
- status (String: pending, in_progress, completed, cancelled)
- due_date (DateTime, Optional)
- completed_at (DateTime, Optional)
- user_id (Integer, Foreign Key)
- category_id (Integer, Foreign Key, Optional)
- created_at (DateTime)
- updated_at (DateTime)
```

### Category
```python
- id (Integer, Primary Key)
- name (String)
- color (String)
- user_id (Integer, Foreign Key)
- created_at (DateTime)
```

### Subtask
```python
- id (Integer, Primary Key)
- title (String)
- completed (Boolean)
- todo_id (Integer, Foreign Key)
- created_at (DateTime)
- updated_at (DateTime)
```

## Configuration

### Environment Variables

```env
# Flask
FLASK_ENV=development
FLASK_DEBUG=True

# Database
DATABASE_URL=sqlite:///todo.db

# JWT
JWT_SECRET_KEY=your-secret-key

# Server
API_HOST=0.0.0.0
API_PORT=5000

# CORS
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

## Development

### Install Development Dependencies
```bash
pip install pytest pytest-cov
```

### Run Tests
```bash
pytest
```

### Code Style
```bash
pip install pylint
pylint app.py
```

## Production Deployment

### Using Gunicorn
```bash
pip install gunicorn
gunicorn app:app --workers 4 --bind 0.0.0.0:5000
```

### Using Docker
```bash
docker build -t todo-api .
docker run -p 5000:5000 todo-api
```

### Database for Production
- Use PostgreSQL instead of SQLite
- Update DATABASE_URL in .env
- Install psycopg2: `pip install psycopg2-binary`

## Project Structure

```
backend/
├── app.py              # Main application file
├── requirements.txt    # Python dependencies
├── .env.example       # Environment template
├── todo.db            # SQLite database (generated)
└── README.md          # This file
```

## Key Dependencies

- **Flask 2.3**: Web framework
- **Flask-CORS**: Cross-origin resource sharing
- **Flask-SQLAlchemy**: ORM
- **Flask-JWT-Extended**: JWT authentication
- **Werkzeug**: Security utilities
- **python-dotenv**: Environment variable management

## Error Handling

The API includes comprehensive error handling:
- 400 Bad Request - Invalid input
- 401 Unauthorized - Auth required
- 404 Not Found - Resource missing
- 409 Conflict - Duplicate resource
- 500 Server Error - Internal error

## Security Considerations

✓ Password hashing with Werkzeug
✓ JWT token validation
✓ CORS protection
✓ SQL injection prevention (ORM)
✓ XSS protection
✓ Secure headers
✓ Environment-based configuration

## Monitoring & Logging

Add logging for production:
```python
import logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)
```

## Troubleshooting

### ImportError for flask_cors
```bash
pip install flask-cors
```

### Database locked error
```bash
# Remove old database
rm todo.db
python app.py
```

### Port already in use
Change `API_PORT` in .env or use:
```bash
python app.py --port 5001
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License - feel free to use and modify

---

For detailed setup instructions, see [docs/SETUP.md](../docs/SETUP.md)
For API documentation, see [docs/API.md](../docs/API.md)
