import Link from 'next/link';
import { Github, Twitter, Mail, Film } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img src="/icon.png" alt="FlixPulse Logo" className="h-12 w-12 rounded-sm" />
              <span className="text-2xl font-bold text-white">FlixPulse</span>
            </div>
            <p className="text-gray-400 text-sm leading-6 max-w-md">
              Discover the latest movies, TV shows, and anime. Your ultimate destination 
              for entertainment discovery with a sleek, modern interface inspired by the 
              best streaming platforms.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigate</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/movies" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-200">
                  Movies
                </Link>
              </li>
              <li>
                <Link href="/tv-shows" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-200">
                  TV Shows
                </Link>
              </li>
              <li>
                <Link href="/anime" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-200">
                  Anime
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-200">
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-200 hover:scale-105"
              >
                <Github className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-200 hover:scale-105"
              >
                <Twitter className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-200 hover:scale-105"
              >
                <Mail className="h-5 w-5 text-gray-400 hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 FlixPulse. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <Link href="#" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="#" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}