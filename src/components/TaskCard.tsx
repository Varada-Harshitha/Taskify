import React, { useState } from 'react';
import { Calendar, Tag, MoreHorizontal, Edit, Trash2, GripVertical } from 'lucide-react';
import { Task, TaskPriority } from '../types';
import { useTaskContext } from '../context/TaskContext';
import { TaskModal } from './TaskModal';

interface TaskCardProps {
  task: Task;
}

const priorityColors = {
  high: 'bg-red-500/20 text-red-400 border-red-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  low: 'bg-green-500/20 text-green-400 border-green-500/30',
};

const priorityLabels = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export function TaskCard({ task }: TaskCardProps) {
  const { deleteTask } = useTaskContext();
  const [showMenu, setShowMenu] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  // Safely handle tags property that might be undefined
  const safeTags = task.tags || [];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isOverdue = (dateString: string) => {
    return new Date(dateString) < new Date() && task.status !== 'completed';
  };

  return (
    <>
      <div className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 rounded-xl p-4 hover:bg-slate-700/70 transition-all duration-200 hover:border-slate-500 group cursor-move hover:shadow-lg hover:shadow-purple-500/10">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start space-x-3 flex-1">
            <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <GripVertical className="w-4 h-4 text-slate-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors duration-200">
                {task.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {task.description}
              </p>
            </div>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1 rounded-lg hover:bg-slate-600 text-slate-400 hover:text-white transition-all duration-200 opacity-0 group-hover:opacity-100 ml-2"
              onMouseDown={(e) => e.stopPropagation()}
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {showMenu && (
              <div className="absolute right-0 top-8 bg-slate-800 border border-slate-600 rounded-lg shadow-xl z-10 min-w-[120px]">
                <button
                  onClick={() => {
                    setIsEditModalOpen(true);
                    setShowMenu(false);
                  }}
                  className="w-full px-3 py-2 text-left text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center space-x-2 transition-colors duration-200"
                >
                  <Edit className="w-3 h-3" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => {
                    deleteTask(task.id);
                    setShowMenu(false);
                  }}
                  className="w-full px-3 py-2 text-left text-sm text-red-400 hover:bg-red-500/20 hover:text-red-300 flex items-center space-x-2 transition-colors duration-200 border-t border-slate-600"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 text-xs font-medium rounded-full border ${priorityColors[task.priority]}`}>
              {priorityLabels[task.priority]}
            </span>
            {task.dueDate && (
              <div className={`flex items-center space-x-1 text-xs ${
                isOverdue(task.dueDate) ? 'text-red-400' : 'text-slate-400'
              }`}>
                <Calendar className="w-3 h-3" />
                <span>{formatDate(task.dueDate)}</span>
              </div>
            )}
          </div>
        </div>

        {safeTags.length > 0 && (
          <div className="flex items-center space-x-1 mt-3 flex-wrap gap-1">
            <Tag className="w-3 h-3 text-slate-400" />
            {safeTags.map((tag, index) => (
              <span
                key={index}
                className="bg-slate-600/50 text-slate-300 px-2 py-1 rounded text-xs hover:bg-slate-600 transition-colors duration-200"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <TaskModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        task={task}
      />
    </>
  );
}