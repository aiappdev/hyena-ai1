
import React, { useState } from 'react';
import { TodoTask } from '../types';

const TodoApp: React.FC = () => {
  const [tasks, setTasks] = useState<TodoTask[]>([
    { id: '1', text: 'Optimize neural network weights', completed: true },
    { id: '2', text: 'Review quarterly performance metrics', completed: false },
    { id: '3', text: 'Deploy API version 2.5 to production', completed: false },
  ]);
  const [inputValue, setInputValue] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTask: TodoTask = {
      id: Date.now().toString(),
      text: inputValue,
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Tactical Execution</h2>
          <p className="text-slate-400">Manage your high-priority objectives with our minimal, distraction-free tracker.</p>
        </div>

        <div className="glass rounded-3xl p-8 border-white/5 shadow-2xl">
          <form onSubmit={addTask} className="flex gap-3 mb-8">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter strategic task..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
            <button 
              type="submit"
              className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              Add
            </button>
          </form>

          <div className="space-y-3">
            {tasks.length === 0 && (
              <p className="text-center text-slate-500 py-10">No pending objectives.</p>
            )}
            {tasks.map((task) => (
              <div 
                key={task.id}
                className="group flex items-center justify-between bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/[0.08] transition-all"
              >
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => toggleTask(task.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      task.completed ? 'bg-blue-500 border-blue-500' : 'border-slate-600'
                    }`}
                  >
                    {task.completed && (
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                  <span className={`text-lg transition-all ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                    {task.text}
                  </span>
                </div>
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 rounded-lg text-slate-400 hover:text-red-400 transition-all"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TodoApp;
