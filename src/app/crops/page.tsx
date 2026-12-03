"use client";

'use client';
import { useState, useMemo } from 'react';
import { cropsDatabase } from '@/data/crops-database';
import type { CropCategory } from '@/data/crops-database';
import { CropCard } from '@/components/crops/CropCard';
import { CropFilters } from '@/components/crops/CropFilters';
import { Leaf } from 'lucide-react';

export default function CropsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CropCategory | 'All'>('All');

  const filtered = useMemo(() => {
    return cropsDatabase.filter((crop) => {
      const matchesSearch =
        !search ||
        crop.name.toLowerCase().includes(search.toLowerCase()) ||
        crop.scientificName.toLowerCase().includes(search.toLowerCase()) ||
        crop.summary.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || crop.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-leaf-500 to-leaf-700 flex items-center justify-center shadow-soft">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-leaf-800">Crop Encyclopedia</h1>
            <p className="text-leaf-700">Your complete guide to {cropsDatabase.length} essential crops.</p>
          </div>
        </div>
      </div>

      <CropFilters search={search} setSearch={setSearch} category={category} setCategory={setCategory} />

      <div className="mt-6">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-leaf-700">
            <p className="text-lg">No crops match your filters.</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-leaf-600 mb-4">{filtered.length} crop{filtered.length !== 1 && 's'} found</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((crop, index) => <CropCard key={crop.slug} crop={crop} index={index} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}