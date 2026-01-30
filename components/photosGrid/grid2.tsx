export default function Grid2() {
 return (
   <div className="h-full w-full flex justify-center items-center p-2 sm:p-4">
      <div className="w-full max-w-5xl grid grid-cols-5 grid-rows-5 gap-0 aspect-video">
        
        {/* Div1 - Left Side */}
        <div className="col-start-1 col-span-1 row-start-1 row-span-5 bg-gradient-to-br from-blue-500 to-blue-700 rounded-l-2xl shadow-2xl">
          <div className="h-full w-full flex items-center justify-center p-2 sm:p-3">
            <div className="text-white text-center">
              <h2 className="text-xs sm:text-sm lg:text-lg font-bold mb-1.5 sm:mb-2">About</h2>
              <p className="text-[9px] sm:text-[10px] lg:text-xs leading-relaxed">
                Discover the beauty of mindful living through yoga and meditation. 
                Transform your body and mind.
              </p>
            </div>
          </div>
        </div>

        {/* Div3 - Center */}
        <div className="col-start-2 col-span-3 row-start-1 row-span-5 bg-gray-100">
          <div className="h-full w-full flex items-center justify-center ">
            <div className="relative w-full h-full max-w-2xl">
              <div className="w-full h-full backdrop-blur-sm rounded-2xl flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=800&fit=crop" 
                  alt="Yoga Pose"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Div2 - Right Side */}
        <div className="col-start-5 col-span-1 row-start-1 row-span-5 bg-gradient-to-br from-purple-500 to-purple-700 rounded-r-2xl shadow-2xl">
          <div className="h-full w-full flex items-center justify-center p-2 sm:p-3">
            <div className="text-white text-center">
              <h1 className="text-xs sm:text-sm lg:text-lg font-bold mb-1.5 sm:mb-2">Benefits</h1>
              <p className="text-[9px] sm:text-[10px] lg:text-xs leading-relaxed">
                Improve flexibility, build strength, reduce stress, and enhance mental clarity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}