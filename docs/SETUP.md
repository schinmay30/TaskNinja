# Setup Instructions

Complete setup guide for the Todo Full-Stack Application.

## Prerequisites

### System Requirements
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn
- Git
- Database: SQLite (included with Python)

### Check Installation

```bash
python --version
node --version
npm --version
```

## Full Installation

### Step 1: Clone or Extract Project

```bash
# If cloning from git
git clone <repository-url>

# Or extract from zip
unzip todo-fullstack.zip
cd todo-fullstack
```

### Step 2: Backend Setup

#### 2.1 Navigate to Backend
```bash
cd backend
```

#### 2.2 Create Virtual Environment

**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

#### 2.3 Install Python Dependencies
```bash
pip install -r requirements.txt
```

#### 2.4 Configure Environment
```bash
# Copy example file
cp .env.example .env

# Edit .env with your settings
nano .env  # or use your preferred editor
```

**Example .env:**
```
FLASK_ENV=development
FLASK_DEBUG=True
DATABASE_URL=sqlite:///todo.db
JWT_SECRET_KEY=your-super-secret-key-change-this-12345
API_HOST=0.0.0.0
API_PORT=5000
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

#### 2.5 Initialize Database
```bash
python
>>> from app import app, db
>>> with app.app_context():
>>>     db.create_all()
>>> exit()
```

#### 2.6 Run Backend Server
```bash
python app.py
```

You should see:
```
 * Running on http://0.0.0.0:5000
 * Debug mode: on
```

### Step 3: Frontend Setup

**Open a new terminal window** and navigate to the project root.

#### 3.1 Navigate to Frontend
```bash
cd frontend
```

#### 3.2 Install Node Dependencies
```bash
npm install
```

This will install:
- React 18
- Vite (build tool)
- Tailwind CSS
- Axios
- React Router
- date-fns
- lucide-react

#### 3.3 (Optional) Configure API URL

Edit `frontend/src/App.jsx` and update the API URL if needed:

```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
```

Or create a `.env` file in the frontend directory:

```
VITE_API_URL=http://localhost:5000/api
```

#### 3.4 Run Development Server
```bash
npm run dev
```

You should see:
```
VITE v4.x.x  build tool

➜  Local:   http://localhost:5173/
➜  press h to show help
```

## Accessing the Application

1. **Open browser** to `http://localhost:5173`
2. **Create account** or login
3. **Start using** the todo app!

### Default Test Account

After first setup, you can create an account or use test credentials.

## Troubleshooting

### Backend Issues

#### Port 5000 Already in Use
```bash
# Change port in .env
API_PORT=5001

# Or kill process using port
lsof -i :5000
kill -9 <PID>
```

#### ModuleNotFoundError: No module named 'flask'
```bash
# Activate virtual environment
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate      # Windows

# Reinstall dependencies
pip install -r requirements.txt
```

#### Database Error
```bash
# Remove old database and reinitialize
rm todo.db
python app.py
```

### Frontend Issues

#### Port 5173 Already in Use
```bash
npm run dev -- --port 5174
```

#### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### API Connection Error
1. Make sure backend is running on port 5000
2. Check CORS_ORIGINS in backend/.env
3. Verify API_BASE_URL in frontend code

## Development Setup

### Installing New Dependencies

**Backend (Python):**
```bash
pip install package_name
pip freeze > requirements.txt
```

**Frontend (Node):**
```bash
npm install package_name
```

### Code Quality

**Backend:**
```bash
# Install linter
pip install pylint
pylint app.py
```

**Frontend:**
```bash
# Install linter
npm install --save-dev eslint
npm run lint
```

## Database Management

### View Database
```bash
# Using sqlite3 CLI
sqlite3 todo.db

# View tables
.tables

# View schema
.schema todos

# Query data
SELECT * FROM todos;
```

### Reset Database
```bash
# Remove old database
rm todo.db

# Reinitialize
python
>>> from app import app, db
>>> with app.app_context():
>>>     db.create_all()
```

## Production Setup

### Backend Production

1. **Use production WSGI server:**
   ```bash
   pip install gunicorn
   gunicorn app:app
   ```

2. **Update .env:**
   ```
   FLASK_ENV=production
   FLASK_DEBUG=False
   JWT_SECRET_KEY=<strong-random-key>
   DATABASE_URL=postgresql://user:password@localhost/todo_db
   ```

3. **Use proper database:**
   - PostgreSQL recommended for production
   - Update requirements.txt with psycopg2

### Frontend Production

1. **Build for production:**
   ```bash
   npm run build
   ```

2. **Deploy dist folder:**
   - Netlify
   - Vercel
   - AWS S3 + CloudFront
   - GitHub Pages

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

## Common Commands Reference

### Backend
```bash
# Activate venv
source venv/bin/activate

# Run development server
python app.py

# Run production server
gunicorn app:app

# Deactivate venv
deactivate

# Reset database
rm todo.db
```

### Frontend
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Next Steps

1. **Create an account** - Register with username, email, password
2. **Create a todo** - Click "Add New Todo" button
3. **Explore features** - Try categories, analytics, filtering
4. **Customize** - Modify colors, priorities, due dates
5. **Deploy** - Follow DEPLOYMENT.md for production

## Additional Resources

- [API Documentation](API.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

## Support

If you encounter issues:

1. Check troubleshooting section above
2. Review error messages carefully
3. Check environment variables are set correctly
4. Ensure both frontend and backend are running
5. Clear browser cache and restart servers

---

Happy coding! 🚀
