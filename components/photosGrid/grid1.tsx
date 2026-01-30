export default function Grid1() {
  return (
    <div className="min-h-full w-full flex justify-center items-center p-1 sm:p-2 ">
      <div className="w-full max-w-5xl grid grid-cols-5 grid-rows-5 gap-0 aspect-video min-h-0 ">
        
        {/* Div1 - Left Side (Image) */}
        <div className="col-start-1 col-span-2 row-start-1 row-span-5 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-l-2xl overflow-hidden shadow-2xl">
          <div className="h-full w-full flex items-center justify-center p-3 sm:p-4 lg:p-6">
            <div className="relative w-full h-full">
              <div className="w-full h-full bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border-2 border-white/20">
                <div className="text-center text-white px-2">
                  <svg 
                    className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 mx-auto mb-2 sm:mb-3 opacity-60" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={1.5} 
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                    />
                  </svg>
                  <p className="text-sm sm:text-base lg:text-lg font-semibold">Your Image Here</p>
                  <p className="text-xs opacity-75 mt-1">Add your photo</p>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-16 h-16 sm:w-20 sm:h-20 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-20 h-20 sm:w-24 sm:h-24 bg-white/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>

        {/* Div2 - Right Side (Content) */}
        <div className="col-start-3 col-span-3 row-start-1 row-span-5 bg-white rounded-r-2xl shadow-2xl overflow-y-auto">
          <div className="h-full w-full flex flex-col justify-center p-3 sm:p-5 lg:p-8 min-h-0">
            <div className="max-w-2xl">
              <h1 className="text-base sm:text-2xl lg:text-4xl font-bold text-gray-900 mb-1.5 sm:mb-3 lg:mb-4">
                Beautiful Design
              </h1>
              
              <p className="text-[10px] sm:text-sm lg:text-base text-gray-600 mb-1.5 sm:mb-3 lg:mb-4 leading-relaxed">
                This is a stunning two-column grid layout created with Tailwind CSS. 
                The left side showcases your image while the right side presents your content beautifully.
              </p>

              <div className="space-y-1 sm:space-y-2 lg:space-y-3 mb-2 sm:mb-4 lg:mb-6">
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <div className="w-3 h-3 sm:w-5 sm:h-5 rounded-full bg-purple-500 flex-shrink-0 mt-0.5"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-0.5 text-[9px] sm:text-xs lg:text-sm">Responsive Design</h3>
                    <p className="text-[8px] sm:text-[10px] lg:text-xs text-gray-600">Adapts beautifully to all screen sizes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <div className="w-3 h-3 sm:w-5 sm:h-5 rounded-full bg-indigo-500 flex-shrink-0 mt-0.5"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-0.5 text-[9px] sm:text-xs lg:text-sm">Clean Layout</h3>
                    <p className="text-[8px] sm:text-[10px] lg:text-xs text-gray-600">Minimal and elegant grid structure</p>
                  </div>
                </div>

                <div className="flex items-start gap-1.5 sm:gap-2">
                  <div className="w-3 h-3 sm:w-5 sm:h-5 rounded-full bg-purple-600 flex-shrink-0 mt-0.5"></div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-0.5 text-[9px] sm:text-xs lg:text-sm">Easy to Customize</h3>
                    <p className="text-[8px] sm:text-[10px] lg:text-xs text-gray-600">Built with Tailwind CSS utilities</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}