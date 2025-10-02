import { Suspense } from 'react';
import { TrendingUp as Trending, Film, Tv, Sparkles } from 'lucide-react';
import { SectionHeader } from '@/components/common/SectionHeader';
import { MediaCard } from '@/components/common/MediaCard';
import { Carousel } from '@/components/common/Carousel';
import { LoadingGrid } from '@/components/common/LoadingGrid';
import { TRENDING_MOVIES, TRENDING_TV_SHOWS, TRENDING_ANIME, getAllMedia } from '@/lib/mock-data';

function HeroSection() {
  const featuredItem = TRENDING_MOVIES[0];
  
  return (
    <div className="relative h-[80vh] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${featuredItem.backdrop_path})`,
          backgroundBlendMode: 'multiply',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium mb-4">
              Trending Now
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {featuredItem.title}
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              {featuredItem.overview}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center space-x-2 bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-200">
                <Film className="h-5 w-5" />
                <span>Watch Now</span>
              </button>
              <button className="flex items-center justify-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/30 transition-colors duration-200">
                <span>More Info</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrendingSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Trending This Week"
          subtitle="Most popular content right now"
          icon={<Trending className="h-6 w-6 text-white" />}
        />
        <Carousel items={getAllMedia().slice(0, 12)} title="" />
      </div>
    </section>
  );
}

function MoviesSection() {
  return (
    <section className="py-16 bg-gray-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Popular Movies"
          subtitle="Latest blockbusters and must-watch films"
          viewAllHref="/movies"
          icon={<Film className="h-6 w-6 text-white" />}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {TRENDING_MOVIES.map((movie) => (
            <MediaCard key={movie.id} item={movie} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TVShowsSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Popular TV Shows"
          subtitle="Binge-worthy series and latest episodes"
          viewAllHref="/tv-shows"
          icon={<Tv className="h-6 w-6 text-white" />}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {TRENDING_TV_SHOWS.map((show) => (
            <MediaCard key={show.id} item={show} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimeSection() {
  return (
    <section className="py-16 bg-gray-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Popular Anime"
          subtitle="Top-rated anime series and movies"
          viewAllHref="/anime"
          icon={<Sparkles className="h-6 w-6 text-white" />}
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {TRENDING_ANIME.map((anime) => (
            <MediaCard key={anime.id} item={anime} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <Suspense fallback={<LoadingGrid />}>
        <TrendingSection />
      </Suspense>
      <Suspense fallback={<LoadingGrid />}>
        <MoviesSection />
      </Suspense>
      <Suspense fallback={<LoadingGrid />}>
        <TVShowsSection />
      </Suspense>
      <Suspense fallback={<LoadingGrid />}>
        <AnimeSection />
      </Suspense>
    </div>
  );
}