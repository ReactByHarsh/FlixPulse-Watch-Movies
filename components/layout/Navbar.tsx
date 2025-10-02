'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, Film } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAVIGATION_ITEMS } from '@/lib/constants';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <img src="/icon.png" alt="FlixPulse Logo" className="h-12 w-12 rounded-lg" />
            <span className="text-2xl font-bold text-white hidden sm:block">
              FlixPulse
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/get-started"
              className={cn(
                "px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10",
                pathname === '/get-started'
                  ? "text-cyan-400 bg-cyan-400/10"
                  : "text-gray-300 hover:text-white"
              )}
            >
              Get Started
            </Link>
            {NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10",
                  pathname === item.href || (pathname === '/' && item.href === '/')
                    ? "text-cyan-400 bg-cyan-400/10"
                    : "text-gray-300 hover:text-white"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex items-center">
            <Link
              href="/search"
              className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-white/5 border border-gray-700 hover:bg-white/10 hover:border-gray-600 transition-all duration-200"
            >
              <Search className="h-4 w-4 text-gray-400" />
              <span className="text-gray-400 text-sm">Search...</span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6 text-white" />
            ) : (
              <Menu className="h-6 w-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-lg border-t border-gray-800">
          <div className="px-4 py-4 space-y-2">
            <Link
              href="/get-started"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "block px-3 py-3 rounded-lg text-base font-medium transition-all duration-200",
                pathname === '/get-started'
                  ? "text-cyan-400 bg-cyan-400/10"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              )}
            >
              Get Started
            </Link>
            {NAVIGATION_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "block px-3 py-3 rounded-lg text-base font-medium transition-all duration-200",
                  pathname === item.href || (pathname === '/' && item.href === '/')
                    ? "text-cyan-400 bg-cyan-400/10"
                    : "text-gray-300 hover:text-white hover:bg-white/10"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/search"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center space-x-2 px-3 py-3 rounded-lg bg-white/5 border border-gray-700 hover:bg-white/10 hover:border-gray-600 transition-all duration-200"
            >
              <Search className="h-5 w-5 text-gray-400" />
              <span className="text-gray-300">Search</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}