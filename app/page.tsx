'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Task, FilterStatus } from '@/types';
import Header from '../components/Header';
import TaskInputForm from '../components/TaskInputForm';
import TaskList from '@/components/TaskList';
import FilterControls from '../components/FilterControls';

import { addTask as addTaskAction, toggleTask as toggleTaskAction, deleteTask as deleteTaskAction, clearCompleted as clearCompletedAction } from '@/action/task';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.ALL);

// Invoke  this function: export async function getTasks() from action/task.ts to populate the tasks state when I open and refresh the app
useEffect(() => {
  async function fetchTasks() {
    // Use getTasks from action/task.ts instead of fetch('/api/tasks')
    const { getTasks } = await import('@/action/task');
    const data = await getTasks();
    setTasks(data);
  }
  fetchTasks();
}, []);



  // Fetch tasks from the database on mount
  useEffect(() => {
    async function fetchTasks() {
      const res = await fetch('/api/tasks');
      const data = await res.json();
      setTasks(data);
    }
    fetchTasks();
  }, []);

  const addTask = async (text: string) => {
    const newTask = await addTaskAction(text);
    if (newTask) {
      setTasks(prevTasks => [newTask, ...prevTasks]);
    }
  };

  const toggleTask = async (id: string) => {
    const updatedTask = await toggleTaskAction(id);
    if (updatedTask) {
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === id ? updatedTask : task
        )
      );
    }
  };

  const deleteTask = async (id: string) => {
    const deletedTask = await deleteTaskAction(id);
    if (deletedTask) {
      setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
    }
  };

  const clearCompleted = async () => {
    await clearCompletedAction();
    setTasks(prevTasks => prevTasks.filter(task => !task.isCompleted));
  };

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case FilterStatus.ACTIVE:
        return tasks.filter(task => !task.isCompleted);
      case FilterStatus.COMPLETED:
        return tasks.filter(task => task.isCompleted);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const activeTasksCount = useMemo(() => tasks.filter(task => !task.isCompleted).length, [tasks]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans p-4 sm:p-6 lg:p-8 transition-colors duration-300">
      <div className="max-w-2xl mx-auto">
        <Header />
        <main>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <TaskInputForm onAddTask={addTask} />
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <TaskList
              tasks={filteredTasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
            />
            {tasks.length > 0 && (
              <FilterControls
                activeFilter={filter}
                onFilterChange={setFilter}
                activeTasksCount={activeTasksCount}
                onClearCompleted={clearCompleted}
                hasCompletedTasks={tasks.some(t => t.isCompleted)}
              />
            )}
          </div>
        </main>
        <footer className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
          <p>Created with React & Tailwind CSS.</p>
          <p>Your tasks are saved locally in your browser.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
