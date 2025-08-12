import React from 'react';
import { Circle, Clock, CheckCircle } from 'lucide-react';
import { TaskColumn } from './TaskColumn';
import { useFilteredTasks } from '../hooks/useFilteredTasks';

export function TaskBoard() {
  const tasks = useFilteredTasks();

  const todoTasks = tasks.filter(task => task.status === 'todo');
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress');
  const completedTasks = tasks.filter(task => task.status === 'completed');

  return (
    <div className="flex-1 p-6 overflow-hidden">
      <div className="flex gap-6 h-full">
        <TaskColumn
          status="todo"
          title="To Do"
          tasks={todoTasks}
          icon={<Circle className="w-5 h-5 text-slate-400" />}
          color="bg-slate-700/50"
        />
        <TaskColumn
          status="in-progress"
          title="In Progress"
          tasks={inProgressTasks}
          icon={<Clock className="w-5 h-5 text-blue-400" />}
          color="bg-blue-500/20"
        />
        <TaskColumn
          status="completed"
          title="Completed"
          tasks={completedTasks}
          icon={<CheckCircle className="w-5 h-5 text-green-400" />}
          color="bg-green-500/20"
        />
      </div>
    </div>
  );
}