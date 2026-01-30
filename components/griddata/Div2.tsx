export default function Div2() {
   return (
   <div className="h-full w-full bg-purple- 00 p-2 sm:p-3 md:p-4 lg:p-6 flex flex-col justify-between">
      <div>
        <h2 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-semibold mb-1 sm:mb-2 md:mb-3 lg:mb-4">
          Testimonials
        </h2>
        <p className="text-[10px] sm:text-xs md:text-sm italic mb-1 sm:mb-2">
          "Her classes brought peace and strength into my life."
        </p>
        <p className="text-[10px] sm:text-xs md:text-sm">— Ritika M.</p>
      </div>

      <div className="mt-2 sm:mt-3 md:mt-4 lg:mt-6 text-[10px] sm:text-xs md:text-sm space-y-0.5 sm:space-y-1">
        <p>📧 namskar.yoga@gmail.com</p>
        <p>📞 +91 9XXXXXXXXX</p>
      </div>
    </div>
  );
}
