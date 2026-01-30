"use client";
import { useEffect, useState } from 'react';

export default function YogaHero() {
  const [currentWord, setCurrentWord] = useState(0);
  const [currentPhoto, setCurrentPhoto] = useState(0);
  
  const yogaWords = [
    "Breathe",
    "Balance",
    "Strength",
    "Peace",
    "Flow",
    "Harmony",
    "Mindfulness",
    "Tranquility"
  ];

  const photos = [
    { id: 1, label: "Meditation Pose" },
    { id: 2, label: "Warrior Pose" },
    { id: 3, label: "Tree Pose" }
  ];

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % yogaWords.length);
    }, 3000);
    return () => clearInterval(wordInterval);
  }, []);

  useEffect(() => {
    const photoInterval = setInterval(() => {
      setCurrentPhoto((prev) => (prev + 1) % photos.length);
    }, 4000);
    return () => clearInterval(photoInterval);
  }, []);

  return (
    <section id='Home' className="w-full flex justify-center items-start p-4 sm:p-6 lg:items-center mt-12">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-10 gap-2 sm:gap-3 lg:gap-4 lg:aspect-[16/9]">
        {/* Left Section - 70% Information */}
        <div className="lg:col-span-7 bg-white rounded-lg shadow-lg flex flex-col justify-center items-start p-8 sm:p-8 lg:p-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-4">
              Find Your
            </h1>
            
            <div className="h-16 sm:h-20 lg:h-24 mb-6 relative">
              {yogaWords.map((word, index) => (
                <h2 
                  key={index}
                  className={`
                    absolute top-0 left-0
                    text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900
                    transition-all duration-1000 ease-in-out
                    ${currentWord === index 
                      ? 'opacity-100 translate-y-0' 
                      : index < currentWord 
                        ? 'opacity-0 -translate-y-full' 
                        : 'opacity-0 translate-y-full'
                    }
                  `}
                >
                  {word}
                </h2>
              ))}
            </div>

            <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 leading-relaxed">
              Transform your body, calm your mind, and elevate your spirit through the ancient practice of yoga. 
              Join me on a journey to inner peace and physical wellness.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button className="px-6 py-3 bg-black text-white rounded-full font-semibold text-sm sm:text-base hover:bg-gray-800 transition-colors shadow-lg">
                Book a Session
              </button>
              <button className="px-6 py-3 border-2 border-black text-black rounded-full font-semibold text-sm sm:text-base hover:bg-gray-100 transition-colors">
                View Classes
              </button>
            </div>

            <div className="mt-8 flex gap-6 text-gray-900">
              <div>
                <p className="text-2xl font-bold text-black">500+</p>
                <p className="text-xs text-gray-600">Happy Students</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-black">10+</p>
                <p className="text-xs text-gray-600">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-black">15+</p>
                <p className="text-xs text-gray-600">Classes Weekly</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - 30% Photos */}
        <div className="lg:col-span-3 bg-black rounded-lg shadow-lg relative overflow-hidden min-h-96">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black rounded-lg"></div>
          
          {/* Photo Slider */}
          <div className="relative h-full flex items-center justify-center p-2">
            <div className="relative w-full h-full">
              {photos.map((photo, index) => (
                <div
                  key={photo.id}
                  className={`
                    absolute inset-0 w-full h-full
                    transition-all duration-1000 ease-in-out
                    ${currentPhoto === index 
                      ? 'opacity-100 scale-100 z-10' 
                      : 'opacity-0 scale-95 z-0'
                    }
                  `}
                >
                  <div className="w-full h-full bg-white/5 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center border-2 border-white/10 p-4">
                    <div className="text-center text-white">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 bg-white/10 rounded-full flex items-center justify-center">
                        <svg className="w-10 h-10 sm:w-12 sm:h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-lg sm:text-xl font-semibold mb-1">Photo {photo.id}</p>
                      <p className="text-sm sm:text-base opacity-70">{photo.label}</p>
                      <p className="text-xs opacity-50 mt-2">Your yoga pose here</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Photo Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
              {photos.map((_, index) => (
                <div
                  key={index}
                  className={`
                    w-2 h-2 rounded-full transition-all duration-300
                    ${currentPhoto === index ? 'bg-white w-6' : 'bg-white/40'}
                  `}
                />
              ))}
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-6 right-6 w-20 h-20 bg-white/5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-12 left-6 w-24 h-24 bg-white/5 rounded-full blur-3xl"></div>
        </div>
      </div>
    </section>
  );
}