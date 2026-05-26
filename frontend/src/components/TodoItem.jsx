import { useState } from 'react';
import { Trash2, ChevronDown, Calendar, AlertCircle, CheckCircle2, Circle } from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';

const PRIORITY_COLORS = {
  urgent: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', emoji: '🚨' },
  high: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', emoji: '🔴' },
  medium: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', emoji: '🟡' },
  low: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', emoji: '🟢' }
};

const STATUS_ICONS = {
  pending: Circle,
  in_progress: AlertCircle,
  completed: CheckCircle2,
  cancelled: Circle
};

export default function TodoItem({ todo, categories, isExpanded, onExpand, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);

  const priorityStyle = PRIORITY_COLORS[todo.priority];
  const category = categories.find(c => c.id === todo.category?.id);

  const handleStatusChange = (newStatus) => {
    onUpdate(todo.id, { status: newStatus });
  };

  const handleTitleChange = async () => {
    if (editTitle.trim() !== todo.title) {
      await onUpdate(todo.id, { title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const getDaysUntilDue = () => {
    if (!todo.due_date) return null;
    const days = todo.days_until_due;
    if (days < 0) return { text: `${Math.abs(days)} days overdue`, color: 'text-red-600' };
    if (days === 0) return { text: 'Due today', color: 'text-orange-600' };
    return { text: `${days} days left`, color: 'text-green-600' };
  };

  const dueInfo = getDaysUntilDue();

  return (
    <div className={`bg-white rounded-lg shadow-md border-l-4 transition ${
      todo.is_overdue ? 'border-red-500' : priorityStyle.border
    }`}>
      {/* Header */}
      <div className="p-4">
        <div className="flex items-center gap-4">
          {/* Status Icon */}
          <button
            onClick={() => handleStatusChange(todo.status === 'completed' ? 'pending' : 'completed')}
            className="flex-shrink-0 text-indigo-600 hover:text-indigo-700 transition"
          >
            {todo.status === 'completed' ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </button>

          {/* Title */}
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <input
                autoFocus
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onBlur={handleTitleChange}
                onKeyPress={(e) => e.key === 'Enter' && handleTitleChange()}
                className="w-full px-2 py-1 border border-indigo-300 rounded focus:ring-2 focus:ring-indigo-500"
              />
            ) : (
              <h3
                onClick={() => setIsEditing(true)}
                className={`font-semibold cursor-pointer hover:text-indigo-600 ${
                  todo.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-900'
                }`}
              >
                {todo.title}
              </h3>
            )}
          </div>

          {/* Priority & Category Badges */}
          <div className="flex items-center gap-2">
            {category && (
              <span
                className="px-3 py-1 text-xs font-semibold rounded-full text-white"
                style={{ backgroundColor: category.color }}
              >
                {category.name}
              </span>
            )}
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${priorityStyle.bg} ${priorityStyle.text}`}>
              {priorityStyle.emoji} {todo.priority}
            </span>
          </div>

          {/* Actions */}
          <button
            onClick={() => onDelete(todo.id)}
            className="flex-shrink-0 text-red-500 hover:text-red-700 transition"
          >
            <Trash2 className="w-5 h-5" />
          </button>

          {/* Expand Toggle */}
          <button
            onClick={onExpand}
            className={`flex-shrink-0 text-gray-400 hover:text-gray-600 transition ${isExpanded ? 'transform rotate-180' : ''}`}
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* Info Row */}
        <div className="mt-3 flex items-center gap-4 text-sm text-gray-600">
          {todo.due_date && (
            <span className={`flex items-center gap-1 ${dueInfo.color}`}>
              <Calendar className="w-4 h-4" />
              {dueInfo.text}
            </span>
          )}
          <span className="text-gray-500">
            {format(new Date(todo.created_at), 'MMM d')}
          </span>
        </div>

        {/* Completion Progress */}
        {todo.completion_percentage < 100 && (
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all"
              style={{ width: `${todo.completion_percentage}%` }}
            />
          </div>
        )}
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-gray-200 px-4 py-4 bg-gray-50">
          {/* Description */}
          {todo.description && (
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">Description</h4>
              <p className="text-gray-600 text-sm">{todo.description}</p>
            </div>
          )}

          {/* Status Options */}
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Status</h4>
            <div className="flex gap-2 flex-wrap">
              {['pending', 'in_progress', 'completed', 'cancelled'].map(status => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={`px-3 py-1 text-xs font-semibold rounded-full transition ${
                    todo.status === status
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {status.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-gray-600">Created:</span>
              <p className="font-medium">{formatDistanceToNow(new Date(todo.created_at), { addSuffix: true })}</p>
            </div>
            {todo.completed_at && (
              <div>
                <span className="text-gray-600">Completed:</span>
                <p className="font-medium">{format(new Date(todo.completed_at), 'MMM d, yyyy')}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
