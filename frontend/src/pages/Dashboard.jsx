import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { ApiContext } from '../App';
import TodoList from '../components/TodoList';
import TodoForm from '../components/TodoForm';
import Analytics from '../components/Analytics';
import Categories from '../components/Categories';
import { LogOut, BarChart3, ListTodo, Folder } from 'lucide-react';

export default function Dashboard({ user, onLogout }) {
  const [todos, setTodos] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState({ status: null, priority: null, category_id: null });
  const [view, setView] = useState('todos'); // todos, analytics, categories
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const { API_BASE_URL } = useContext(ApiContext);

  // Fetch todos and categories
  useEffect(() => {
    fetchData();
  }, [filter]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Fetch todos
      const params = new URLSearchParams();
      if (filter.status) params.append('status', filter.status);
      if (filter.priority) params.append('priority', filter.priority);
      if (filter.category_id) params.append('category_id', filter.category_id);

      const [todosRes, categoriesRes, statsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/todos?${params}`),
        axios.get(`${API_BASE_URL}/categories`),
        axios.get(`${API_BASE_URL}/analytics/dashboard`)
      ]);

      setTodos(todosRes.data);
      setCategories(categoriesRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (newTodo) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/todos`, newTodo);
      setTodos([response.data.todo, ...todos]);
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  };

  const handleUpdateTodo = async (todoId, updates) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/todos/${todoId}`, updates);
      setTodos(todos.map(t => t.id === todoId ? response.data.todo : t));
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  const handleDeleteTodo = async (todoId) => {
    try {
      await axios.delete(`${API_BASE_URL}/todos/${todoId}`);
      setTodos(todos.filter(t => t.id !== todoId));
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  const handleAddCategory = async (newCategory) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/categories`, newCategory);
      setCategories([...categories, response.data.category]);
    } catch (error) {
      console.error('Failed to create category:', error);
    }
  };

  const handleDeleteCategory = async (categoryId) => {
    try {
      await axios.delete(`${API_BASE_URL}/categories/${categoryId}`);
      setCategories(categories.filter(c => c.id !== categoryId));
    } catch (error) {
      console.error('Failed to delete category:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">📋 Todo App</h1>
              <p className="text-gray-500 mt-1">Welcome, {user.username}!</p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold px-4 py-2 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8 py-4">
            <button
              onClick={() => setView('todos')}
              className={`flex items-center gap-2 font-semibold pb-2 border-b-2 transition ${
                view === 'todos'
                  ? 'text-indigo-600 border-indigo-600'
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              <ListTodo className="w-5 h-5" />
              Todos
            </button>
            <button
              onClick={() => setView('analytics')}
              className={`flex items-center gap-2 font-semibold pb-2 border-b-2 transition ${
                view === 'analytics'
                  ? 'text-indigo-600 border-indigo-600'
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              <BarChart3 className="w-5 h-5" />
              Analytics
            </button>
            <button
              onClick={() => setView('categories')}
              className={`flex items-center gap-2 font-semibold pb-2 border-b-2 transition ${
                view === 'categories'
                  ? 'text-indigo-600 border-indigo-600'
                  : 'text-gray-500 border-transparent hover:text-gray-700'
              }`}
            >
              <Folder className="w-5 h-5" />
              Categories
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'todos' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar with Form and Filters */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                <TodoForm onAddTodo={handleAddTodo} categories={categories} />
                
                {/* Filters */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                      <select
                        value={filter.status || ''}
                        onChange={(e) => setFilter({ ...filter, status: e.target.value || null })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                      <select
                        value={filter.priority || ''}
                        onChange={(e) => setFilter({ ...filter, priority: e.target.value || null })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="">All Priority</option>
                        <option value="urgent">Urgent</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                      <select
                        value={filter.category_id || ''}
                        onChange={(e) => setFilter({ ...filter, category_id: e.target.value || null })}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                          <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Todo List */}
            <div className="lg:col-span-2">
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                  <p className="text-gray-600 mt-4">Loading todos...</p>
                </div>
              ) : todos.length === 0 ? (
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                  <p className="text-gray-500 text-lg">No todos yet. Create one to get started! 🚀</p>
                </div>
              ) : (
                <TodoList
                  todos={todos}
                  categories={categories}
                  onUpdateTodo={handleUpdateTodo}
                  onDeleteTodo={handleDeleteTodo}
                />
              )}
            </div>
          </div>
        )}

        {view === 'analytics' && stats && (
          <Analytics stats={stats} todos={todos} />
        )}

        {view === 'categories' && (
          <Categories
            categories={categories}
            onAddCategory={handleAddCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        )}
      </main>
    </div>
  );
}
