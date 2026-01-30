"use client";
import { useState } from 'react';

export default function PhotoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const photos = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      title: "Mountain Sunrise",
      description: "Experience the breathtaking beauty of dawn breaking over snow-capped peaks. The golden hour brings a magical glow to the landscape, creating perfect moments for meditation and reflection.",
      location: "Himalayas, India",
      date: "January 2024"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      title: "Ocean Meditation",
      description: "Find your inner peace by the endless ocean waves. The rhythmic sound of water creates a natural meditation backdrop, helping you connect with nature's eternal flow and your own breath.",
      location: "Goa, India",
      date: "February 2024"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1508615039623-a25605d2b022?w=800&h=600&fit=crop",
      title: "Forest Retreat",
      description: "Immerse yourself in the tranquil embrace of ancient forests. Surrounded by towering trees and natural serenity, discover the healing power of nature and mindful movement.",
      location: "Kerala, India",
      date: "March 2024"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
      title: "Desert Stillness",
      description: "Experience profound silence in the vast desert expanse. The minimalist landscape teaches us about emptiness, space, and the beauty of simplicity in our practice.",
      location: "Rajasthan, India",
      date: "April 2024"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=600&fit=crop",
      title: "Garden Harmony",
      description: "Practice among blooming flowers and gentle butterflies. The garden setting reminds us of growth, renewal, and the interconnectedness of all living things.",
      location: "Bangalore, India",
      date: "May 2024"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1508615039623-a25605d2b022?w=800&h=600&fit=crop",
      title: "Riverside Calm",
      description: "Flow with the river's gentle current. Water teaches us flexibility, persistence, and the art of moving around obstacles with grace and ease.",
      location: "Rishikesh, India",
      date: "June 2024"
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const getLayoutClass = (index: number) => {
    // Pattern: left -> mid -> right -> mid -> left -> mid
    const pattern = index % 4;
    if (pattern === 0) return 'left';
    if (pattern === 1) return 'mid';
    if (pattern === 2) return 'right';
    return 'mid';
  };

  const currentLayout = getLayoutClass(currentIndex);
  const currentPhoto = photos[currentIndex];

  return (
    <div className="w-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl">
        
        {/* Left Layout: Photo Left, Content Right */}
        {currentLayout === 'left' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            {/* Photo */}
            <div className="order-1">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl aspect-[4/3] bg-gray-200">
                <img 
                  src={currentPhoto.image} 
                  alt={currentPhoto.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
                  {currentIndex + 1} / {photos.length}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="order-2 space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                {currentPhoto.title}
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                {currentPhoto.description}
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <span className="text-lg">📍</span> {currentPhoto.location}
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-lg">📅</span> {currentPhoto.date}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Mid Layout: Content Left, Photo Center, Content Right */}
        {currentLayout === 'mid' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
            {/* Left Content */}
            <div className="lg:col-span-5 space-y-3 text-center lg:text-right order-2 lg:order-1">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                {currentPhoto.title}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed lg:block hidden">
                {currentPhoto.description.slice(0, currentPhoto.description.length / 2)}
              </p>
              <div className="flex flex-col gap-2 text-sm text-gray-500 items-center lg:items-end">
                <span className="flex items-center gap-2">
                  <span className="text-lg">📍</span> {currentPhoto.location}
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-lg">📅</span> {currentPhoto.date}
                </span>
              </div>
            </div>

            {/* Photo in Center - Reduced Size */}
            <div className="lg:col-span-2 order-1 lg:order-2 flex justify-center">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 bg-transparent">
                <img 
                  src={currentPhoto.image} 
                  alt={currentPhoto.title}
                  className="w-full h-full object-contain transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs">
                  {currentIndex + 1} / {photos.length}
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-5 space-y-3 text-center lg:text-left order-3">
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {currentPhoto.description}
              </p>
            </div>
          </div>
        )}

        {/* Right Layout: Content Left, Photo Right */}
        {currentLayout === 'right' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
            {/* Content */}
            <div className="order-2 lg:order-1 space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                {currentPhoto.title}
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                {currentPhoto.description}
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <span className="text-lg">📍</span> {currentPhoto.location}
                </span>
                <span className="flex items-center gap-2">
                  <span className="text-lg">📅</span> {currentPhoto.date}
                </span>
              </div>
            </div>

            {/* Photo */}
            <div className="order-1 lg:order-2">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl aspect-[4/3] bg-gray-200">
                <img 
                  src={currentPhoto.image} 
                  alt={currentPhoto.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm">
                  {currentIndex + 1} / {photos.length}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="bg-black text-white p-3 rounded-full hover:bg-gray-800 transition-colors shadow-lg"
            aria-label="Previous photo"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Dot Indicators */}
          <div className="flex gap-2">
            {photos.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`
                  transition-all duration-300 rounded-full
                  ${currentIndex === index 
                    ? 'bg-black w-8 h-3' 
                    : 'bg-gray-300 w-3 h-3 hover:bg-gray-400'
                  }
                `}
                aria-label={`Go to photo ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="bg-black text-white p-3 rounded-full hover:bg-gray-800 transition-colors shadow-lg"
            aria-label="Next photo"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}