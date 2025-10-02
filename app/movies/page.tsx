import { Suspense } from 'react';
import { Film } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { MediaCard } from '@/components/common/MediaCard';
import { LoadingGrid } from '@/components/common/LoadingGrid';
import { getMediaByType } from '@/lib/mock-data';

export default function MoviesPage() {
  const movies = getMediaByType('movie');

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Movies"
          subtitle="Discover the latest blockbusters and timeless classics"
          icon={<Film className="h-6 w-6 text-white" />}
        />

        <Suspense fallback={<LoadingGrid count={12} />}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {movies.map((movie) => (
              <MediaCard key={movie.id} item={movie} />
            ))}
          </div>
        </Suspense>

        {/* Pagination placeholder */}
        <div className="flex justify-center mt-12">
          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200">
              Previous
            </button>
            <button className="px-4 py-2 bg-cyan-500 text-white rounded-lg">
              1
            </button>
            <button className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200">
              2
            </button>
            <button className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200">
              3
            </button>
            <button className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}