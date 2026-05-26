"""
Todo API Backend
Full-featured RESTful API with JWT authentication, task management, and analytics
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
from functools import wraps
import os
from dotenv import load_dotenv

load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///todo.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'your-secret-key-change-in-production')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(days=30)

# Initialize extensions
db = SQLAlchemy(app)
jwt = JWTManager(app)

# ==================== DATABASE MODELS ====================

class User(db.Model):
    """User model with authentication"""
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False, index=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relationships
    todos = db.relationship('Todo', backref='user', lazy=True, cascade='all, delete-orphan')
    categories = db.relationship('Category', backref='user', lazy=True, cascade='all, delete-orphan')
    
    def set_password(self, password):
        """Hash and set password"""
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        """Verify password"""
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'created_at': self.created_at.isoformat()
        }


class Category(db.Model):
    """Task categories"""
    __tablename__ = 'categories'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), nullable=False)
    color = db.Column(db.String(7), default='#3498db')
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    todos = db.relationship('Todo', backref='category', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'color': self.color,
            'todo_count': len(self.todos)
        }


class Todo(db.Model):
    """Todo/Task model"""
    __tablename__ = 'todos'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text)
    priority = db.Column(db.String(10), default='medium')  # low, medium, high, urgent
    status = db.Column(db.String(20), default='pending')  # pending, in_progress, completed, cancelled
    due_date = db.Column(db.DateTime)
    completed_at = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, index=True)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Foreign keys
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    category_id = db.Column(db.Integer, db.ForeignKey('categories.id'))
    
    # Relationships
    subtasks = db.relationship('Subtask', backref='todo', lazy=True, cascade='all, delete-orphan')
    
    def is_overdue(self):
        """Check if task is overdue"""
        if self.due_date and self.status != 'completed':
            return datetime.utcnow() > self.due_date
        return False
    
    def days_until_due(self):
        """Get days until due date"""
        if self.due_date:
            delta = (self.due_date - datetime.utcnow()).days
            return delta
        return None
    
    def completion_percentage(self):
        """Calculate completion percentage based on subtasks"""
        if not self.subtasks:
            return 100 if self.status == 'completed' else 0
        completed = sum(1 for st in self.subtasks if st.completed)
        return int((completed / len(self.subtasks)) * 100)
    
    def to_dict(self, include_subtasks=False):
        data = {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'priority': self.priority,
            'status': self.status,
            'due_date': self.due_date.isoformat() if self.due_date else None,
            'completed_at': self.completed_at.isoformat() if self.completed_at else None,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat(),
            'category': self.category.to_dict() if self.category else None,
            'is_overdue': self.is_overdue(),
            'days_until_due': self.days_until_due(),
            'completion_percentage': self.completion_percentage()
        }
        
        if include_subtasks and self.subtasks:
            data['subtasks'] = [st.to_dict() for st in self.subtasks]
        
        return data


class Subtask(db.Model):
    """Subtasks within a todo"""
    __tablename__ = 'subtasks'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    completed = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    todo_id = db.Column(db.Integer, db.ForeignKey('todos.id'), nullable=False)
    
    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'completed': self.completed,
            'created_at': self.created_at.isoformat()
        }


# ==================== AUTHENTICATION ROUTES ====================

@app.route('/api/auth/register', methods=['POST'])
def register():
    """Register new user"""
    data = request.get_json()
    
    if not data or not data.get('username') or not data.get('email') or not data.get('password'):
        return jsonify({'error': 'Missing required fields'}), 400
    
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'error': 'Username already exists'}), 409
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'error': 'Email already exists'}), 409
    
    user = User(username=data['username'], email=data['email'])
    user.set_password(data['password'])
    
    db.session.add(user)
    db.session.commit()
    
    return jsonify({'message': 'User created successfully', 'user': user.to_dict()}), 201


@app.route('/api/auth/login', methods=['POST'])
def login():
    """Login user and return JWT token"""
    data = request.get_json()
    
    if not data or not data.get('username') or not data.get('password'):
        return jsonify({'error': 'Missing username or password'}), 400
    
    user = User.query.filter_by(username=data['username']).first()
    
    if not user or not user.check_password(data['password']):
        return jsonify({'error': 'Invalid username or password'}), 401
    

    access_token = create_access_token(identity=str(user.id))
=======
    access_token = create_access_token(identity=user.id)

    
    return jsonify({
        'message': 'Login successful',
        'access_token': access_token,
        'user': user.to_dict()
    }), 200


@app.route('/api/auth/profile', methods=['GET'])
@jwt_required()
def get_profile():
    """Get current user profile"""

    user_id = int(get_jwt_identity())

    user_id = get_jwt_identity()
 
    user = User.query.get(user_id)
    
    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    return jsonify(user.to_dict()), 200


# ==================== TODOS ROUTES ====================

@app.route('/api/todos', methods=['GET'])
@jwt_required()
def get_todos():
    """Get all todos for current user with filtering and sorting"""

    user_id = int(get_jwt_identity())

    user_id = get_jwt_identity()
 
    
    # Query parameters
    status = request.args.get('status')
    priority = request.args.get('priority')
    category_id = request.args.get('category_id')
    sort_by = request.args.get('sort_by', 'created_at')
    order = request.args.get('order', 'desc')
    
    query = Todo.query.filter_by(user_id=user_id)
    
    # Apply filters
    if status:
        query = query.filter_by(status=status)
    if priority:
        query = query.filter_by(priority=priority)
    if category_id:
        query = query.filter_by(category_id=category_id)
    
    # Apply sorting
    if sort_by == 'due_date':
        query = query.order_by(Todo.due_date.asc() if order == 'asc' else Todo.due_date.desc())
    elif sort_by == 'priority':
        priority_order = {'urgent': 1, 'high': 2, 'medium': 3, 'low': 4}
        # Note: In production, use database-level sorting
    else:
        query = query.order_by(Todo.created_at.desc() if order == 'desc' else Todo.created_at.asc())
    
    todos = query.all()
    return jsonify([todo.to_dict(include_subtasks=True) for todo in todos]), 200


@app.route('/api/todos', methods=['POST'])
@jwt_required()
def create_todo():
    """Create a new todo"""

    user_id = int(get_jwt_identity())

    user_id = get_jwt_identity()

    data = request.get_json()
    
    if not data or not data.get('title'):
        return jsonify({'error': 'Title is required'}), 400
    
    todo = Todo(
        user_id=user_id,
        title=data['title'],
        description=data.get('description'),
        priority=data.get('priority', 'medium'),
        category_id=data.get('category_id'),
        due_date=datetime.fromisoformat(data['due_date']) if data.get('due_date') else None
    )
    
    db.session.add(todo)
    db.session.commit()
    
    return jsonify({'message': 'Todo created', 'todo': todo.to_dict()}), 201


@app.route('/api/todos/<int:todo_id>', methods=['GET'])
@jwt_required()
def get_todo(todo_id):
    """Get a specific todo"""

    user_id = int(get_jwt_identity())

    user_id = get_jwt_identity()

    todo = Todo.query.filter_by(id=todo_id, user_id=user_id).first()
    
    if not todo:
        return jsonify({'error': 'Todo not found'}), 404
    
    return jsonify(todo.to_dict(include_subtasks=True)), 200


@app.route('/api/todos/<int:todo_id>', methods=['PUT'])
@jwt_required()
def update_todo(todo_id):
    """Update a todo"""

    user_id = int(get_jwt_identity())
    user_id = get_jwt_identity()

    todo = Todo.query.filter_by(id=todo_id, user_id=user_id).first()
    
    if not todo:
        return jsonify({'error': 'Todo not found'}), 404
    
    data = request.get_json()
    
    if 'title' in data:
        todo.title = data['title']
    if 'description' in data:
        todo.description = data['description']
    if 'priority' in data:
        todo.priority = data['priority']
    if 'status' in data:
        todo.status = data['status']
        if data['status'] == 'completed':
            todo.completed_at = datetime.utcnow()
    if 'due_date' in data:
        todo.due_date = datetime.fromisoformat(data['due_date']) if data['due_date'] else None
    if 'category_id' in data:
        todo.category_id = data['category_id']
    
    db.session.commit()
    
    return jsonify({'message': 'Todo updated', 'todo': todo.to_dict()}), 200


@app.route('/api/todos/<int:todo_id>', methods=['DELETE'])
@jwt_required()
def delete_todo(todo_id):
    """Delete a todo"""

    user_id = int(get_jwt_identity())

    user_id = get_jwt_identity()

    todo = Todo.query.filter_by(id=todo_id, user_id=user_id).first()
    
    if not todo:
        return jsonify({'error': 'Todo not found'}), 404
    
    db.session.delete(todo)
    db.session.commit()
    
    return jsonify({'message': 'Todo deleted'}), 200


# ==================== SUBTASKS ROUTES ====================

@app.route('/api/todos/<int:todo_id>/subtasks', methods=['POST'])
@jwt_required()
def create_subtask(todo_id):
    """Create a subtask"""

    user_id = int(get_jwt_identity())

    user_id = get_jwt_identity()

    todo = Todo.query.filter_by(id=todo_id, user_id=user_id).first()
    
    if not todo:
        return jsonify({'error': 'Todo not found'}), 404
    
    data = request.get_json()
    
    if not data or not data.get('title'):
        return jsonify({'error': 'Title is required'}), 400
    
    subtask = Subtask(todo_id=todo_id, title=data['title'])
    db.session.add(subtask)
    db.session.commit()
    
    return jsonify({'message': 'Subtask created', 'subtask': subtask.to_dict()}), 201


@app.route('/api/subtasks/<int:subtask_id>', methods=['PUT'])
@jwt_required()
def update_subtask(subtask_id):
    """Update a subtask"""

    user_id = int(get_jwt_identity())

    user_id = get_jwt_identity()

    subtask = Subtask.query.join(Todo).filter(Subtask.id == subtask_id, Todo.user_id == user_id).first()
    
    if not subtask:
        return jsonify({'error': 'Subtask not found'}), 404
    
    data = request.get_json()
    
    if 'title' in data:
        subtask.title = data['title']
    if 'completed' in data:
        subtask.completed = data['completed']
    
    db.session.commit()
    
    return jsonify({'message': 'Subtask updated', 'subtask': subtask.to_dict()}), 200


@app.route('/api/subtasks/<int:subtask_id>', methods=['DELETE'])
@jwt_required()
def delete_subtask(subtask_id):
    """Delete a subtask"""

    user_id = int(get_jwt_identity())
    user_id = get_jwt_identity()

    subtask = Subtask.query.join(Todo).filter(Subtask.id == subtask_id, Todo.user_id == user_id).first()
    
    if not subtask:
        return jsonify({'error': 'Subtask not found'}), 404
    
    db.session.delete(subtask)
    db.session.commit()
    
    return jsonify({'message': 'Subtask deleted'}), 200


# ==================== CATEGORIES ROUTES ====================

@app.route('/api/categories', methods=['GET'])
@jwt_required()
def get_categories():
    """Get all categories for user"""

    user_id = int(get_jwt_identity())
    user_id = get_jwt_identity()
categories = Category.query.filter_by(user_id=user_id).all()
    
    return jsonify([cat.to_dict() for cat in categories]), 200


@app.route('/api/categories', methods=['POST'])
@jwt_required()
def create_category():
    """Create a new category"""

    user_id = int(get_jwt_identity())
=======
    user_id = get_jwt_identity()
    data = request.get_json()
    
    if not data or not data.get('name'):
        return jsonify({'error': 'Name is required'}), 400
    
    category = Category(
        user_id=user_id,
        name=data['name'],
        color=data.get('color', '#3498db')
    )
    
    db.session.add(category)
    db.session.commit()
    
    return jsonify({'message': 'Category created', 'category': category.to_dict()}), 201


@app.route('/api/categories/<int:category_id>', methods=['DELETE'])
@jwt_required()
def delete_category(category_id):
    """Delete a category"""

    user_id = int(get_jwt_identity())
=======
    user_id = get_jwt_identity()

    category = Category.query.filter_by(id=category_id, user_id=user_id).first()
    
    if not category:
        return jsonify({'error': 'Category not found'}), 404
    
    db.session.delete(category)
    db.session.commit()
    
    return jsonify({'message': 'Category deleted'}), 200


# ==================== ANALYTICS ROUTES ====================

@app.route('/api/analytics/dashboard', methods=['GET'])
@jwt_required()
def dashboard_analytics():
    """Get dashboard analytics"""

    user_id = int(get_jwt_identity())
=======
    user_id = get_jwt_identity()

    
    todos = Todo.query.filter_by(user_id=user_id).all()
    
    stats = {
        'total_tasks': len(todos),
        'completed_tasks': len([t for t in todos if t.status == 'completed']),
        'pending_tasks': len([t for t in todos if t.status == 'pending']),
        'in_progress_tasks': len([t for t in todos if t.status == 'in_progress']),
        'overdue_tasks': len([t for t in todos if t.is_overdue()]),
        'high_priority_tasks': len([t for t in todos if t.priority == 'high' or t.priority == 'urgent']),
        'completion_rate': round((len([t for t in todos if t.status == 'completed']) / len(todos) * 100), 2) if todos else 0,
        'by_priority': {
            'urgent': len([t for t in todos if t.priority == 'urgent']),
            'high': len([t for t in todos if t.priority == 'high']),
            'medium': len([t for t in todos if t.priority == 'medium']),
            'low': len([t for t in todos if t.priority == 'low'])
        },
        'by_status': {
            'pending': len([t for t in todos if t.status == 'pending']),
            'in_progress': len([t for t in todos if t.status == 'in_progress']),
            'completed': len([t for t in todos if t.status == 'completed']),
            'cancelled': len([t for t in todos if t.status == 'cancelled'])
        }
    }
    
    return jsonify(stats), 200


# ==================== ERROR HANDLERS ====================

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Resource not found'}), 404


@app.errorhandler(500)
def server_error(error):
    db.session.rollback()
    return jsonify({'error': 'Internal server error'}), 500


# ==================== INITIALIZE DATABASE ====================

@app.before_request
def init_db():
    """Initialize database on first run"""
    if not os.path.exists('instance'):
        os.makedirs('instance')
    db.create_all()


if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    
    debug_mode = os.getenv('FLASK_DEBUG', 'True') == 'True'
    app.run(debug=debug_mode, host='0.0.0.0', port=5000)
