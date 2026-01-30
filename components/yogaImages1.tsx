"use client";
import Image from "next/image";
import { useState } from "react";
export default function PhotoDataGrid() {
  const [currentPhoto, setCurrentPhoto] = useState(0);

  const photoData = [
    {
      id: 1,
      title: "Morning Meditation",
      description:
        "Start your day with peaceful meditation practice. Focus on breath awareness and mindfulness to center your mind and body.",
      duration: "30 minutes",
      level: "Beginner",
      benefits: "Reduces stress, improves focus",
      src: "/pose4.jpeg",
    },
    {
      id: 2,
      title: "Power Yoga Flow",
      description:
        "Dynamic sequences that build strength and flexibility. Perfect for those looking to challenge themselves physically.",
      duration: "45 minutes",
      level: "Intermediate",
      benefits: "Builds strength, increases flexibility",
      src: "/pose6.jpeg",
    },
    {
      id: 3,
      title: "Restorative Evening",
      description:
        "Gentle stretches and relaxation techniques to unwind. End your day with calm and restore your energy.",
      duration: "60 minutes",
      level: "All Levels",
      benefits: "Promotes relaxation, better sleep",
      src: "/pose1.jpeg",
    },
  ];

  const handleNext = () => {
    setCurrentPhoto((prev) => (prev + 1) % photoData.length);
  };

  const handlePrev = () => {
    setCurrentPhoto((prev) => (prev - 1 + photoData.length) % photoData.length);
  };

  const handleDotClick = (index: number) => {
    setCurrentPhoto(index);
  };

  return (
    <section
      id="Aasanas"
      className="w-full flex justify-center items-start py-6 sm:py-10 lg:items-center"
    >
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-10 gap-2 sm:gap-3 lg:gap-4 lg:aspect-[16/9]">
        {/* Left Section - 30% Photos */}
        <div className="lg:col-span-3 bg-black rounded-lg shadow-lg relative overflow-hidden min-h-96">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black rounded-lg"></div>

          {/* Photo Slider */}
          <div className="relative h-full flex items-center justify-center p-2">
            <div className="relative w-full h-full">
              {photoData.map((photo, index) => (
                <div
                  key={photo.id}
                  className={`
                    absolute inset-0 w-full h-full
                    transition-all duration-1000 ease-in-out
                    ${
                      currentPhoto === index
                        ? "opacity-100 scale-100 z-10"
                        : "opacity-0 scale-95 z-0"
                    }
                  `}
                >
                  
                    <div className="relative w-full h-full overflow-hidden rounded-2xl">
                      <Image
                        src={photo.src}
                        alt="img"
                        fill
                        className="object-cover"
                        priority={index === 0}
                      />
                    </div>
                 
                </div>
              ))}
            </div>

            {/* Photo Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
              {photoData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`
                    w-2 h-2 rounded-full transition-all duration-300
                    ${currentPhoto === index ? "bg-white w-6" : "bg-white/40"}
                  `}
                  aria-label={`Go to photo ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-2 rounded-full transition-all"
              aria-label="Previous photo"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 z-20 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white p-2 rounded-full transition-all"
              aria-label="Next photo"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* Decorative elements */}
          <div className="absolute top-6 right-6 w-20 h-20 bg-white/5 rounded-full blur-2xl"></div>
          <div className="absolute bottom-12 left-6 w-24 h-24 bg-white/5 rounded-full blur-3xl"></div>
        </div>

        {/* Right Section - 70% Data */}
        <div className="lg:col-span-7 bg-white rounded-lg shadow-lg flex flex-col justify-center p-8 sm:p-8 lg:p-16">
          <div className="max-w-3xl relative h-full flex flex-col justify-center">
            {photoData.map((data, index) => (
              <div
                key={data.id}
                className={`
                  transition-all duration-1000 ease-in-out
                  ${
                    currentPhoto === index
                      ? "opacity-100 translate-x-0 relative"
                      : "opacity-0 translate-x-10 absolute inset-0"
                  }
                `}
              >
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-4">
                  {data.title}
                </h2>

                <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 leading-relaxed">
                  {data.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                      Duration
                    </p>
                    <p className="text-lg font-semibold text-black">
                      {data.duration}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                      Level
                    </p>
                    <p className="text-lg font-semibold text-black">
                      {data.level}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
                      Benefits
                    </p>
                    <p className="text-lg font-semibold text-black">
                      {data.benefits}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="px-6 py-3 bg-black text-white rounded-full font-semibold text-sm sm:text-base hover:bg-gray-800 transition-colors shadow-lg">
                    Join This Class
                  </button>
                  <button className="px-6 py-3 border-2 border-black text-black rounded-full font-semibold text-sm sm:text-base hover:bg-gray-100 transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
