export default function Grid4() {
  return (
    <div className="h-full w-full flex justify-center items-center p-2 sm:p-4 ">
      <div className="w-full max-w-5xl grid grid-cols-5 grid-rows-5 gap-0 aspect-video">
        
        {/* Div1 - Top Left */}
        <div className="col-start-1 col-span-3 row-start-1 row-span-2 bg-white rounded-tl-2xl shadow-lg m-0.5 md:m-1">
          <div className="h-full w-full p-2 sm:p-3 lg:p-4 flex flex-col justify-center">
            <h2 className="text-sm sm:text-base lg:text-2xl font-bold text-gray-900 mb-1 sm:mb-1.5 lg:mb-2">
              Transform Your Life
            </h2>
            <p className="text-[9px] sm:text-[10px] lg:text-sm text-gray-600 leading-relaxed mb-0.5 sm:mb-1">
              Discover the ancient practice of yoga that brings harmony to body, mind, and spirit.
            </p>
            <p className="text-[8px] sm:text-[9px] lg:text-xs text-gray-500 leading-relaxed">
              Experience improved flexibility and reduced stress through regular practice.
            </p>
          </div>
        </div>

        {/* Div3 - Top Right */}
        <div className="col-start-4 col-span-2 row-start-1 row-span-3 rounded-tr-2xl shadow-lg overflow-hidden m-0.5 md:m-1">
          <div className="h-full w-full ">
            <div className="w-full h-full bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop" 
                alt="Yoga Practice"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Div5 - Center */}
        <div className="col-start-3 col-span-1 row-start-3 row-span-1 shadow-lg flex items-center justify-center m-0.5 md:m-1">
          <h1 className="text-base sm:text-2xl lg:text-3xl font-bold text-black tracking-wider">
           <strong>YOGA</strong>
          </h1>
        </div>

        {/* Div4 - Bottom Left */}
        <div className="col-start-1 col-span-2 row-start-3 row-span-3 rounded-bl-2xl shadow-lg overflow-hidden m-0.5 md:m-1">
          <div className="h-full w-full ">
            <div className="w-full h-full bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1508615039623-a25605d2b022?w=600&h=800&fit=crop" 
                alt="Yoga Practice"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Div2 - Bottom Right */}
        <div className="col-start-3 col-span-3 row-start-4 row-span-2 bg-white rounded-br-2xl shadow-lg m-0.5 md:m-1">
          <div className="h-full w-full p-2 sm:p-3 lg:p-4 flex flex-col justify-center">
            <h2 className="text-sm sm:text-base lg:text-2xl font-bold text-gray-900 mb-1 sm:mb-1.5 lg:mb-2">
              Our Approach
            </h2>
            <p className="text-[9px] sm:text-[10px] lg:text-sm text-gray-600 leading-relaxed mb-0.5 sm:mb-1">
              We blend traditional yoga wisdom with modern wellness techniques.
            </p>
            <p className="text-[8px] sm:text-[9px] lg:text-xs text-gray-500 leading-relaxed">
              Create a holistic practice that nurtures your entire being.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}