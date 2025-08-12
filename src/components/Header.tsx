import React, { useState } from 'react';
import { Search, Plus, Filter, Sun, Moon } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import { useTaskStats } from '../hooks/useTaskStats';
import { TaskModal } from './TaskModal';

export function Header() {
  const { state, setSearchQuery, setFilterStatus } = useTaskContext();
  const stats = useTaskStats();
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <>
      <header className="bg-slate-800/90 backdrop-blur-sm border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <h1 className="text-xl font-bold text-white">Taskify</h1>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-slate-300">{stats.completionPercentage}% Complete</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                  <span className="text-slate-400">{stats.todo}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-blue-400">{stats.inProgress}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-green-400">{stats.completed}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right side controls */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={state.searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-slate-700 text-white placeholder-slate-400 pl-10 pr-4 py-2 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 w-64 transition-all duration-200"
              />
            </div>

            {/* Filter */}
            <div className="relative">
              <select
                value={state.filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-2 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 appearance-none pr-10 transition-all duration-200"
              >
                <option value="all">All</option>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
            </div>

            {/* Add Task Button */}
            <button
              onClick={() => setIsTaskModalOpen(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all duration-200 hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-400 hover:text-white transition-all duration-200"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
      />
    </>
  );
}