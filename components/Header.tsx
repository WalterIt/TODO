
import React from 'react';
import { CheckSquareIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-center space-x-4 mb-8">
      <CheckSquareIcon className="w-10 h-10 text-indigo-500" />
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-800 dark:text-white">
        Next-Gen Todo
      </h1>
    </header>
  );
};

export default Header;
