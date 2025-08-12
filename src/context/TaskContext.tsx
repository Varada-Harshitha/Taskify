import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Task, TaskStatus, TaskPriority } from '../types';

interface TaskState {
  tasks: Task[];
  searchQuery: string;
  filterStatus: TaskStatus | 'all';
}

type TaskAction =
  | { type: 'ADD_TASK'; payload: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'MOVE_TASK'; payload: { id: string; status: TaskStatus } }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_FILTER_STATUS'; payload: TaskStatus | 'all' }
  | { type: 'LOAD_TASKS'; payload: Task[] };

interface TaskContextType {
  state: TaskState;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, status: TaskStatus) => void;
  setSearchQuery: (query: string) => void;
  setFilterStatus: (status: TaskStatus | 'all') => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

const initialState: TaskState = {
  tasks: [],
  searchQuery: '',
  filterStatus: 'all',
};

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'ADD_TASK': {
      const newTask: Task = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      const newTasks = [...state.tasks, newTask];
      localStorage.setItem('taskify-tasks', JSON.stringify(newTasks));
      return { ...state, tasks: newTasks };
    }
    case 'UPDATE_TASK': {
      const updatedTask = { ...action.payload, updatedAt: new Date().toISOString() };
      const newTasks = state.tasks.map(task => 
        task.id === updatedTask.id ? updatedTask : task
      );
      localStorage.setItem('taskify-tasks', JSON.stringify(newTasks));
      return { ...state, tasks: newTasks };
    }
    case 'DELETE_TASK': {
      const newTasks = state.tasks.filter(task => task.id !== action.payload);
      localStorage.setItem('taskify-tasks', JSON.stringify(newTasks));
      return { ...state, tasks: newTasks };
    }
    case 'MOVE_TASK': {
      const newTasks = state.tasks.map(task =>
        task.id === action.payload.id
          ? { ...task, status: action.payload.status, updatedAt: new Date().toISOString() }
          : task
      );
      localStorage.setItem('taskify-tasks', JSON.stringify(newTasks));
      return { ...state, tasks: newTasks };
    }
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_FILTER_STATUS':
      return { ...state, filterStatus: action.payload };
    case 'LOAD_TASKS':
      return { ...state, tasks: action.payload };
    default:
      return state;
  }
}

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  useEffect(() => {
    const savedTasks = localStorage.getItem('taskify-tasks');
    if (savedTasks) {
      try {
        const tasks = JSON.parse(savedTasks);
        dispatch({ type: 'LOAD_TASKS', payload: tasks });
      } catch (error) {
        console.error('Failed to load tasks from localStorage:', error);
      }
    } else {
      // Load initial demo tasks
      const demoTasks: Task[] = [
        {
          id: '1',
          title: 'Design new landing page',
          description: 'Create a modern and responsive landing page for the product',
          priority: 'high',
          status: 'todo',
          dueDate: '2024-01-25',
          tags: ['design', 'frontend'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Implement user authentication',
          description: 'Set up secure login and registration system',
          priority: 'high',
          status: 'in-progress',
          tags: ['backend', 'security'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '3',
          title: 'Write unit tests',
          description: 'Add comprehensive test coverage for core components',
          priority: 'medium',
          status: 'completed',
          tags: ['testing', 'quality'],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      dispatch({ type: 'LOAD_TASKS', payload: demoTasks });
      localStorage.setItem('taskify-tasks', JSON.stringify(demoTasks));
    }
  }, []);

  const addTask = (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    dispatch({ type: 'ADD_TASK', payload: task });
  };

  const updateTask = (task: Task) => {
    dispatch({ type: 'UPDATE_TASK', payload: task });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const moveTask = (id: string, status: TaskStatus) => {
    dispatch({ type: 'MOVE_TASK', payload: { id, status } });
  };

  const setSearchQuery = (query: string) => {
    dispatch({ type: 'SET_SEARCH_QUERY', payload: query });
  };

  const setFilterStatus = (status: TaskStatus | 'all') => {
    dispatch({ type: 'SET_FILTER_STATUS', payload: status });
  };

  return (
    <TaskContext.Provider value={{
      state,
      addTask,
      updateTask,
      deleteTask,
      moveTask,
      setSearchQuery,
      setFilterStatus,
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTaskContext must be used within a TaskProvider');
  }
  return context;
}