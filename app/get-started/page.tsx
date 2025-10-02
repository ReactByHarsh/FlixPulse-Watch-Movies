'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, Play, Download, Smartphone, Users } from 'lucide-react';
import { getAllMedia } from '@/lib/mock-data';

export default function GetStartedPage() {
  const [email, setEmail] = useState('');
  const router = useRouter();
  const allMedia = getAllMedia();

  const handleGetStarted = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      // In a real app, you'd handle email signup here
      router.push('/');
    }
  };

  const features = [
    {
      icon: <Play className="h-8 w-8" />,
      title: "Enjoy on your TV",
      description: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Download className="h-8 w-8" />,
      title: "Download your shows to watch offline",
      description: "Save your favourites easily and always have something to watch.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Smartphone className="h-8 w-8" />,
      title: "Watch everywhere",
      description: "Stream unlimited movies and TV shows on your phone, tablet, laptop and TV.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Create profiles for kids",
      description: "Send kids on adventures with their favourite characters in a space made just for them — free with your membership.",
      color: "from-blue-500 to-cyan-500"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden">
        {/* Background Movie Posters Grid */}
        <div className="absolute inset-0 opacity-30">
          <div className="grid grid-cols-8 md:grid-cols-12 lg:grid-cols-16 gap-2 h-full transform rotate-12 scale-150 -translate-y-20">
            {Array.from({ length: 96 }).map((_, index) => {
              const item = allMedia[index % allMedia.length];
              return (
                <div
                  key={index}
                  className="aspect-[2/3] bg-cover bg-center rounded-lg"
                  style={{ backgroundImage: `url(${item.poster_path})` }}
                />
              );
            })}
          </div>
        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />

        {/* Header */}
        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {/* <div className="flex items-center space-x-2">
                  <img
                    src="/icon.png"
                    alt="FlixPulse"
                    className="h-10 w-10 rounded-lg"
                  />
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">FLIXPULSE</span>
                </div> */}
              </div>
              <button
                onClick={() => router.push('/')}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center min-h-screen -mt-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Unlimited movies, TV shows and more
            </h1>
            <p className="text-xl sm:text-2xl mb-4 text-gray-300">
              Starts at ₹149. Cancel at any time.
            </p>
            <p className="text-lg sm:text-xl mb-8 text-gray-400">
              Ready to watch? Enter your email to create or restart your membership.
            </p>

            {/* Email Signup Form */}
            <form onSubmit={handleGetStarted} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="flex-1 px-6 py-4 bg-black/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent backdrop-blur-sm"
                required
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 transition-all duration-200 hover:scale-105"
              >
                <span>Get Started</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Trending Section */}
      <div className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Trending Now</h2>
          <div className="relative">
            <div className="flex space-x-4 overflow-x-auto pb-4 scrollbar-hide">
              {allMedia.slice(0, 10).map((item, index) => (
                <div key={item.id} className="relative flex-shrink-0 group">
                  <div className="relative w-48 h-72 rounded-lg overflow-hidden">
                    <img
                      src={item.poster_path}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                        {item.title}
                      </h3>
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-400 text-xs">★</span>
                        <span className="text-white text-xs">{item.vote_average.toFixed(1)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -top-4 -left-4 text-6xl font-bold text-white/20 group-hover:text-white/40 transition-colors duration-300">
                    {index + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">More reasons to join</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 hover:scale-105"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature.color} mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to watch? Enter your email to create or restart your membership.
          </h2>
          <form onSubmit={handleGetStarted} className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 px-6 py-4 bg-gray-900 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              required
            />
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 transition-all duration-200 hover:scale-105"
            >
              <span>Get Started</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-gray-400 font-medium mb-4">Questions? Call 000-800-919-1694</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-gray-300">FAQ</a></li>
                <li><a href="#" className="hover:text-gray-300">Help Centre</a></li>
                <li><a href="#" className="hover:text-gray-300">Account</a></li>
                <li><a href="#" className="hover:text-gray-300">Media Centre</a></li>
              </ul>
            </div>
            <div>
              <ul className="space-y-2 text-sm text-gray-500 mt-8">
                <li><a href="#" className="hover:text-gray-300">Investor Relations</a></li>
                <li><a href="#" className="hover:text-gray-300">Jobs</a></li>
                <li><a href="#" className="hover:text-gray-300">Ways to Watch</a></li>
                <li><a href="#" className="hover:text-gray-300">Terms of Use</a></li>
              </ul>
            </div>
            <div>
              <ul className="space-y-2 text-sm text-gray-500 mt-8">
                <li><a href="#" className="hover:text-gray-300">Privacy</a></li>
                <li><a href="#" className="hover:text-gray-300">Cookie Preferences</a></li>
                <li><a href="#" className="hover:text-gray-300">Corporate Information</a></li>
                <li><a href="#" className="hover:text-gray-300">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <ul className="space-y-2 text-sm text-gray-500 mt-8">
                <li><a href="#" className="hover:text-gray-300">Speed Test</a></li>
                <li><a href="#" className="hover:text-gray-300">Legal Notices</a></li>
                <li><a href="#" className="hover:text-gray-300">Only on FlixPulse</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800">
            <p className="text-gray-500 text-sm">FlixPulse India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}