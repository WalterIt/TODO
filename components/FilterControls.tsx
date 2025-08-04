
import React from 'react';
import { FilterStatus } from '@/types';

interface FilterControlsProps {
  activeFilter: FilterStatus;
  onFilterChange: (filter: FilterStatus) => void;
  activeTasksCount: number;
  onClearCompleted: () => void;
  hasCompletedTasks: boolean;
}

const FilterButton: React.FC<{
  filter: FilterStatus;
  activeFilter: FilterStatus;
  onClick: (filter: FilterStatus) => void;
  children: React.ReactNode;
}> = ({ filter, activeFilter, onClick, children }) => {
  const isActive = filter === activeFilter;
  return (
    <button
      onClick={() => onClick(filter)}
      className={`px-3 py-1 text-sm rounded-md font-medium transition-colors duration-200 ${
        isActive
          ? 'text-indigo-600 dark:text-indigo-400'
          : 'text-gray-500 hover:text-gray-800 dark:hover:text-gray-200'
      }`}
    >
      {children}
    </button>
  );
};


const FilterControls: React.FC<FilterControlsProps> = ({
  activeFilter,
  onFilterChange,
  activeTasksCount,
  onClearCompleted,
  hasCompletedTasks,
}) => {
  return (
    <div className="flex items-center justify-between p-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400 flex-wrap gap-2">
      <span>
        {activeTasksCount} {activeTasksCount === 1 ? 'item' : 'items'} left
      </span>
      <div className="flex items-center justify-center gap-2">
        <FilterButton filter={FilterStatus.ALL} activeFilter={activeFilter} onClick={onFilterChange}>
          All
        </FilterButton>
        <FilterButton filter={FilterStatus.ACTIVE} activeFilter={activeFilter} onClick={onFilterChange}>
          Active
        </FilterButton>
        <FilterButton filter={FilterStatus.COMPLETED} activeFilter={activeFilter} onClick={onFilterChange}>
          Completed
        </FilterButton>
      </div>
      <button
        onClick={onClearCompleted}
        className={`px-3 py-1 text-sm rounded-md font-medium transition-colors duration-200 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 disabled:text-gray-300 dark:disabled:text-gray-600 disabled:cursor-not-allowed ${!hasCompletedTasks ? 'opacity-0' : 'opacity-100'}`}
        disabled={!hasCompletedTasks}
      >
        Clear completed
      </button>
    </div>
  );
};

export default FilterControls;
