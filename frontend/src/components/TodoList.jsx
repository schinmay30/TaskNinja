import { useState } from 'react';
import TodoItem from './TodoItem';
import { ChevronDown } from 'lucide-react';

const PRIORITY_ORDER = { urgent: 0, high: 1, medium: 2, low: 3 };

export default function TodoList({ todos, categories, onUpdateTodo, onDeleteTodo }) {
  const [expandedTodo, setExpandedTodo] = useState(null);
  const [sortBy, setSortBy] = useState('created_at');

  // Sort todos
  const sortedTodos = [...todos].sort((a, b) => {
    if (sortBy === 'priority') {
      return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    } else if (sortBy === 'due_date') {
      if (!a.due_date) return 1;
      if (!b.due_date) return -1;
      return new Date(a.due_date) - new Date(b.due_date);
    }
    return new Date(b.created_at) - new Date(a.created_at);
  });

  return (
    <div className="space-y-4">
      {/* Sort Control */}
      <div className="bg-white rounded-lg shadow-md p-4 flex items-center justify-between">
        <span className="text-sm text-gray-600">Total: <strong>{todos.length}</strong> todos</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 text-sm"
        >
          <option value="created_at">Newest First</option>
          <option value="priority">By Priority</option>
          <option value="due_date">Due Date</option>
        </select>
      </div>

      {/* Todo Items */}
      {sortedTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          categories={categories}
          isExpanded={expandedTodo === todo.id}
          onExpand={() => setExpandedTodo(expandedTodo === todo.id ? null : todo.id)}
          onUpdate={onUpdateTodo}
          onDelete={onDeleteTodo}
        />
      ))}
    </div>
  );
}
