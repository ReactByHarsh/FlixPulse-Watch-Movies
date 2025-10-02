export interface MediaItem {
  id: string;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  genres: string[];
  type: 'movie' | 'tv' | 'anime';
  original_language: string;
  popularity: number;
  adult: boolean;
}

export interface Genre {
  id: number;
  name: string;
}

export interface SearchFilters {
  type: 'all' | 'movie' | 'tv' | 'anime';
  genre: string;
  year: string;
  rating: string;
}

export interface PaginatedResponse<T> {
  results: T[];
  page: number;
  total_pages: number;
  total_results: number;
}