import React, { useState, KeyboardEvent } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto -mt-16 px-4 relative z-10">
      <div className="bg-white p-2 rounded-xl shadow-xl flex items-center border border-gray-100 focus-within:ring-4 focus-within:ring-purple-500/20 transition-all duration-300">
        <div className="pl-4 text-gray-400">
          <Search className="w-5 h-5" />
        </div>
        <input
          type="text"
          className="w-full px-4 py-3 text-gray-700 bg-transparent outline-none text-lg placeholder-gray-400"
          placeholder="Enter phone number (e.g., 8879794818)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          disabled={isLoading}
        />
        <button
          onClick={handleSearch}
          disabled={isLoading || !query.trim()}
          className={`
            px-6 py-3 rounded-lg font-medium text-white transition-all duration-200
            flex items-center gap-2
            ${isLoading || !query.trim() 
              ? 'bg-gray-300 cursor-not-allowed' 
              : 'bg-[#667eea] hover:bg-[#5a6fd6] active:scale-95 shadow-md hover:shadow-lg'
            }
          `}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Searching</span>
            </>
          ) : (
            <span>Search</span>
          )}
        </button>
      </div>
      <div className="mt-2 text-center">
        <p className="text-xs text-gray-500">
          Try: <span className="font-mono bg-gray-200 px-1 rounded cursor-pointer hover:bg-gray-300 transition-colors" onClick={() => {setQuery('8879794818'); onSearch('8879794818')}}>8879794818</span>, <span className="font-mono bg-gray-200 px-1 rounded cursor-pointer hover:bg-gray-300 transition-colors" onClick={() => {setQuery('9974312075'); onSearch('9974312075')}}>9974312075</span>
        </p>
      </div>
    </div>
  );
};

export default SearchBar;