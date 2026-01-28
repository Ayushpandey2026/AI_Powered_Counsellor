import React, { useState } from 'react';
import { 
  CheckCircle, Circle, Clock, AlertTriangle, FileText, 
  BookOpen, Calendar, Target, Lock, ChevronDown, ChevronUp,
  Sparkles, Plus, Trash2, Edit2
} from 'lucide-react';
import { ShortlistedUniversity, Task } from '@/types';

interface ApplicationGuidanceProps {
  lockedUniversities: ShortlistedUniversity[];
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTask: (task: Partial<Task>) => void;
}

const ApplicationGuidance: React.FC<ApplicationGuidanceProps> = ({
  lockedUniversities,
  tasks,
  onToggleTask,
  onDeleteTask,
  onAddTask
}) => {
  const [expandedUni, setExpandedUni] = useState<string | null>(
    lockedUniversities[0]?.id || null
  );
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: 'documents',
    deadline: '',
    priority: 'medium' as const
  });

  const categories = [
    { id: 'documents', label: 'Documents', icon: <FileText className="w-4 h-4" /> },
    { id: 'exams', label: 'Exams', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'applications', label: 'Applications', icon: <Target className="w-4 h-4" /> },
    { id: 'sop', label: 'SOP/Essays', icon: <Edit2 className="w-4 h-4" /> }
  ];

  const getTasksByCategory = (category: string) => 
    tasks.filter(t => t.category === category);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-500/10 border-red-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'low': return 'text-green-400 bg-green-500/10 border-green-500/30';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/30';
    }
  };

  const completedCount = tasks.filter(t => t.is_completed).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleAddTask = () => {
    if (!newTask.title.trim()) return;
    
    onAddTask({
      ...newTask,
      is_completed: false
    });
    
    setNewTask({
      title: '',
      description: '',
      category: 'documents',
      deadline: '',
      priority: 'medium'
    });
    setShowAddTask(false);
  };

  if (lockedUniversities.length === 0) {
    return (
      <div className="bg-slate-800/50 rounded-2xl p-8 border border-white/10 text-center">
        <Lock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-white mb-2">No Universities Locked</h2>
        <p className="text-gray-400 max-w-md mx-auto">
          You need to lock at least one university to access application guidance. 
          Go to the Universities tab and lock your target universities to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-2xl p-6 border border-blue-500/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-white">Application Progress</h2>
            <p className="text-gray-400">
              {lockedUniversities.length} locked universities • {completedCount}/{totalCount} tasks completed
            </p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-white">{progressPercent}%</p>
            <p className="text-sm text-gray-400">Complete</p>
          </div>
        </div>
        <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Locked Universities */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-white">Your Locked Universities</h3>
        {lockedUniversities.map((uni) => (
          <div 
            key={uni.id}
            className="bg-slate-800/50 rounded-xl border border-white/10 overflow-hidden"
          >
            <button
              onClick={() => setExpandedUni(expandedUni === uni.id ? null : uni.id!)}
              className="w-full flex items-center justify-between p-4 hover:bg-slate-700/30 transition-colors"
            >
              <div className="flex items-center gap-4">
                <img 
                  src={uni.image_url || 'https://d64gsuwffb70l.cloudfront.net/6979f438ed2cee6949bee901_1769600190197_f5e0b26a.jpg'} 
                  alt={uni.university_name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div className="text-left">
                  <h4 className="font-medium text-white">{uni.university_name}</h4>
                  <p className="text-sm text-gray-400">{uni.country} • {uni.program}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${
                  uni.category === 'dream' ? 'text-purple-400 bg-purple-500/10 border-purple-500/30' :
                  uni.category === 'target' ? 'text-blue-400 bg-blue-500/10 border-blue-500/30' :
                  'text-green-400 bg-green-500/10 border-green-500/30'
                }`}>
                  {uni.category?.charAt(0).toUpperCase()}{uni.category?.slice(1)}
                </span>
                {expandedUni === uni.id ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </button>

            {expandedUni === uni.id && (
              <div className="p-4 pt-0 border-t border-slate-700">
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  {/* Why It Fits */}
                  <div className="bg-green-500/5 rounded-lg p-4 border border-green-500/20">
                    <h5 className="text-sm font-medium text-green-400 mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Why It Fits
                    </h5>
                    <ul className="space-y-1">
                      {uni.fit_reasons?.map((reason, idx) => (
                        <li key={idx} className="text-sm text-gray-300">• {reason}</li>
                      )) || <li className="text-sm text-gray-400">No specific reasons recorded</li>}
                    </ul>
                  </div>

                  {/* Risks */}
                  <div className="bg-orange-500/5 rounded-lg p-4 border border-orange-500/20">
                    <h5 className="text-sm font-medium text-orange-400 mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      Potential Risks
                    </h5>
                    <ul className="space-y-1">
                      {uni.risk_reasons?.map((reason, idx) => (
                        <li key={idx} className="text-sm text-gray-300">• {reason}</li>
                      )) || <li className="text-sm text-gray-400">No significant risks identified</li>}
                    </ul>
                  </div>
                </div>

                {/* Key Info */}
                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500">Tuition/Year</p>
                    <p className="text-lg font-semibold text-white">
                      ${uni.tuition_per_year?.toLocaleString() || 'N/A'}
                    </p>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500">Acceptance</p>
                    <p className={`text-lg font-semibold ${
                      uni.acceptance_likelihood === 'high' ? 'text-green-400' :
                      uni.acceptance_likelihood === 'medium' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {uni.acceptance_likelihood?.charAt(0).toUpperCase()}{uni.acceptance_likelihood?.slice(1)}
                    </p>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500">Risk Level</p>
                    <p className={`text-lg font-semibold ${
                      uni.risk_level === 'low' ? 'text-green-400' :
                      uni.risk_level === 'medium' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {uni.risk_level?.charAt(0).toUpperCase()}{uni.risk_level?.slice(1)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Tasks by Category */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">Application Tasks</h3>
          <button
            onClick={() => setShowAddTask(!showAddTask)}
            className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>

        {/* Add Task Form */}
        {showAddTask && (
          <div className="bg-slate-800/50 rounded-xl p-4 border border-blue-500/20">
            <div className="space-y-4">
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Task title..."
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Description (optional)..."
                rows={2}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
              <div className="grid grid-cols-3 gap-4">
                <select
                  value={newTask.category}
                  onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.label}</option>
                  ))}
                </select>
                <select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
                <input
                  type="date"
                  value={newTask.deadline}
                  onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setShowAddTask(false)}
                  className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddTask}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Add Task
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Task Categories */}
        {categories.map(category => {
          const categoryTasks = getTasksByCategory(category.id);
          if (categoryTasks.length === 0) return null;

          return (
            <div key={category.id} className="bg-slate-800/50 rounded-xl border border-white/10 overflow-hidden">
              <div className="p-4 border-b border-slate-700 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                  {category.icon}
                </div>
                <h4 className="font-medium text-white">{category.label}</h4>
                <span className="text-sm text-gray-500">
                  {categoryTasks.filter(t => t.is_completed).length}/{categoryTasks.length} completed
                </span>
              </div>
              <div className="divide-y divide-slate-700">
                {categoryTasks.map(task => (
                  <div 
                    key={task.id}
                    className={`p-4 flex items-start gap-4 transition-colors ${
                      task.is_completed ? 'bg-slate-900/30' : 'hover:bg-slate-700/30'
                    }`}
                  >
                    <button
                      onClick={() => task.id && onToggleTask(task.id)}
                      className="mt-0.5"
                    >
                      {task.is_completed ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-500 hover:text-blue-400 transition-colors" />
                      )}
                    </button>
                    <div className="flex-1">
                      <p className={`font-medium ${task.is_completed ? 'text-gray-500 line-through' : 'text-white'}`}>
                        {task.title}
                      </p>
                      {task.description && (
                        <p className="text-sm text-gray-400 mt-1">{task.description}</p>
                      )}
                      {task.ai_tips && (
                        <div className="mt-2 flex items-start gap-2 text-sm text-blue-300 bg-blue-500/10 rounded-lg p-2">
                          <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" />
                          <span>{task.ai_tips}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-3 mt-2">
                        <span className={`text-xs px-2 py-0.5 rounded border ${getPriorityColor(task.priority)}`}>
                          {task.priority}
                        </span>
                        {task.deadline && (
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(task.deadline).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => task.id && onDeleteTask(task.id)}
                      className="text-gray-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {tasks.length === 0 && (
          <div className="bg-slate-800/50 rounded-xl p-8 border border-white/10 text-center">
            <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-white mb-2">No Tasks Yet</h3>
            <p className="text-gray-400 mb-4">
              Ask the AI Counsellor to create application tasks for you, or add them manually.
            </p>
            <button
              onClick={() => setShowAddTask(true)}
              className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/30 px-4 py-2 rounded-lg hover:bg-blue-500/20 transition-all"
            >
              <Plus className="w-4 h-4" />
              Add Your First Task
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplicationGuidance;
