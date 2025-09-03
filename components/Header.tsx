
import React from 'react';
import PlusIcon from './icons/PlusIcon';
import ListIcon from './icons/ListIcon';
import SunIcon from './icons/SunIcon';
import MoonIcon from './icons/MoonIcon';

interface HeaderProps {
  currentPage: 'add' | 'show';
  navigate: (page: 'add' | 'show') => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, navigate, theme, toggleTheme }) => {
  const getButtonClasses = (page: 'add' | 'show') => {
    const baseClasses = 'flex items-center gap-2 px-4 py-2 rounded-md font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500';
    if (currentPage === page) {
      return `${baseClasses} bg-blue-600 text-white shadow-lg`;
    }
    return `${baseClasses} bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 shadow-sm border border-gray-200 dark:bg-slate-700 dark:text-gray-200 dark:border-slate-600 dark:hover:bg-slate-600 dark:hover:text-white`;
  };

  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-md sticky top-0 z-50 dark:bg-slate-900/80 dark:border-b dark:border-slate-800">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800 dark:text-white tracking-tight">
          <a href="#" onClick={(e) => { e.preventDefault(); navigate('show'); }}>
            School<span className="text-blue-600">Directory</span>
          </a>
        </div>
        <div className="flex items-center space-x-3">
          <button onClick={() => navigate('show')} className={getButtonClasses('show')}>
            <ListIcon />
            <span className="hidden sm:inline">View Schools</span>
          </button>
          <button onClick={() => navigate('add')} className={getButtonClasses('add')}>
            <PlusIcon />
            <span className="hidden sm:inline">Add School</span>
          </button>
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
