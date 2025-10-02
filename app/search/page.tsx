'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Filter } from 'lucide-react';
import { SearchBar } from '@/components/common/SearchBar';
import { MediaCard } from '@/components/common/MediaCard';
import { LoadingGrid } from '@/components/common/LoadingGrid';
import { searchMedia } from '@/lib/mock-data';
import { MediaItem } from '@/lib/types';

function SearchContent() {
  const searchParams = useSearchParams();
  const [results, setResults] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    type: 'all' as 'all' | 'movie' | 'tv' | 'anime',
  });

  const query = searchParams.get('q') || '';

  useEffect(() => {
    if (query) {
      setLoading(true);
      // Simulate API delay with proper cleanup
      const timeoutId = setTimeout(() => {
        const searchResults = searchMedia(query, { type: filters.type });
        setResults(searchResults);
        setLoading(false);
      }, 500);
      
      return () => clearTimeout(timeoutId);
    } else {
      setResults([]);
    }
  }, [query, filters.type]);

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-6 flex items-center">
            <Search className="mr-3 h-8 w-8 text-cyan-400" />
            Search
          </h1>
          <SearchBar initialQuery={query} className="mb-6" />
          
          {/* Filters */}
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <span className="text-gray-400 font-medium">Filter by:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {(['all', 'movie', 'tv', 'anime'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilters({ ...filters, type })}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    filters.type === type
                      ? 'bg-cyan-500 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results */}
        {query && (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-white">
              {loading ? 'Searching...' : `Results for "${query}"`}
            </h2>
            {!loading && results.length > 0 && (
              <p className="text-gray-400 mt-1">
                Found {results.length} result{results.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>
        )}

        {loading ? (
          <LoadingGrid count={12} />
        ) : results.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {results.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        ) : query ? (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No results found</h3>
            <p className="text-gray-500">
              Try searching with different keywords or check your spelling.
            </p>
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">Start searching</h3>
            <p className="text-gray-500">
              Enter a movie, TV show, or anime title to begin your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<LoadingGrid />}>
      <SearchContent />
    </Suspense>
  );
}