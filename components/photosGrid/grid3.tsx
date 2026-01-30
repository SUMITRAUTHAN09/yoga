export default function Grid3() {
  return (
     <div className="min-h-full w-full flex justify-center items-center p-2 sm:p-4">
      <div className="w-full max-w-5xl grid grid-cols-5 grid-rows-5 gap-0 aspect-video min-h-0">
        
        {/* Div1 - Left Side */}
        <div className="col-start-1 col-span-3 row-start-1 row-span-5 bg-white rounded-l-2xl shadow-2xl overflow-y-auto">
          <div className="h-full w-full flex flex-col justify-center p-3 sm:p-5 lg:p-8 min-h-0">
            <div className="max-w-2xl">
              <h1 className="text-base sm:text-xl lg:text-3xl font-bold text-gray-900 mb-1.5 sm:mb-3 lg:mb-4">
                Discover Inner Peace
              </h1>
              
              <p className="text-[10px] sm:text-sm lg:text-base text-gray-600 mb-1.5 sm:mb-3 lg:mb-4 leading-relaxed">
                Welcome to a transformative journey of self-discovery through yoga and mindfulness. 
                Our practice combines ancient wisdom with modern techniques.
              </p>

              <div className="space-y-1 sm:space-y-2 lg:space-y-3 mb-2 sm:mb-4 lg:mb-5">
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <div className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-full bg-purple-500 flex-shrink-0 flex items-center justify-center mt-0.5">
                    <span className="text-white text-[10px] sm:text-sm lg:text-base">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-0.5 text-[9px] sm:text-xs lg:text-sm">
                      Personalized Approach
                    </h3>
                    <p className="text-[8px] sm:text-[10px] lg:text-xs text-gray-600">
                      Tailored sessions for your unique goals
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <div className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-full bg-indigo-500 flex-shrink-0 flex items-center justify-center mt-0.5">
                    <span className="text-white text-[10px] sm:text-sm lg:text-base">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-0.5 text-[9px] sm:text-xs lg:text-sm">
                      Holistic Wellness
                    </h3>
                    <p className="text-[8px] sm:text-[10px] lg:text-xs text-gray-600">
                      Integration of postures and meditation
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-1.5 sm:gap-2">
                  <div className="w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-full bg-purple-600 flex-shrink-0 flex items-center justify-center mt-0.5">
                    <span className="text-white text-[10px] sm:text-sm lg:text-base">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-0.5 text-[9px] sm:text-xs lg:text-sm">
                      Expert Guidance
                    </h3>
                    <p className="text-[8px] sm:text-[10px] lg:text-xs text-gray-600">
                      Learn from certified instructors
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Div2 - Right Side */}
        <div className="col-start-4 col-span-2 row-start-1 row-span-5 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-r-2xl shadow-2xl overflow-hidden">
          <div className="h-full w-full flex items-center justify-center p-2 sm:p-3 lg:p-4">
            <div className="relative w-full h-full">
              <div className="w-full h-full bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border-2 border-white/20 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=800&fit=crop" 
                  alt="Yoga Practice"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16 lg:w-24 lg:h-24 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-20 sm:h-20 lg:w-28 lg:h-28 bg-white/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}