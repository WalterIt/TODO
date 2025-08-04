
import React from 'react';
import { Task } from '../types';
import { TrashIcon } from './IconComponents';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggle, onDelete }) => {
  return (
    <li className="flex items-center justify-between p-4 group hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
      <div className="flex items-center flex-grow">
        <input
          type="checkbox"
          id={`task-${task.id}`}
          checked={task.isCompleted}
          onChange={() => onToggle(task.id)}
          className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
        />
        <label
          htmlFor={`task-${task.id}`}
          className={`ml-4 text-gray-800 dark:text-gray-200 cursor-pointer transition-all duration-300 ${
            task.isCompleted ? 'line-through text-gray-400 dark:text-gray-500' : ''
          }`}
        >
          {task.text}
        </label>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task: ${task.text}`}
        className="ml-4 p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-500 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500"
      >
        <TrashIcon className="w-5 h-5" />
      </button>
    </li>
  );
};

export default TaskItem;
