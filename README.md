# 📋 Full-Stack Todo Application

A complete, production-ready todo application with React frontend, Flask backend, SQLite database, and advanced features.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Python](https://img.shields.io/badge/Python-3.8+-blue)
![React](https://img.shields.io/badge/React-18+-blue)

## ✨ Features

### Core Functionality
- ✅ Create, read, update, delete todos
- ✅ Task categories and tagging
- ✅ Priority levels (Low, Medium, High, Urgent)
- ✅ Task status tracking (Pending, In Progress, Completed, Cancelled)
- ✅ Due dates with overdue detection
- ✅ Subtasks support
- ✅ Task descriptions and notes

### Advanced Features
- 🔐 **User Authentication** - JWT token-based auth with secure password hashing
- 📊 **Analytics Dashboard** - Real-time task statistics and completion rates
- 🏷️ **Categories** - Organize tasks with custom categories and colors
- 🔍 **Filtering & Sorting** - Filter by status, priority, category, and sort options
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Modern UI** - Beautiful Tailwind CSS styling
- 📈 **Progress Tracking** - Visual progress bars and completion percentages
- 🚀 **RESTful API** - Complete API with comprehensive endpoints

## 🏗️ Project Structure

```
todo-fullstack/
├── backend/                   # Flask API Server
│   ├── app.py                # Main Flask application
│   ├── requirements.txt       # Python dependencies
│   ├── .env.example          # Environment template
│   └── README.md             # Backend documentation
│
├── frontend/                  # React Web Application
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/            # Page components
│   │   ├── App.jsx           # Main App component
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Styling
│   ├── public/               # Static assets
│   ├── index.html            # HTML template
│   ├── vite.config.js        # Vite configuration
│   ├── package.json          # Dependencies
│   └── README.md             # Frontend documentation
│
├── docs/                      # Documentation
│   ├── API.md                # API documentation
│   ├── SETUP.md              # Setup instructions
│   └── DEPLOYMENT.md         # Deployment guide
│
└── README.md                 # This file
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

5. **Run the server**
   ```bash
   python app.py
   ```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

The application will open at `http://localhost:5173`

## 📚 API Documentation

### Authentication Endpoints

```
POST /api/auth/register
- Register new user
- Body: { username, email, password }

POST /api/auth/login
- Login user
- Body: { username, password }
- Returns: { access_token, user }

GET /api/auth/profile
- Get current user profile
- Headers: Authorization: Bearer <token>
```

### Todo Endpoints

```
GET /api/todos
- Get all user's todos
- Query params: status, priority, category_id, sort_by, order

POST /api/todos
- Create new todo
- Body: { title, description, priority, due_date, category_id }

GET /api/todos/<id>
- Get specific todo

PUT /api/todos/<id>
- Update todo
- Body: { title, description, priority, status, due_date, category_id }

DELETE /api/todos/<id>
- Delete todo
```

### Categories Endpoints

```
GET /api/categories
- Get all user's categories

POST /api/categories
- Create new category
- Body: { name, color }

DELETE /api/categories/<id>
- Delete category
```

### Analytics Endpoints

```
GET /api/analytics/dashboard
- Get dashboard analytics and statistics
```

See [API.md](docs/API.md) for complete API documentation.

## 🎨 Tech Stack

### Backend
- **Framework**: Flask 2.3
- **Database**: SQLite with SQLAlchemy ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Werkzeug password hashing
- **CORS**: Flask-CORS for cross-origin requests

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Date Handling**: date-fns

## 🔐 Security Features

- ✓ Password hashing with bcrypt
- ✓ JWT token authentication
- ✓ CORS protection
- ✓ SQL injection prevention (SQLAlchemy ORM)
- ✓ XSS protection
- ✓ Environment variable configuration
- ✓ Secure session management

## 📊 Database Schema

### Users Table
- id (Primary Key)
- username (Unique)
- email (Unique)
- password_hash
- created_at
- updated_at

### Todos Table
- id (Primary Key)
- title
- description
- priority (low, medium, high, urgent)
- status (pending, in_progress, completed, cancelled)
- due_date
- completed_at
- user_id (Foreign Key)
- category_id (Foreign Key)
- created_at
- updated_at

### Categories Table
- id (Primary Key)
- name
- color
- user_id (Foreign Key)
- created_at

### Subtasks Table
- id (Primary Key)
- title
- completed
- todo_id (Foreign Key)
- created_at
- updated_at

## 🚀 Deployment

### Deploy to Heroku

1. **Backend**
   ```bash
   cd backend
   heroku create your-app-name
   git push heroku main
   ```

2. **Frontend**
   ```bash
   cd frontend
   npm run build
   # Deploy dist folder to Netlify or Vercel
   ```

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed deployment instructions.

## 📈 Features Breakdown

### Dashboard View
- Real-time task overview
- Task statistics
- Completion progress
- Quick actions for creating/updating tasks

### Analytics View
- Total task count
- Completed vs pending tasks
- Completion rate with circular progress
- Tasks by priority distribution
- Tasks by status distribution
- Performance tips and suggestions

### Categories Management
- Create custom categories
- Choose custom colors for categories
- View task count per category
- Delete categories

### Task Management
- Inline editing of task titles
- Status changes with quick buttons
- Priority selection with color coding
- Category assignment
- Due date tracking with countdown
- Subtask support
- Detailed task descriptions

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 💡 Future Enhancements

- [ ] Real-time collaboration
- [ ] Task reminders and notifications
- [ ] Recurring tasks
- [ ] Task templates
- [ ] Time tracking
- [ ] Mobile app (React Native)
- [ ] Dark mode
- [ ] Email notifications
- [ ] Calendar view
- [ ] Team workspaces

## 🆘 Support

For support, email support@todoapp.com or open an issue on GitHub.

---

**Made with ❤️ for productivity**
