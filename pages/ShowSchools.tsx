import React, { useState } from 'react';
import { useSchoolData } from '../hooks/useSchoolData';
import SchoolCard from '../components/SchoolCard';
import SearchIcon from '../components/icons/SearchIcon';

const ShowSchools: React.FC = () => {
  const { schools, loading } = useSchoolData();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchools = schools.filter(school =>
    school.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    school.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
        <div className="text-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading schools...</p>
        </div>
    );
  }

  if (schools.length === 0) {
    return (
        <div className="text-center py-20 bg-white dark:bg-slate-800/50 rounded-lg shadow-xl opacity-0 animate-fade-in-up">
            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200">No Schools Found</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">The directory is empty. Try adding a new school!</p>
        </div>
    );
  }

  return (
    <div>
        <h1 className="text-4xl font-extrabold text-center mb-4 text-gray-800 dark:text-white tracking-tight">Our Schools</h1>
        <p className="text-lg text-center text-gray-500 dark:text-gray-400 mb-8 max-w-2xl mx-auto">Browse through the list of schools in our directory. More are being added all the time!</p>
        
        <div className="mb-12 max-w-lg mx-auto">
            <div className="relative">
               <span className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                  <SearchIcon />
               </span>
               <input
                  type="text"
                  placeholder="Search by school name or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white text-gray-900 placeholder-gray-500 border border-gray-300 rounded-full shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out sm:text-sm dark:bg-slate-800 dark:border-slate-700 dark:text-gray-200 dark:placeholder-gray-500"
                  aria-label="Search schools"
                />
            </div>
        </div>

        {filteredSchools.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredSchools.map((school, index) => (
                    <SchoolCard key={school.id} school={school} style={{ animationDelay: `${index * 100}ms` }}/>
                ))}
            </div>
        ) : (
            <div className="text-center py-20 bg-white dark:bg-slate-800/50 rounded-lg shadow-xl opacity-0 animate-fade-in-up">
                <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200">No Schools Found</h2>
                <p className="text-gray-500 dark:text-gray-400 mt-2">Your search for "{searchQuery}" did not match any schools.</p>
            </div>
        )}
    </div>
  );
};

export default ShowSchools;