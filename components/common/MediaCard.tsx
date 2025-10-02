'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Play, Info } from 'lucide-react';
import { MediaItem } from '@/lib/types';
import { cn } from '@/lib/utils';

interface MediaCardProps {
  item: MediaItem;
  className?: string;
  showOverlay?: boolean;
}

export function MediaCard({ item, className, showOverlay = true }: MediaCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const getRatingColor = (rating: number) => {
    if (rating >= 8) return 'text-green-400';
    if (rating >= 7) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'movie':
        return 'bg-blue-500/80';
      case 'tv':
        return 'bg-purple-500/80';
      case 'anime':
        return 'bg-pink-500/80';
      default:
        return 'bg-gray-500/80';
    }
  };

  return (
    <div
      className={cn(
        "group relative bg-gray-900 rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <Image
          src={item.poster_path}
          alt={item.title}
          fill
          className={cn(
            "object-cover transition-all duration-500 group-hover:scale-110",
            imageLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoadingComplete={() => setImageLoaded(true)}
        />
        
        {/* Loading skeleton */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-800 animate-pulse" />
        )}

        {/* Type Badge */}
        <div className={cn(
          "absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium text-white",
          getTypeColor(item.type)
        )}>
          {item.type.toUpperCase()}
        </div>

        {/* Rating Badge */}
        <div className="absolute top-3 right-3 flex items-center space-x-1 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full">
          <Star className="h-3 w-3 text-yellow-400 fill-current" />
          <span className={cn("text-xs font-medium", getRatingColor(item.vote_average))}>
            {item.vote_average.toFixed(1)}
          </span>
        </div>

        {/* Hover Overlay */}
        {showOverlay && (
          <div className={cn(
            "absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-all duration-300",
            isHovered ? "opacity-100" : "opacity-0"
          )}>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                {item.overview}
              </p>
              <div className="flex items-center space-x-2">
                <Link
                  href={`/${item.type}/${item.id}/watch`}
                  className="flex items-center space-x-1 bg-cyan-500 hover:bg-cyan-400 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                >
                  <Play className="h-4 w-4" />
                  <span>Watch</span>
                </Link>
                <Link
                  href={`/${item.type}/${item.id}`}
                  className="flex items-center space-x-1 bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                >
                  <Info className="h-4 w-4" />
                  <span>Info</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Content (always visible) */}
      <div className="p-4">
        <h3 className="text-white font-semibold text-base mb-2 line-clamp-1">
          {item.title}
        </h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
          {item.overview}
        </p>
        
        {/* Genres */}
        <div className="flex flex-wrap gap-1 mb-3">
          {item.genres.slice(0, 2).map((genre) => (
            <span
              key={genre}
              className="text-xs px-2 py-1 bg-gray-800 text-gray-300 rounded-full"
            >
              {genre}
            </span>
          ))}
        </div>

        {/* Release Date */}
        <p className="text-gray-500 text-xs">
          {new Date(item.release_date).getFullYear()}
        </p>
      </div>
    </div>
  );
}