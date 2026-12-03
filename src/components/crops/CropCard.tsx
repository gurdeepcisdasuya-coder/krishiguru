'use client';
import Link from 'next/link';
import { Bookmark, CalendarDays, Clock } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { useAppStore } from '@/lib/store';
import type { Crop } from '@/data/crops-database';
import { cn } from '@/lib/utils';

const categoryColors: Record<string, string> = {
  'Cereal': 'from-amber-400 to-orange-500',
  'Vegetable': 'from-emerald-400 to-green-600',
  'Fruit': 'from-rose-400 to-pink-600',
  'Legume': 'from-lime-400 to-green-500',
  'Cash Crop': 'from-blue-400 to-indigo-600',
  'Oilseed': 'from-yellow-400 to-amber-500',
  'Spice': 'from-orange-400 to-red-500',
};

const categoryBadgeColors: Record<string, string> = {
  'Cereal': 'bg-amber-100 text-amber-800 border-amber-200',
  'Vegetable': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Fruit': 'bg-rose-100 text-rose-800 border-rose-200',
  'Legume': 'bg-lime-100 text-lime-800 border-lime-200',
  'Cash Crop': 'bg-blue-100 text-blue-800 border-blue-200',
  'Oilseed': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Spice': 'bg-orange-100 text-orange-800 border-orange-200',
};

interface CropCardProps {
  crop: Crop;
  index?: number;
}

export function CropCard({ crop, index = 0 }: CropCardProps) {
  const { bookmarkedCrops, toggleBookmark } = useAppStore();
  const isBookmarked = bookmarkedCrops.includes(crop.slug);
  const gradientClass = categoryColors[crop.category] || 'from-gray-400 to-gray-600';
  const badgeClass = categoryBadgeColors[crop.category] || 'bg-gray-100 text-gray-800 border-gray-200';
  
  // Calculate staggered delay
  const delayClass = `delay-${Math.min((index % 8) * 100, 800)}`;

  return (
    <Card className={`group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100 bg-white overflow-hidden animate-fade-in-up ${delayClass}`}>
      {/* Vibrant Gradient Header */}
      <div className={`h-44 relative overflow-hidden flex items-center justify-center bg-gradient-to-br ${gradientClass}`}>
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDQwIEw0MCAwIEgyMCBMMCAyMCBNMjAgNDAgTDQwIDIwIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiLz4KPC9zdmc+')] group-hover:scale-110 transition-transform duration-700" />
        
        {/* Large, animated Emoji */}
        <span className="text-7xl drop-shadow-lg group-hover:scale-125 group-hover:rotate-6 transition-all duration-500 select-none z-10">
          {crop.emoji}
        </span>
        
        {/* Glowing orb effect on hover */}
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/20 transition-colors duration-500" />

        {/* Category Badge */}
        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold border backdrop-blur-md shadow-sm z-20 ${badgeClass}`}>
          {crop.category}
        </span>

        {/* Bookmark Button */}
        <button
          onClick={(e) => { e.preventDefault(); toggleBookmark(crop.slug); }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur hover:bg-white min-h-[36px] min-w-[36px] flex items-center justify-center shadow-md transition-all hover:scale-110 active:scale-90 z-20"
          aria-label="Bookmark"
        >
          <Bookmark className={cn('w-4 h-4 text-gray-600 transition-colors', isBookmarked && 'fill-leaf-600 text-leaf-600')} />
        </button>
      </div>

      <Link href={`/crops/${crop.slug}`} className="block p-5">
        <h3 className="font-display font-bold text-xl text-gray-900 group-hover:text-leaf-700 transition-colors mb-0.5">
          {crop.name}
        </h3>
        <p className="text-xs italic text-gray-500 mb-3">{crop.scientificName}</p>
        
        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-4">
          {crop.summary}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600">
            <CalendarDays className="w-3.5 h-3.5 text-leaf-600" />
            <span>{crop.sowingSeason.split(' ')[0]}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-gray-600">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>{crop.lifecycleDays} days</span>
          </div>
        </div>
      </Link>
    </Card>
  );
}
