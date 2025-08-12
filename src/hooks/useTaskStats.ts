import { useMemo } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { TaskStats } from '../types';

export function useTaskStats(): TaskStats {
  const { state } = useTaskContext();
  
  return useMemo(() => {
    const { tasks } = state;
    const total = tasks.length;
    const todo = tasks.filter(task => task.status === 'todo').length;
    const inProgress = tasks.filter(task => task.status === 'in-progress').length;
    const completed = tasks.filter(task => task.status === 'completed').length;
    const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      todo,
      inProgress,
      completed,
      completionPercentage,
    };
  }, [state.tasks]);
}