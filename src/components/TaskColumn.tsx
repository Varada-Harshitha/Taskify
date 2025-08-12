import React from 'react';
import { Plus, Circle, Clock, CheckCircle } from 'lucide-react';
import { TaskCard } from './TaskCard';
import { Task, TaskStatus } from '../types';
import { useTaskContext } from '../context/TaskContext';

interface TaskColumnProps {
  status: TaskStatus;
  title: string;
  tasks: Task[];
  icon: React.ReactNode;
  color: string;
}

export function TaskColumn({ status, title, tasks, icon, color }: TaskColumnProps) {
  const { moveTask } = useTaskContext();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      moveTask(taskId, status);
    }
  };

  const handleTaskDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.dataTransfer.effectAllowed = 'move';
    // Add visual feedback
    const target = e.target as HTMLElement;
    target.style.opacity = '0.5';
    target.style.transform = 'rotate(2deg)';
  };

  const handleTaskDragEnd = (e: React.DragEvent) => {
    const target = e.target as HTMLElement;
    target.style.opacity = '1';
    target.style.transform = 'rotate(0deg)';
  };

  return (
    <div
      className="flex-1 min-w-80"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 h-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${color}`}>
              {icon}
            </div>
            <div>
              <h2 className="font-semibold text-white text-lg">{title}</h2>
              <span className="text-slate-400 text-sm">{tasks.length}</span>
            </div>
          </div>
          <button className="p-2 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-white transition-all duration-200 hover:scale-110">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto custom-scrollbar">
          {tasks.map((task) => (
            <div
              key={task.id}
              draggable
              onDragStart={(e) => handleTaskDragStart(e, task.id)}
              onDragEnd={handleTaskDragEnd}
              className="cursor-move transition-all duration-200 hover:scale-[1.02]"
            >
              <TaskCard task={task} />
            </div>
          ))}
          {tasks.length === 0 && (
            <div className="text-center py-12">
              <div className="text-slate-500 mb-2">
                <Circle className="w-12 h-12 mx-auto opacity-50" />
              </div>
              <p className="text-slate-500 text-sm">No tasks yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}