import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Star, Globe, Users, ArrowLeft } from 'lucide-react';
import { getMediaById } from '@/lib/mock-data';
import { TRENDING_MOVIES, TRENDING_TV_SHOWS, TRENDING_ANIME } from '@/lib/mock-data';
import type { MediaItem } from '@/lib/types';
import type { Metadata } from 'next';

interface PageProps {
  params: {
    type: string;
    id: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const item = getMediaById(params.id, params.type);
  
  if (!item) {
    return {
      title: 'Not Found - CinemaHub',
    };
  }

  return {
    title: `${item.title} - CinemaHub`,
    description: item.overview,
  };
}

export default function MediaDetailPage({ params }: PageProps) {
  const item = getMediaById(params.id, params.type);

  if (!item) {
    notFound();
  }

  const getRatingColor = (rating: number) => {
    if (rating >= 8) return 'text-green-400';
    if (rating >= 7) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'movie':
        return 'bg-blue-500';
      case 'tv':
        return 'bg-purple-500';
      case 'anime':
        return 'bg-pink-500';
      default:
        return 'bg-gray-500';
    }
  };

  const backLink = `/${item.type === 'movie' ? 'movies' : item.type === 'tv' ? 'tv-shows' : 'anime'}`;
  const backText = `Back to ${item.type === 'movie' ? 'Movies' : item.type === 'tv' ? 'TV Shows' : 'Anime'}`;

  return (
    <div className="min-h-screen">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <Link href={backLink} className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700 transition-colors">
          <ArrowLeft className="h-5 w-5" />
          <span>{backText}</span>
        </Link>
      </div>

      {/* Hero Section */}
      <div className="relative h-[70vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url(${item.backdrop_path})`,
            backgroundBlendMode: 'multiply',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        
        <div className="relative h-full flex items-end">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <div className="flex flex-col lg:flex-row items-start lg:items-end space-y-6 lg:space-y-0 lg:space-x-8">
              {/* Poster */}
              <div className="flex-shrink-0">
                <div className="relative w-48 h-72 lg:w-64 lg:h-96 rounded-xl overflow-hidden shadow-2xl">
                  <Image
                    src={item.poster_path}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 max-w-3xl">
                <div className="flex items-center space-x-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${getTypeColor(item.type)}`}>
                    {item.type.toUpperCase()}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className={`text-lg font-bold ${getRatingColor(item.vote_average)}`}>
                      {item.vote_average.toFixed(1)}
                    </span>
                    <span className="text-gray-400">({item.vote_count.toLocaleString()} votes)</span>
                  </div>
                </div>

                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
                  {item.title}
                </h1>

                <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                  {item.overview}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <button className="flex items-center justify-center space-x-2 bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-200">
                    <span>Watch Now</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/30 transition-colors duration-200">
                    <span>Add to Watchlist</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="py-16 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-white mb-6">Overview</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {item.overview}
              </p>

              {/* Genres */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-white mb-4">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {item.genres.map((genre: string) => (
                    <span
                      key={genre}
                      className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full text-sm font-medium hover:bg-gray-700 transition-colors duration-200"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-6">Details</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-5 w-5 text-cyan-400" />
                    <div>
                      <p className="text-gray-400 text-sm">Release Date</p>
                      <p className="text-white font-medium">
                        {new Date(item.release_date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Star className="h-5 w-5 text-cyan-400" />
                    <div>
                      <p className="text-gray-400 text-sm">Rating</p>
                      <p className="text-white font-medium">
                        {item.vote_average.toFixed(1)}/10
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-cyan-400" />
                    <div>
                      <p className="text-gray-400 text-sm">Votes</p>
                      <p className="text-white font-medium">
                        {item.vote_count.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Globe className="h-5 w-5 text-cyan-400" />
                    <div>
                      <p className="text-gray-400 text-sm">Language</p>
                      <p className="text-white font-medium uppercase">
                        {item.original_language}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  const items: MediaItem[] = [...TRENDING_MOVIES, ...TRENDING_TV_SHOWS, ...TRENDING_ANIME];
  return items.map((item: MediaItem) => ({ type: item.type, id: item.id }));
}