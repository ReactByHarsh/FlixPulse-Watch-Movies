import Link from 'next/link';
import { getMediaById, getAllMedia } from '@/lib/mock-data';
import Image from 'next/image';
import { notFound } from 'next/navigation';

interface PageProps {
  params: {
    type: string;
    id: string;
  };
}

const getBackUrl = (type: string) => {
  switch (type) {
    case 'tv':
      return '/tv-shows';
    case 'movie':
      return '/movies';
    case 'anime':
      return '/anime';
    default:
      return `/${type}`;
  }
};

const getBackText = (type: string) => {
  switch (type) {
    case 'tv':
      return 'TV Shows';
    case 'movie':
      return 'Movies';
    case 'anime':
      return 'Anime';
    default:
      return type;
  }
};

export function generateStaticParams() {
  const items = getAllMedia();
  return items.map((item) => ({ type: item.type, id: item.id }));
}

export default function WatchPage({ params }: PageProps) {
  const item = getMediaById(params.id, params.type);

  if (!item) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-6">
          <Link 
            href={getBackUrl(params.type)}
            className="text-cyan-400 hover:underline capitalize"
          >
            ← Back to {getBackText(params.type)}
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-4">Watch: {item.title}</h1>

        <div className="bg-gray-900 rounded-xl overflow-hidden shadow-2xl shadow-cyan-500/20">
          {/* Video player with backdrop */}
          <div className="relative aspect-video">
            <Image
              src={item.backdrop_path}
              alt={`Backdrop for ${item.title}`}
              fill
              className="object-cover"
            />
            {/* Overlay and Play Button */}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <button className="w-24 h-24 rounded-full bg-cyan-500/30 backdrop-blur-sm border-2 border-cyan-400 flex items-center justify-center text-white hover:bg-cyan-500/50 transition-all duration-300">
                <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3v18l15-9L5 3z"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 text-gray-300">
          <p>{item.overview}</p>
        </div>
      </div>
    </div>
  );
}
