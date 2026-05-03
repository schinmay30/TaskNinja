import { CheckCircle2, AlertCircle, Clock, TrendingUp } from 'lucide-react';

export default function Analytics({ stats, todos }) {
  const getCompletionStatus = () => {
    if (stats.completion_rate >= 80) return { text: 'Excellent!', color: 'text-green-600' };
    if (stats.completion_rate >= 50) return { text: 'Good!', color: 'text-blue-600' };
    return { text: 'Keep going!', color: 'text-orange-600' };
  };

  const completionStatus = getCompletionStatus();

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Tasks</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total_tasks}</p>
            </div>
            <div className="bg-indigo-100 rounded-full p-3">
              <TrendingUp className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Completed</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats.completed_tasks}</p>
            </div>
            <div className="bg-green-100 rounded-full p-3">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pending</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">{stats.pending_tasks}</p>
            </div>
            <div className="bg-orange-100 rounded-full p-3">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Overdue</p>
              <p className="text-3xl font-bold text-red-600 mt-2">{stats.overdue_tasks}</p>
            </div>
            <div className="bg-red-100 rounded-full p-3">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Completion Rate */}
      <div className="bg-white rounded-lg shadow-md p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Completion Rate</h3>
        <div className="flex items-center justify-center">
          <div className="relative w-48 h-48">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#4f46e5"
                strokeWidth="8"
                strokeDasharray={`${stats.completion_rate * 2.83} 283`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
              />
              <text x="50" y="45" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#1f2937">
                {stats.completion_rate}%
              </text>
              <text x="50" y="60" textAnchor="middle" fontSize="12" fill="#6b7280">
                complete
              </text>
            </svg>
          </div>
          <div className="ml-8">
            <p className={`text-3xl font-bold ${completionStatus.color}`}>{completionStatus.text}</p>
            <p className="text-gray-600 mt-2">
              Keep up the momentum! You have <strong>{stats.pending_tasks}</strong> tasks remaining.
            </p>
          </div>
        </div>
      </div>

      {/* Priority Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">By Priority</h3>
          <div className="space-y-4">
            {Object.entries(stats.by_priority).map(([priority, count]) => (
              <div key={priority}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-700 capitalize">{priority}</span>
                  <span className="text-sm font-bold text-gray-600">{count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${(count / stats.total_tasks) * 100}%`,
                      backgroundColor: getPriorityColor(priority)
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-6">By Status</h3>
          <div className="space-y-4">
            {Object.entries(stats.by_status).map(([status, count]) => (
              <div key={status}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-700 capitalize">{status.replace('_', ' ')}</span>
                  <span className="text-sm font-bold text-gray-600">{count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${(count / stats.total_tasks) * 100}%`,
                      backgroundColor: getStatusColor(status)
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-indigo-900 mb-4">💡 Tips for Success</h3>
        <ul className="space-y-2 text-indigo-800">
          <li>✓ Set realistic due dates for your tasks</li>
          <li>✓ Break large tasks into smaller subtasks</li>
          <li>✓ Review your tasks regularly</li>
          <li>✓ Prioritize high-impact tasks</li>
          <li>✓ Celebrate completed tasks</li>
        </ul>
      </div>
    </div>
  );
}

function getPriorityColor(priority) {
  const colors = {
    urgent: '#ef4444',
    high: '#f97316',
    medium: '#eab308',
    low: '#22c55e'
  };
  return colors[priority] || '#6b7280';
}

function getStatusColor(status) {
  const colors = {
    pending: '#f97316',
    in_progress: '#3b82f6',
    completed: '#22c55e',
    cancelled: '#6b7280'
  };
  return colors[status] || '#6b7280';
}
