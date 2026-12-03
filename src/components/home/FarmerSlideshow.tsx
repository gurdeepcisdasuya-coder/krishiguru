'use client';
import { useState, useEffect } from 'react';

// List of farmer images - add your image filenames here
// Place images in: /public/farmers/
const FARMER_IMAGES = [
  '/farmers/farmer-1.jpeg',
  '/farmers/farmer-2.jpeg',
  '/farmers/farmer-3.jpeg',
  '/farmers/farmer-4.jpeg',
  '/farmers/farmer-5.jpeg',
  '/farmers/farmer-6.jpeg',
  '/farmers/farmer-7.jpeg',
  '/farmers/farmer-8.jpeg',
  '/farmers/farmer-9.jpeg',
  '/farmers/farmer-10.jpeg',
  '/farmers/farmer-11.jpeg',
  '/farmers/farmer-12.jpeg',
  '/farmers/farmer-13.jpeg',
  '/farmers/farmer-14.jpeg',
  '/farmers/farmer-15.jpeg',
  '/farmers/farmer-16.jpeg',
];

// Filter out images that don't exist (optional safety)
const VALID_IMAGES = FARMER_IMAGES.filter(img => img);

export function FarmerSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Rotate images every 60 seconds
  useEffect(() => {
    if (VALID_IMAGES.length <= 4) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % VALID_IMAGES.length);
        setIsTransitioning(false);
      }, 800); // Wait for fade out
    }, 60000); // 60 seconds

    return () => clearInterval(interval);
  }, []);

  // Get 4 images starting from current index
  const getVisibleImages = () => {
    const images = [];
    for (let i = 0; i < 4; i++) {
      const idx = (currentIndex + i) % VALID_IMAGES.length;
      images.push(VALID_IMAGES[idx]);
    }
    return images;
  };

  const visibleImages = getVisibleImages();

  if (VALID_IMAGES.length === 0) {
    return (
      <div className="hidden lg:block relative w-[500px] h-[500px]">
        <div className="absolute inset-0 flex items-center justify-center text-soil-400 text-sm">
          Add farmer images to /public/farmers/
        </div>
      </div>
    );
  }

  return (
    <div className="hidden lg:block relative w-[500px] h-[500px]">
      {/* Circle 1 - Top Right */}
      <div 
        className="absolute top-0 right-12 w-44 h-44 rounded-full overflow-hidden border-4 border-white shadow-lg transition-all duration-800 ease-in-out"
        style={{
          opacity: isTransitioning ? 0.3 : 1,
          transform: isTransitioning ? 'scale(0.95)' : 'scale(1)',
        }}
      >
        <img 
          src={visibleImages[0]} 
          alt="Farmer 1"
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {/* Circle 2 - Middle Left */}
      <div 
        className="absolute top-32 left-0 w-52 h-52 rounded-full overflow-hidden border-4 border-white shadow-lg transition-all duration-800 ease-in-out"
        style={{
          opacity: isTransitioning ? 0.3 : 1,
          transform: isTransitioning ? 'scale(0.95)' : 'scale(1)',
        }}
      >
        <img 
          src={visibleImages[1]} 
          alt="Farmer 2"
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {/* Circle 3 - Bottom Left */}
      <div 
        className="absolute bottom-12 left-16 w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-lg transition-all duration-800 ease-in-out"
        style={{
          opacity: isTransitioning ? 0.3 : 1,
          transform: isTransitioning ? 'scale(0.95)' : 'scale(1)',
        }}
      >
        <img 
          src={visibleImages[2]} 
          alt="Farmer 3"
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {/* Circle 4 - Bottom Right */}
      <div 
        className="absolute bottom-20 right-0 w-56 h-56 rounded-full overflow-hidden border-4 border-white shadow-lg transition-all duration-800 ease-in-out"
        style={{
          opacity: isTransitioning ? 0.3 : 1,
          transform: isTransitioning ? 'scale(0.95)' : 'scale(1)',
        }}
      >
        <img 
          src={visibleImages[3]} 
          alt="Farmer 4"
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
      </div>

      {/* Decorative ring behind circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border-2 border-leaf-200/30 pointer-events-none" />
    </div>
  );
}
