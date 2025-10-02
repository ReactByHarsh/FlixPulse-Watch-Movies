"use client";

import { useState, useMemo, Suspense } from 'react';
import { Sparkles } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { MediaCard } from '@/components/common/MediaCard';
import { LoadingGrid } from '@/components/common/LoadingGrid';
import { getMediaByType } from '@/lib/mock-data';

const ITEMS_PER_PAGE = 10;

export default function AnimePage() {
  const anime = useMemo(() => getMediaByType('anime'), []);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(anime.length / ITEMS_PER_PAGE);

  const currentAnime = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return anime.slice(startIndex, endIndex);
  }, [anime, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Anime"
          subtitle="Top-rated anime series and movies from Japan"
          icon={<Sparkles className="h-6 w-6 text-white" />}
        />

        <Suspense fallback={<LoadingGrid count={ITEMS_PER_PAGE} />}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {currentAnime.map((item) => (
              <MediaCard key={item.id} item={item} />
            ))}
          </div>
        </Suspense>

        <div className="flex justify-center mt-12">
          <div className="flex space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-4 py-2 rounded-lg transition-colors duration-200 ${
                  currentPage === page
                    ? 'bg-cyan-500 text-white'
                    : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}