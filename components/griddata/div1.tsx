export default function Div1(){
  return (
    <div className="h-full w-full bg-red-300 p-2 sm:p-3 md:p-4 lg:p-6 flex flex-col">
  
  {/* Spacer pushes content downward */}
  <div className="flex-1" />

  <div>
    <h1 className="text-lg sm:text-base md:text-xl lg:text-2xl xl:text-5xl font-bold mb-1 sm:mb-2">
      Namaste, I'm Ananya Sharma
    </h1>

    <p className="text-xs sm:text-sm md:text-base lg:text-lg font-medium mb-1 sm:mb-2 md:mb-3 lg:mb-4">
      Certified Yoga Instructor & Wellness Coach
    </p>

    <p className="text-[10px] sm:text-xs md:text-sm leading-relaxed mb-2 sm:mb-3 md:mb-4 lg:mb-6">
      I help individuals reconnect with their mind, body, and breath through
      mindful yoga practices designed for balance, strength, and inner peace.
    </p>

    <button className="w-fit px-2 sm:px-3 md:px-4 lg:px-6 py-1 sm:py-1.5 md:py-2 bg-white text-black font-semibold rounded text-[10px] sm:text-xs md:text-sm lg:text-base">
      Book Free Trial
    </button>
  </div>
</div>

  );
}