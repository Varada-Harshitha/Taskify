import { useMemo } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { Task } from '../types';

export function useFilteredTasks(): Task[] {
  const { state } = useTaskContext();
  
  return useMemo(() => {
    let filtered = state.tasks;
    
    // Filter by search query
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query) ||
        task.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    // Filter by status
    if (state.filterStatus !== 'all') {
      filtered = filtered.filter(task => task.status === state.filterStatus);
    }
    
    return filtered;
  }, [state.tasks, state.searchQuery, state.filterStatus]);
}