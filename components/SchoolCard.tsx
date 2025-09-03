
import React from 'react';
import { School } from '../types';

interface SchoolCardProps {
  school: School;
  style?: React.CSSProperties;
}

const SchoolCard: React.FC<SchoolCardProps> = ({ school, style }) => {
  return (
    <div 
      className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 flex flex-col opacity-0 animate-fade-in-up"
      style={style}
    >
      <img className="w-full h-48 object-cover" src={school.image} alt={school.name} />
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{school.name}</h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 flex-grow">
          {school.address}
        </p>
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
          {school.city}, {school.state}
        </p>
      </div>
      <div className="px-5 py-3 bg-gray-50 dark:bg-slate-900/50 border-t border-gray-100 dark:border-slate-700/50">
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate" title={school.email_id}>Email: {school.email_id}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Contact: {school.contact}</p>
      </div>
    </div>
  );
};

export default SchoolCard;
