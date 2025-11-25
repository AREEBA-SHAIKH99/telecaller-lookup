import React, { useState } from 'react';
import SearchHeader from './SearchHeader';
import SearchBar from './SearchBar';
import ResultCard from './ResultCard';
import ErrorCard from './ErrorCard';
import { lookupTelecaller } from '../services/telecallerService';
import { SearchState } from '../types';

const Home: React.FC = () => {
  const [state, setState] = useState<SearchState>({
    isLoading: false,
    data: null,
    error: null,
  });

  const handleSearch = async (query: string) => {
    // Reset previous state
    setState({ isLoading: true, data: null, error: null });

    try {
      const result = await lookupTelecaller(query);
      setState({
        isLoading: false,
        data: result,
        error: null,
      });
    } catch (err: any) {
      setState({
        isLoading: false,
        data: null,
        error: err.message || 'An unexpected error occurred',
      });
    }
  };

  return (
    <div className="min-h-screen pb-20 flex flex-col">
      <SearchHeader />
      
      <main className="flex-1 w-full">
        <SearchBar 
          onSearch={handleSearch} 
          isLoading={state.isLoading} 
        />

        {state.error && (
          <ErrorCard message={state.error} />
        )}

        {state.data && (
          <ResultCard data={state.data} />
        )}

        {/* Empty State / Initial View */}
        {!state.isLoading && !state.data && !state.error && (
          <div className="mt-16 text-center text-gray-400 px-4">
            <p className="text-sm">Search the Ahmedabad database securely.</p>
          </div>
        )}
      </main>

      <footer className="mt-auto py-6 text-center text-gray-400 text-sm">
        <p>© 2024 Telecaller Database Lookup. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;