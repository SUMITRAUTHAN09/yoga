"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function Div1() {
  const yogaWords = [
    "Breathe",
    "Balance",
    "Strength",
    "Peace",
    "Flow",
    "Harmony",
  ];

  const Name=[
    "PRATIBHA RAUTHAN",
    "Pratibha Rauthan",
  ];

  const [currentWord, setCurrentWord] = useState(0);
  const[currnetName, setCurrentName]=useState(0);

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % yogaWords.length);
    }, 2000);
    return () => clearInterval(wordInterval);
  }, []);

  useEffect(()=>{
    const nameInterval= setInterval(()=>{
      setCurrentName((prev)=>(prev+1) % Name.length);
    }, 2000);
    return () => clearInterval(nameInterval);
  },[]);

  return (
    <div className="relative h-full w-full p-2 sm:p-3 md:p-4 lg:p-6 overflow-hidden rounded-lg">
      {/* Background Image */}
      <Image
        src="/yoga_image.jpeg"
        alt="Yoga Instructor"
        fill
        priority
        className="object-cover"
      />

      {/* Content on top of background */}
      <div className="relative z-10 max-w-xl">
        <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-5xl font-bold mb-2 text-white">
          Namaste, I'm 
           <div className="h-16 sm:h-20 lg:h-24 relative">
          {Name.map((word, index) => (
            <h2
              key={index}
              className={`
                absolute top-0 right-0
                text-2xl sm:text-5xl lg:text-6xl font-bold text-white
                transition-all duration-1000 ease-in-out
                ${
                  currnetName === index
                    ? "opacity-100 translate-y-0"
                    : index < currnetName
                      ? "opacity-0 -translate-y-full"
                      : "opacity-0 translate-y-full"
                }
              `}
            >
              {word}
            </h2>
          ))}
        </div>
        </h1>

        <p className="text-xs sm:text-sm md:text-base lg:text-lg font-medium mb-3 text-white md:mt-5">
          Certified Yoga Instructor & Wellness Coach
        </p>

        <p className="text-[11px] sm:text-xs md:text-sm leading-relaxed text-white">
          I help individuals reconnect with their mind, body, and breath through
          mindful yoga practices designed for balance, strength, and inner
          peace.
        </p>
      </div>
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute right-5 sm:right-6 lg:right-10 md:top-[55%] bottom-[10%] -translate-y-1/2 z-10 md:text-right text-center">
        <div className="h-16 sm:h-20 lg:h-24 relative">
          {yogaWords.map((word, index) => (
            <h2
              key={index}
              className={`
                absolute top-0 right-0
                text-3xl sm:text-5xl lg:text-6xl font-bold text-white
                transition-all duration-1000 ease-in-out
                ${
                  currentWord === index
                    ? "opacity-100 translate-y-0"
                    : index < currentWord
                      ? "opacity-0 -translate-y-full"
                      : "opacity-0 translate-y-full"
                }
              `}
            >
              {word}
            </h2>
          ))}
        </div>
      </div>
    </div>
  );
}
