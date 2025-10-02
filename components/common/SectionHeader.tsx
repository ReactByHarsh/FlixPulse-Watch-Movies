import { ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  viewAllHref?: string;
  icon?: ReactNode;
  className?: string;
}

export function SectionHeader({ 
  title, 
  subtitle, 
  viewAllHref, 
  icon,
  className = ""
}: SectionHeaderProps) {
  return (
    <div className={`flex items-center justify-between mb-6 ${className}`}>
      <div className="flex items-center space-x-3">
        {icon && (
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
            {icon}
          </div>
        )}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-400 text-sm mt-1">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      {viewAllHref && (
        <Link 
          href={viewAllHref}
          className="flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 transition-colors duration-200 group"
        >
          <span className="text-sm font-medium">View All</span>
          <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}