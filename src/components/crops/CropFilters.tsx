'use client';
import { Search, Filter, X } from 'lucide-react';
import { cropCategories } from '@/data/crops-database';
import type { CropCategory } from '@/data/crops-database';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface CropFiltersProps {
  search: string;
  setSearch: (v: string) => void;
  category: CropCategory | 'All';
  setCategory: (v: CropCategory | 'All') => void;
}

export function CropFilters({ search, setSearch, category, setCategory }: CropFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-leaf-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search crops..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 focus:ring-2 focus:ring-leaf-100 outline-none min-h-[48px]"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            'px-4 rounded-xl border min-h-[48px] min-w-[48px] flex items-center justify-center gap-2 transition-colors',
            showFilters ? 'bg-leaf-600 text-white border-leaf-600' : 'bg-white border-leaf-200 text-leaf-700',
          )}
          aria-label="Toggle filters"
        >
          <Filter className="w-5 h-5" />
          <span className="hidden sm:inline">Filter</span>
        </button>
      </div>

      {showFilters && (
        <div className="flex flex-wrap gap-2 p-3 bg-leaf-50 rounded-xl">
          <button
            onClick={() => setCategory('All')}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors min-h-[40px]',
              category === 'All' ? 'bg-leaf-600 text-white' : 'bg-white text-leaf-700 hover:bg-leaf-100',
            )}
          >
            All
          </button>
          {cropCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-colors min-h-[40px]',
                category === cat ? 'bg-leaf-600 text-white' : 'bg-white text-leaf-700 hover:bg-leaf-100',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {(search || category !== 'All') && (
        <button
          onClick={() => { setSearch(''); setCategory('All'); }}
          className="text-sm text-leaf-700 hover:text-leaf-900 flex items-center gap-1"
        >
          <X className="w-4 h-4" /> Clear filters
        </button>
      )}
    </div>
  );
}