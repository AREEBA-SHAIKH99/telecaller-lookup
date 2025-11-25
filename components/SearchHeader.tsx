import React from 'react';
import { Search } from 'lucide-react';

const SearchHeader: React.FC = () => {
  return (
    <div className="w-full bg-gradient-to-r from-[#667eea] to-[#764ba2] py-12 px-4 shadow-lg mb-8">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="bg-white/20 p-3 rounded-full backdrop-blur-sm">
            <Search className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
          Telecaller Lookup
        </h1>
        <p className="text-purple-100 text-lg font-medium">
          Ahmedabad Database Search
        </p>
      </div>
    </div>
  );
};

export default SearchHeader;