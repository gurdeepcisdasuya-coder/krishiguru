"use client";

'use client';
import { useState } from 'react';
import { GraduationCap, Search } from 'lucide-react';
import { academyArticles } from '@/data/academy-data';
import type { Article } from '@/data/academy-data';
import { ArticleCard } from '@/components/academy/ArticleCard';
import { cn } from '@/lib/utils';

const categories: Array<Article['category'] | 'All'> = ['All', 'Soil', 'Water', 'Pests', 'Basics', 'Safety', 'Tools'];

export default function AcademyPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Article['category'] | 'All'>('All');

  const filtered = academyArticles.filter((a) => {
    const matchesSearch = !search || a.title.toLowerCase().includes(search.toLowerCase()) || a.summary.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || a.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-soil-500 to-soil-700 flex items-center justify-center shadow-soft">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-leaf-800">Beginner's Academy</h1>
            <p className="text-leaf-700">Learn the essentials of sustainable farming.</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-leaf-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-leaf-200 bg-white focus:border-leaf-500 focus:ring-2 focus:ring-leaf-100 outline-none min-h-[48px]"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors min-h-[40px]',
                category === cat ? 'bg-leaf-600 text-white' : 'bg-white text-leaf-700 border border-leaf-200 hover:bg-leaf-50',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-leaf-700">
          <p className="text-lg">No articles match your search.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      )}
    </div>
  );
}