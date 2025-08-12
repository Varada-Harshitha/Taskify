import React from 'react';
import { TaskProvider } from './context/TaskContext';
import { Header } from './components/Header';
import { TaskBoard } from './components/TaskBoard';

function App() {
  return (
    <TaskProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Header />
        <TaskBoard />
      </div>
    </TaskProvider>
  );
}

export default App;